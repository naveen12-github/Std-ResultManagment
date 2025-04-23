const resultService = require('../services/resultService');

exports.getResultsByStudent = async (req, res) => {
  try {
    const studentId = req.params.id;
    const data = await resultService.getResultsByStudent(studentId);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
