
// src/controllers/studentController.js
const studentService = require('../services/studentService');
const PDFDocument   = require('pdfkit');
const ExcelJS       = require('exceljs');


// define a real `login` function
 async function login(req, res) {
  const { studentId } = req.body;
     if (!studentId) {
       return res.status(400).json({ success: false, error: 'Student ID is required' });
     }
     try {
       const student = await studentService.login(studentId);
       if (!student) {
        return res.status(404).json({ success: false, error: 'Student not found' });
       }
       res.json({ success: true, student });
     } catch (err) {
       console.error('🔥 Student login error:', err);
       res.status(500).json({ success: false, error: 'Login failed' });
     }
   }
/**
 * GET /api/student/result/:rollNumber
 * Return JSON payload with the student’s result.
 */
async function getResultByRollNumber(req, res) {
  try {
    const result = await studentService.getResultByRoll(req.params.rollNumber);
    if (!result) {
      return res.status(404).json({ message: 'No results found for this roll number.' });
    }
    res.status(200).json({ message: 'Result fetched successfully.', data: result });
  } catch (err) {
    console.error('Error fetching result:', err);
    res.status(500).json({ message: 'Internal server error.' });
  }
}

/**
 * GET /api/student/result/:rollNumber/pdf
 * Streams a PDF report card to the client.
 */
async function downloadPDF(req, res) {
  try {
    const result = await studentService.getResultByRoll(req.params.rollNumber);
    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${result.roll}_Result.pdf`
    );
    doc.pipe(res);

    doc.fontSize(20).text('Student Report Card', { align: 'center' }).moveDown();
    doc.fontSize(12)
       .text(`Roll Number: ${result.roll}`)
       .text(`Name:        ${result.name}`)
       .text(`Class:       ${result.class}`)
       .text(`Section:     ${result.section}`)
       .text(`Exam Type:   ${result.examType}`)
       .moveDown();

    doc.fontSize(14).text('Subjects & Marks').moveDown(0.5);
    result.subjects.forEach(sub => {
      doc.fontSize(12).text(
        `${sub.subject}: ${sub.marks} / ${sub.maxMarks}  —  Grade: ${sub.grade}`
      );
    });

    doc.moveDown()
       .text(`Total Marks:      ${result.totalMarks} / ${result.maxTotal}`)
       .text(`Overall %:        ${result.percentage}%`)
       .text(`Overall Grade:    ${result.grade}`);

    doc.end();
  } catch (err) {
    console.error('PDF generation error:', err);
    res.status(500).json({ message: 'PDF generation failed.' });
  }
}

/**
 * GET /api/student/result/:rollNumber/excel
 * Streams an Excel file with the student’s result.
 */
async function downloadExcel(req, res) {
  try {
    const result = await studentService.getResultByRoll(req.params.rollNumber);
    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    const workbook = new ExcelJS.Workbook();
    const sheet    = workbook.addWorksheet('Student Result');

    sheet.columns = [
      { header: 'Subject',    key: 'subject',    width: 30 },
      { header: 'Marks',      key: 'marks',      width: 10 },
      { header: 'Max Marks',  key: 'maxMarks',   width: 12 },
      { header: 'Percentage', key: 'percentage', width: 12 },
      { header: 'Grade',      key: 'grade',      width: 10 },
    ];

    result.subjects.forEach(sub => {
      sheet.addRow({
        subject:    sub.subject,
        marks:      sub.marks,
        maxMarks:   sub.maxMarks,
        percentage: sub.percentage,
        grade:      sub.grade
      });
    });

    sheet.addRow([]);
    sheet.addRow({ subject: 'Total', marks: result.totalMarks, maxMarks: result.maxTotal });
    sheet.addRow({ subject: 'Overall %', marks: `${result.percentage}%`, grade: result.grade });

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=${result.roll}_Result.xlsx`
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error('Excel generation error:', err);
    res.status(500).json({ message: 'Excel generation failed.' });
  }
}

module.exports = {
  login,
  getResultByRollNumber,
  downloadPDF,
  downloadExcel
};
