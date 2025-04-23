const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


const findParentByEmail = async (email) => {
  return await prisma.parent.findUnique({
    where: { email },
    include: {
      students: {
        select: {
          id: true,
          fullName: true,
          rollNumber: true,
          class: {
            select: {
              name: true,
            },
          },
        },
      },
    },
  });
};


const getResultByRoll = async (rollNumber) => {
  const student = await prisma.student.findUnique({
    where: { rollNumber },
    include: {
      marks: {
        include: {
          subject: true,
        }
      },
      class: true
    }
  });

  if (!student) return null;

  const totalMarks = student.marks.reduce((sum, m) => sum + m.marks, 0);
  const maxTotal = student.marks.length * 100;
  const overallPct = (totalMarks / maxTotal) * 100;

  const calcGrade = pct => {
    if (pct >= 90) return 'A+';
    if (pct >= 80) return 'A';
    if (pct >= 70) return 'B+';
    if (pct >= 60) return 'B';
    if (pct >= 50) return 'C+';
    if (pct >= 40) return 'C';
    if (pct >= 33) return 'D';
    return 'F';
  };

  const subjects = student.marks.map(m => ({
    subject:    m.subject.name,
    marks:      m.marks,
    maxMarks:   100,
    percentage: m.percentage,
    grade:      m.grade
  }));

  return {
    roll:        student.rollNumber,
    name:        student.fullName,
    class:       student.class.name,
    section:     student.section,
    examType:    student.marks[0]?.examType || 'N/A',
    subjects,
    totalMarks,
    maxTotal,
    percentage:  overallPct.toFixed(1),
    grade:       calcGrade(overallPct)
  };
};

module.exports = {
  findParentByEmail,
  getResultByRoll
};
