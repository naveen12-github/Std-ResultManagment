
const teacherService = require('../services/teacherService');

exports.login = async (req, res) => {
  try {
    const { teacherId } = req.body;
    if (!teacherId) {
      return res.status(400).json({ success: false, error: 'Teacher ID is required' });
    }
    const teacher = await teacherService.login(teacherId);
    if (!teacher) {
      return res.status(404).json({ success: false, error: 'Teacher not found' });
    }
    return res.status(200).json({ success: true, teacher });
  } catch (err) {
    console.error('💥 Login error:', err);
    return res.status(500).json({ success: false, error: 'Login failed' });
  }
};

exports.addMarks = async (req, res) => {
  try {
    const result = await teacherService.addOrUpdateMarks(req.body);
    return res.status(201).json({ success: true, data: result });
  } catch (err) {
    console.error('🔥 Error adding marks:', err);
    return res.status(500).json({ success: false, error: err.message || 'Failed to add marks' });
  }
};

exports.updateMarks = async (req, res) => {
  try {
    const result = await teacherService.updateMarks(req.body);
    return res.status(200).json({ success: true, data: result });
  } catch (err) {
    console.error('🔥 Error updating marks:', err);
    return res.status(500).json({ success: false, error: err.message || 'Failed to update marks' });
  }
};

exports.viewResults = async (req, res) => {
  try {
    const { className, section } = req.query;
    const results = await teacherService.viewResults(className, section);
    return res.status(200).json({ success: true, data: results });
  } catch (err) {
    console.error('🔥 Error fetching results:', err);
    return res.status(500).json({ success: false, error: err.message || 'Failed to fetch results' });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const teacher = await teacherService.getProfile(teacherId);
    return res.status(200).json({ success: true, teacher });
  } catch (err) {
    console.error('🔥 Error fetching profile:', err);
    return res.status(500).json({ success: false, error: err.message || 'Failed to fetch profile' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const updated = await teacherService.updateProfile(teacherId, req.body);
    return res.status(200).json({ success: true, updated });
  } catch (err) {
    console.error('🔥 Error updating profile:', err);
    return res.status(500).json({ success: false, error: err.message || 'Failed to update profile' });
  }
};

exports.getStudentResults = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { student, marks } = await teacherService.fetchStudentResults(studentId);
    res.status(200).json({ success: true, student, marks });
  } catch (err) {
    if (err.message === 'Student not found') {
      return res.status(404).json({ success: false, error: err.message });
    }
    console.error('🔥 Error fetching student results:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};
// ── Download PDF ───────────────────────────────────────────────────────
exports.downloadPDF = async (req, res) => {
  const { studentId } = req.params
  try {
    // generateResultPDF must return a Buffer
    const pdfBuffer = await teacherService.generateResultPDF(studentId)

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${studentId}-results.pdf"`
    )
    res.send(pdfBuffer)
  } catch (err) {
    console.error('🔥 PDF generation error:', err)
    res
      .status(500)
      .json({ success: false, error: err.message || 'Could not download PDF' })
  }
}

// ── Download Excel ────────────────────────────────────────────────────
exports.downloadExcel = async (req, res) => {
  const { studentId } = req.params
  try {
    // generateResultExcel must return a Buffer
    const xlsxBuffer = await teacherService.generateResultExcel(studentId)

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${studentId}-results.xlsx"`
    )
    res.send(xlsxBuffer)
  } catch (err) {
    console.error('🔥 Excel generation error:', err)
    res
      .status(500)
      .json({ success: false, error: err.message || 'Could not download Excel' })
  }
}

