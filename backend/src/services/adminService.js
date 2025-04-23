

// src/services/adminService.js

const bcrypt = require('bcrypt');
const jwt    = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const SECRET = process.env.JWT_SECRET;


// ── Auth methods ─────────────────────────────────────────────────────────────

exports.signup = async ({ fullName, email, password }) => {
  if (await prisma.admin.findUnique({ where: { email } })) {
    throw new Error('Admin already exists');
  }
  const hashed = await bcrypt.hash(password, 10);
  await prisma.admin.create({ data: { fullName, email, password: hashed } });
  return { success: true, message: 'Admin registered successfully' };
};

exports.login = async ({ email, password }) => {
  const admin = await prisma.admin.findUnique({ where: { email } });
  if (!admin || !await bcrypt.compare(password, admin.password)) {
    throw new Error('Invalid credentials');
  }
  const token = jwt.sign({ id: admin.id, email: admin.email }, SECRET, { expiresIn: '1d' });
  return { success: true, token };
};

exports.forgotPassword = async (email) => {
  if (!await prisma.admin.findUnique({ where: { email } })) {
    throw new Error('Email not found');
  }
  return { success: true, message: 'Password reset link sent (simulated)' };
};

// ── Dashboard methods ────────────────────────────────────────────────────────

exports.createParent = async ({ fullName, email, phone, occupation }) => {
  let parent = await prisma.parent.findUnique({ where: { email } });
  if (parent) return parent;
  return prisma.parent.create({
    data: { fullName, email, phone, occupation }
  });
};

exports.createStudent = async ({
  rollNumber,
  fullName,
  section,
  classId,      // friendly name like "CL10-A"
  dateOfBirth,
  academicYear,
  parent        // { fullName, email, phone, occupation }
}) => {
  // 1) Find class by name
  const foundClass = await prisma.class.findFirst({ where: { name: classId } });
  if (!foundClass) throw new Error(`Class "${classId}" does not exist`);

  // 2) Create student and parent in one step
  const student = await prisma.student.create({
    data: {
      rollNumber,
      fullName,
      section,
      dateOfBirth: new Date(dateOfBirth),
      academicYear,
      class: {
        connect: { id: foundClass.id }
      },
      parent: {
        create: {
          fullName: parent.fullName,
          email: parent.email,
          phone: parent.phone,
          occupation: parent.occupation || 'N/A'
        }
      }
    }
  });

  return { success: true, student };
};


exports.createTeacher = async (data) => {
  const teacher = await prisma.teacher.create({
    data: { ...data, dateOfJoining: new Date(data.dateOfJoining) }
  });
  return { success: true, teacher };
};

// src/services/adminService.js

exports.createSubject = async ({ name, code, classId, teacherId }) => {
  // 1) classId here is name → lookup UUID
  const cls = await prisma.class.findUnique({ where: { name: classId } });
  if (!cls) throw new Error(`Class "${classId}" does not exist`);

  // 2) teacherId is your business code, lookup real UUID
  const teacher = await prisma.teacher.findUnique({ where: { teacherId } });
  if (!teacher) throw new Error(`Teacher "${teacherId}" not found`);

  // 3) create
  const subject = await prisma.subject.create({
    data: {
      name,
      code,
      classId:   cls.id,
      teacherId: teacher.id
    }
  });

  return { success: true, subject };
};



exports.assignMarks = async ({
  studentId,     // e.g. "STU12345"
  subjectId,     // e.g. "MATH101"
  examType,
  marks,
  grade,
  percentage
}) => {
  // 1) Resolve student rollNumber to UUID
  const student = await prisma.student.findUnique({
    where: { rollNumber: studentId }
  });
  if (!student) throw new Error(`Student "${studentId}" not found`);

  // 2) Resolve subject code to UUID
  const subject = await prisma.subject.findUnique({
    where: { code: subjectId }
  });
  if (!subject) throw new Error(`Subject "${subjectId}" not found`);

  // 3) Create marks entry (fixed `mark` model name)
  const markRecord = await prisma.mark.create({
    data: {
      studentId: student.id,
      subjectId: subject.id,
      examType,
      marks,
      grade,
      percentage,
      classId: student.classId // optional: helpful for reporting
    }
  });

  return { success: true, marks: markRecord };
};





exports.getAllStudents = async ({ limit }) => {
  const students = await prisma.student.findMany({
    take: limit,
    include: {
      class: true,
      parent: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  return students.map(s => ({
    id: s.id,
    rollNumber: s.rollNumber,
    fullName: s.fullName,
    section: s.section,
    dateOfBirth: s.dateOfBirth,
    academicYear: s.academicYear,
    class: {
      name: s.class.name
    },
    parent: {
      fullName: s.parent.fullName,
      email: s.parent.email
    }
  }));
};

exports.getAllSubjects = () => {
  return prisma.subject.findMany({
    include: {
      class: true,
      teacher: true
    }
  });
};

exports.getAllClasses = async () => {
  return await prisma.class.findMany({
    orderBy: { name: 'asc' }
  });
};


exports.getResultsByStudent = async (studentId) => {
  // fetch all the mark records for that student
  const raw = await prisma.mark.findMany({
    where: { studentId },
    include: { subject: true }
  });

  // massage into the shape your front‑end expects
  return raw.map(r => ({
    examType:  r.examType,
    examDate:  r.examDate,
    marks:     r.marks,
    grade:     r.grade,
    percentage:r.percentage,
    subject:   { id: r.subject.id, name: r.subject.name }
  }));
};



// adminService.js
exports.createClass = async ({ name, section, strength }) => {
  
  const existing = await prisma.class.findUnique({ where: { name } });
  if (existing) {
    throw new Error(`Class "${name}" already exists`);
  }

  const cls = await prisma.class.create({
    data: { name, section, strength }
  });

  return { message: 'Class created successfully', class: cls };
};

exports.updateClass = async (id, { name, section, strength }) => {
  // optional: check class exists first
  const existing = await prisma.class.findUnique({ where: { id } });
  if (!existing) {
    throw new Error(`Class with id "${id}" not found`);
  }

  // now update
  const updated = await prisma.class.update({
    where: { id },            // ← here!
    data: { name, section, strength },
  });

  return updated;
};
exports.deleteClass = async (id) => {
  await prisma.class.delete({ where: { id } })
}

// sujectservice

// Update
exports.updateSubject = (id, { name, code, classId, teacherId }) => {
  return prisma.subject.update({
    where: { id },
    data: { name, code, classId, teacherId }
  })
}

// Delete
exports.deleteSubject = (id) => {
  return prisma.subject.delete({ where: { id } })
}

//dashboard

// ── Dashboard Stats ────────────────────────────────────────────────────────
exports.getStats = async () => {
  const classes = await prisma.class.count();
  const subjects = await prisma.subject.count();
  const marksEntries = await prisma.mark.count();
  const students = await prisma.student.count();
  const teachers = await prisma.teacher.count();
  // “User IDs created” = student rollNumbers + teacherIds
  const idsCreated = students + teachers;

  return { classes, subjects, marksEntries, idsCreated };
};


