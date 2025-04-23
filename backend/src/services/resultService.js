// assuming you have a Result model with fields: student, subject, examType, marks, grade, examDate
exports.getResultsByStudent = async (studentId) => {
    return await Result.find({ student: studentId })
      .populate('subject', 'name')  // only need subject.id & name
      .lean();
  };
  