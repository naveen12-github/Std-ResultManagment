const parentService = require('../services/parentService.js');
const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');

const loginParent = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: 'Email is required' });
  }

  try {
    const parent = await parentService.findParentByEmail(email);

    if (!parent) {
      return res.status(404).json({ success: false, message: 'Parent not found' });
    }

    res.status(200).json({ success: true, data: parent });
  } catch (error) {
    console.error('Parent login error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};



// Get result by student roll number
const getResultByRollNumber = async (req, res) => {
  const { rollNumber } = req.params;

  try {
    const result = await parentService.getResultByRoll(rollNumber);

    if (!result) {
      return res.status(404).json({ message: 'No results found for this roll number.' });
    }

    res.status(200).json({
      message: 'Result fetched successfully.',
      data: result,
    });
  } catch (error) {
    console.error('Error fetching result:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};

// Download result as PDF
const downloadPDF = async (req, res) => {
  const { rollNumber } = req.params;

  try {
    const result = await parentService.getResultByRoll(rollNumber);

    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=${rollNumber}_Result.pdf`);
    doc.pipe(res);

    doc.fontSize(20).text('Student Report Card', { align: 'center' });
    doc.moveDown();

    doc.fontSize(12).text(`Roll Number: ${result.roll}`);
    doc.text(`Name: ${result.name}`);
    doc.text(`Class: ${result.class}`);
    doc.text(`Section: ${result.section}`);
    doc.text(`Exam Type: ${result.examType}`);
    doc.moveDown();

    doc.fontSize(14).text('Subjects & Marks');
    doc.moveDown(0.5);
    result.subjects.forEach(sub => {
      doc.text(`${sub.subject}: ${sub.marks} / ${sub.maxMarks} - Grade: ${sub.grade}`);
    });

    doc.moveDown();
    doc.text(`Total: ${result.totalMarks} / ${result.maxTotal}`);
    doc.text(`Percentage: ${result.percentage}%`);
    doc.text(`Overall Grade: ${result.grade}`);

    doc.end();
  } catch (err) {
    console.error('PDF generation error:', err);
    res.status(500).json({ message: 'PDF generation failed.' });
  }
};

// Download result as Excel
const downloadExcel = async (req, res) => {
  const { rollNumber } = req.params;

  try {
    const result = await parentService.getResultByRoll(rollNumber);

    if (!result) return res.status(404).json({ message: 'Result not found' });

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Student Result');

    sheet.columns = [
      { header: 'Subject', key: 'subject', width: 25 },
      { header: 'Marks', key: 'marks', width: 10 },
      { header: 'Max Marks', key: 'maxMarks', width: 15 },
      { header: 'Percentage', key: 'percentage', width: 15 },
      { header: 'Grade', key: 'grade', width: 10 }
    ];

    result.subjects.forEach(sub => {
      sheet.addRow({
        subject: sub.subject,
        marks: sub.marks,
        maxMarks: sub.maxMarks,
        percentage: sub.percentage,
        grade: sub.grade
      });
    });

    sheet.addRow({});
    sheet.addRow({ subject: 'Total', marks: result.totalMarks, maxMarks: result.maxTotal });
    sheet.addRow({ subject: 'Overall Percentage', marks: `${result.percentage}%`, grade: result.grade });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=${rollNumber}_Result.xlsx`);

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error('Excel generation error:', err);
    res.status(500).json({ message: 'Excel generation failed.' });
  }
};

module.exports = {
  loginParent,
  getResultByRollNumber,
  downloadPDF,
  downloadExcel
};

