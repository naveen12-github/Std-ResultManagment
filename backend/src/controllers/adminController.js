// src/controllers/adminController.js
const adminService = require('../services/adminService');


// ── Authentication ────────────────────────────────────────────────────
exports.signup = async (req, res) => {
  try {
    const result = await adminService.signup(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const result = await adminService.login(req.body);
    res.status(200).json(result);
  } catch (err) {
    res.status(401).json({ success: false, message: err.message });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const result = await adminService.forgotPassword(req.body.email);
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ── Admin Dashboard ─────────────────────────────────────────────────
exports.createStudent = async (req, res) => {
  try {
    const result = await adminService.createStudent(req.body);
    res.status(201).json(result);
  } catch (err) {
    console.error('💥 createStudent error, payload =', req.body);
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createTeacher = async (req, res) => {
  try {
    const result = await adminService.createTeacher(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.createSubject = async (req, res) => {
  try {
    const result = await adminService.createSubject(req.body)
    res.status(201).json(result)
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}

exports.assignMarks = async (req, res) => {
  try {
    const result = await adminService.assignMarks(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const students = await adminService.getAllStudents({ limit });
    // wrap in { success, data } to match front‑end
    res.json({ success: true, data: students });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllSubjects = async (req, res) => {
    try {
       // delegate to your service layer
      const subjects = await adminService.getAllSubjects();
      // <<<<< here we send back the raw array, not wrapped in an object
      return res.status(200).json(subjects);
    } catch (error) {
      console.error("Error fetching subjects:", error);
      return res.status(500).json({ success: false, message: 'Server error' });
    }
 };

 exports.getAllClasses = async (req, res) => {
  try {
    const classes = await adminService.getAllClasses();
    // return the raw array, exactly what the front‑end expects
    return res.status(200).json(classes);
  } catch (err) {
    console.error('Error fetching classes:', err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getResultsByStudent = async (req, res) => {
  try {
    const studentId = req.params.studentId;
    // delegate to service
    const data = await adminService.getResultsByStudent(studentId);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// in src/controllers/adminController.js

exports.updateClass = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, section, strength } = req.body;
    if (!name || !section || strength == null) {
      return res.status(400).json({ success: false, message: 'name, section and strength are required' });
    }
    const cls = await adminService.updateClass(id, { name, section, strength: Number(strength) });
    return res.json({ success: true, class: cls });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};


exports.deleteClass = async (req, res) => {
  try {
    const { id } = req.params
    await adminService.deleteClass(id)
    res.json({ success: true })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}
// adminController.js
exports.createClass = async (req, res) => {
  try {
    const { name, section, strength } = req.body;

    // validate
    if (!name || !section || strength == null) {
      return res.status(400).json({
        success: false,
        message: 'name, section and strength are all required'
      });
    }
    if (typeof strength !== 'number' || strength < 0) {
      return res.status(400).json({
        success: false,
        message: 'strength must be a non-negative integer'
      });
    }

    const result = await adminService.createClass({ name, section, strength });
    return res.status(201).json({ success: true, ...result });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

// Update Subject
exports.updateSubject = async (req, res) => {
  try {
    const { id } = req.params
    const { name, code, classId, teacherId } = req.body
    if (!name || !code || !classId || !teacherId) {
      return res.status(400).json({ success: false, message: 'All fields are required' })
    }
    const updated = await adminService.updateSubject(id, { name, code, classId, teacherId })
    res.json({ success: true, subject: updated })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}

// Delete Subject
exports.deleteSubject = async (req, res) => {
  try {
    await adminService.deleteSubject(req.params.id)
    res.json({ success: true })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}


// ── Dashboard Stats ────────────────────────────────────────────────────────
exports.getStats = async (_req, res) => {
  try {
    const stats = await adminService.getStats();
    res.status(200).json(stats);
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};
