

// src/services/teacherService.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const PDFDocument = require('pdfkit')
const ExcelJS    = require('exceljs')

exports.login = async (teacherId) => {
  return prisma.teacher.findUnique({ where: { teacherId } });
};

exports.getProfile = async (teacherId) => {
  const teacher = await prisma.teacher.findUnique({ where: { teacherId } });
  if (!teacher) throw new Error('Teacher not found');
  return teacher;
};

exports.updateProfile = async (teacherId, updateData) => {
  return prisma.teacher.update({
    where: { teacherId },
    data: updateData
  });
};

exports.addOrUpdateMarks = async (payload) => {
  const arr = Array.isArray(payload) ? payload : [payload];
  const out = [];

  for (const data of arr) {
    // 1) locate student by rollNumber
    const student = await prisma.student.findUnique({
      where: { rollNumber: data.studentId }
    });
    if (!student) throw new Error(`Student ${data.studentId} not found`);

    // 2) locate subject by code
    const subject = await prisma.subject.findUnique({
      where: { code: data.subjectId }
    });
    if (!subject) throw new Error(`Subject ${data.subjectId} not found`);

    // 3) resolve class UUID → internal record
    const cls = await prisma.class.findUnique({
      where: { id: data.classId }
    });
    if (!cls) throw new Error(`Class ${data.classId} not found`);

    // 4) upsert the mark record
    const existing = await prisma.mark.findFirst({
      where: {
        studentId:  student.id,
        subjectId:  subject.id,
        examType:   data.examType
      }
    });

    const markPayload = {
      studentId:  student.id,
      subjectId:  subject.id,
      examType:   data.examType,
      marks:      data.marks,
      grade:      data.grade,
      percentage: data.percentage,
      classId:    cls.id
    };

    let record;
    if (existing) {
      record = await prisma.mark.update({
        where: { id: existing.id },
        data:  markPayload
      });
    } else {
      record = await prisma.mark.create({ data: markPayload });
    }

    out.push(record);
  }

  return out;
};

exports.addMarks    = exports.addOrUpdateMarks;
exports.updateMarks = async (data) => {
  const [updated] = await exports.addOrUpdateMarks(data);
  return updated;
};
exports.addMarks    = exports.addOrUpdateMarks;
exports.updateMarks = async (data) => {
  const [updated] = await exports.addOrUpdateMarks(data);
  return updated;
};

exports.viewResults = async (className, section) => {
  const cls = await prisma.class.findUnique({ where: { name: className } });
  if (!cls) throw new Error(`Class ${className} not found`);

  const students = await prisma.student.findMany({
    where: { classId: cls.id, section },
    include: { marks: true }
  });

  return students.map(s => {
    const total    = s.marks.reduce((sum, m) => sum + m.marks, 0);
    const maxTotal = s.marks.length * 100;
    const pct      = s.marks.length ? (total / maxTotal) * 100 : 0;
    const grade    =
      pct >= 90 ? 'A+' :
      pct >= 80 ? 'A'  :
      pct >= 70 ? 'B+' :
      pct >= 60 ? 'B'  :
      pct >= 50 ? 'C'  :
      pct >= 40 ? 'D'  : 'F';

    return {
      studentId:  s.rollNumber,
      fullName:   s.fullName,
      totalMarks: total,
      maxTotal,
      percentage: +pct.toFixed(1),
      grade
    };
  });
};

exports.fetchStudentResults = async (rollNumber) => {
  const student = await prisma.student.findUnique({
    where:  { rollNumber },
    select: { id: true, rollNumber: true, fullName: true, classId: true, section: true }
  });
  if (!student) throw new Error('Student not found');

  const marks = await prisma.mark.findMany({
    where: { studentId: student.id },
    include: { subject: { select: { name: true, code: true } } }
  });

  return { student, marks };
};
// generateResultPDF: returns a Promise<Buffer>
exports.generateResultPDF = async (studentId) => {
  // fetch the data
  const { student, marks } = await this.fetchStudentResults(studentId)

  // build a PDF in memory
  const doc = new PDFDocument({ margin: 50 })
  const buffers = []
  doc.on('data', buffers.push.bind(buffers))
  doc.on('end', () => {})

  // header
  doc.fontSize(18).text(`Results for ${student.fullName}`, { align: 'center' })
  doc.moveDown()

  // table header
  doc.fontSize(12)
     .text('Subject', 100)
     .text('Marks', 300)
     .text('Grade', 400)
  doc.moveDown()

  // table rows
  for (let m of marks) {
    doc.text(m.subject.name, 100)
       .text(`${m.marks}/100`, 300)
       .text(m.grade, 400)
    doc.moveDown()
  }

  doc.end()

  // wait for end
  await new Promise((resolve) => doc.once('end', resolve))
  return Buffer.concat(buffers)
}

// generateResultExcel: returns a Promise<Buffer>
exports.generateResultExcel = async (studentId) => {
  const { student, marks } = await this.fetchStudentResults(studentId)

  const wb = new ExcelJS.Workbook()
  const ws = wb.addWorksheet('Results')

  // header rows
  ws.addRow([`Results for ${student.fullName}`])
  ws.addRow([])
  ws.addRow(['Subject', 'Marks', 'Grade'])

  // data rows
  marks.forEach(m => {
    ws.addRow([m.subject.name, `${m.marks}/100`, m.grade])
  })

  // overall
  const total = marks.reduce((sum, m) => sum + m.marks, 0)
  ws.addRow([])
  ws.addRow(['Total', `${total}/${marks.length*100}`, ''])

  // return buffer
  return wb.xlsx.writeBuffer()
}







