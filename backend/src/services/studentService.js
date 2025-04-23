
// const { PrismaClient } = require('@prisma/client');
// const prisma = new PrismaClient();

// const getResultByRoll = async (rollNumber) => {
//   const student = await prisma.student.findUnique({
//     where: { rollNumber },
//     include: {
//       subjects: true,  // Prisma relation name
//       exam: true       // Prisma relation name
//     }
//   });

//   if (!student) return null;

//   const totalMarks = student.subjects.reduce((acc, sub) => acc + sub.marks, 0);
//   const maxTotal   = student.subjects.reduce((acc, sub) => acc + sub.maxMarks, 0);
//   const percentage = (totalMarks / maxTotal) * 100;

//   const calculateGrade = (pct) => {
//     if (pct >= 90) return 'A+';
//     if (pct >= 80) return 'A';
//     if (pct >= 70) return 'B+';
//     if (pct >= 60) return 'B';
//     if (pct >= 50) return 'C+';
//     if (pct >= 40) return 'C';
//     if (pct >= 33) return 'D';
//     return 'F';
//   };

//   const subjects = student.subjects.map((sub) => {
//     const subPct = (sub.marks / sub.maxMarks) * 100;
//     return {
//       subject:    sub.name,
//       marks:      sub.marks,
//       maxMarks:   sub.maxMarks,
//       percentage: subPct.toFixed(1),
//       grade:      calculateGrade(subPct)
//     };
//   });

//   return {
//     roll:        student.rollNumber,
//     name:        student.name,
//     class:       student.className,
//     section:     student.section,
//     examType:    student.exam?.name || 'N/A',
//     subjects,
//     totalMarks,
//     maxTotal,
//     percentage:  percentage.toFixed(1),
//     grade:       calculateGrade(percentage)
//   };
// };

// module.exports = {
//   getResultByRoll
// };

// // src/services/studentService.js
// const { PrismaClient } = require('@prisma/client');
// const prisma = new PrismaClient();


// const getResultByRoll = async (rollNumber) => {
//   // 1) Fetch the student and their marks (+ subject + class)
//   const student = await prisma.student.findUnique({
//     where: { rollNumber },
//     include: {
//       marks: {
//         include: {
//           subject: true,   // include the Subject model
//         }
//       },
//       class: true        // include the Class model
//     }
//   });
//   if (!student) return null;

//   // 2) Compute totals
//   const totalMarks = student.marks.reduce((sum, m) => sum + m.marks, 0);
//   // You don't have maxMarks on Subject—default to 100 or add it to your schema
//   const maxTotal = student.marks.length * 100;
//   const overallPct = (totalMarks / maxTotal) * 100;

//   // 3) Grade helper
//   const calcGrade = pct => {
//     if (pct >= 90) return 'A+';
//     if (pct >= 80) return 'A';
//     if (pct >= 70) return 'B+';
//     if (pct >= 60) return 'B';
//     if (pct >= 50) return 'C+';
//     if (pct >= 40) return 'C';
//     if (pct >= 33) return 'D';
//     return 'F';
//   };

//   // 4) Build subjects array
//   const subjects = student.marks.map(m => ({
//     subject:    m.subject.name,
//     marks:      m.marks,
//     maxMarks:   100,                    // or m.subject.maxMarks if you add that field
//     percentage: m.percentage,           // you stored this in Mark
//     grade:      m.grade
//   }));

//   // 5) Return the shaped result
//   return {
//     roll:        student.rollNumber,
//     name:        student.fullName,
//     class:       student.class.name,
//     section:     student.section,
//     examType:    student.marks[0]?.examType || 'N/A',
//     subjects,
//     totalMarks,
//     maxTotal,
//     percentage:  overallPct.toFixed(1),
//     grade:       calcGrade(overallPct)
//   };
// };

// module.exports = {
//   getResultByRoll
// };

// src/services/studentService.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


// src/services/studentService.js

async function login(studentId) {
  const student = await prisma.student.findUnique({
    where: { rollNumber: studentId },
    include: {
      // this brings in the entire Class record (id, name, createdAt, updatedAt)
      class: true
    }
  });

  if (!student) return null;

  // now build exactly the payload you want to hand back to the controller
  return {
    roll:    student.rollNumber,
    name:    student.fullName,
    section: student.section,       // this is on Student
    class:   student.class.name     // this came in via include
  };
}


 
/**
 * Fetch a student (by rollNumber) along with their marks, subject and class info,
 * then compute totals, percentages and grades.
 * @param {string} rollNumber
 * @returns {object|null} shaped result or null if not found
 */
async function getResultByRoll(rollNumber) {
  // 1) Load student + marks + subject + class
  const student = await prisma.student.findUnique({
    where: { rollNumber },
    include: {
      marks: {
        include: { subject: true }
      },
      class: true
    }
  });
  if (!student) return null;

  // 2) Compute totals
  const totalMarks = student.marks.reduce((sum, m) => sum + m.marks, 0);
  const maxTotal   = student.marks.length * 100;  // or pull from schema
  const overallPct = (totalMarks / maxTotal) * 100;

  // 3) Grade helper
  const calcGrade = (pct) => {
    if (pct >= 90) return 'A+';
    if (pct >= 80) return 'A';
    if (pct >= 70) return 'B+';
    if (pct >= 60) return 'B';
    if (pct >= 50) return 'C+';
    if (pct >= 40) return 'C';
    if (pct >= 33) return 'D';
    return 'F';
  };

  // 4) Format subjects array
  const subjects = student.marks.map(m => ({
    subject:    m.subject.name,
    marks:      m.marks,
    maxMarks:   100,
    percentage: m.percentage,
    grade:      m.grade
  }));

  // 5) Return the shaped data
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
}


module.exports = {
  getResultByRoll,
  login
};
