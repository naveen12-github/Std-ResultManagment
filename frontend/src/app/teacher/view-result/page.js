

'use client';

import { useState } from 'react';
import { 
  getStudentResults, 
  downloadStudentResultPDF, 
  downloadStudentResultExcel 
} from '@/utils/api';

export default function ViewResult() {
  const [rollNumber, setRollNumber] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [error, setError] = useState('');

  const calculateGrade = (percentage) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C+';
    if (percentage >= 40) return 'C';
    if (percentage >= 33) return 'D';
    return 'F';
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A+': return 'bg-green-100 text-green-800';
      case 'A':  return 'bg-green-50 text-green-700';
      case 'B+': return 'bg-blue-100 text-blue-800';
      case 'B':  return 'bg-blue-50 text-blue-700';
      case 'C+': return 'bg-yellow-100 text-yellow-800';
      case 'C':  return 'bg-yellow-50 text-yellow-700';
      case 'D':  return 'bg-orange-100 text-orange-800';
      case 'F':  return 'bg-red-100 text-red-800';
      default:   return 'bg-gray-100 text-gray-800';
    }
  };

  const handleShowResult = async () => {
    setError('');
    setStudentData(null);

    if (!rollNumber.trim()) {
      setError('Please enter a roll number.');
      return;
    }

    try {
      const { student, marks } = await getStudentResults(rollNumber.trim());
      const totalMarks = marks.reduce((sum, m) => sum + m.marks, 0);
      const maxTotal   = marks.length * 100;
      const overallPct = (marks.length ? (totalMarks / maxTotal) * 100 : 0);
      const overallGr  = calculateGrade(overallPct);

      setStudentData({
        roll:       student.rollNumber,
        name:       student.fullName,
        class:      student.classId,
        section:    student.section,
        subjects:   marks.map(m => ({
                      subject:    m.subject.name,
                      marks:      m.marks,
                      maxMarks:   100,
                      percentage: m.percentage.toFixed(1),
                      grade:      m.grade
                    })),
        totalMarks,
        maxTotal,
        percentage: overallPct.toFixed(1),
        grade:      overallGr
      });
    } catch (err) {
      setError(err.message || 'Failed to fetch results');
    }
  };

  const handleDownloadPDF = async () => {
    try {
      await downloadStudentResultPDF(rollNumber.trim());
    } catch (err) {
      alert(err.message || 'PDF download failed');
    }
  };

  const handleDownloadExcel = async () => {
    try {
      await downloadStudentResultExcel(rollNumber.trim());
    } catch (err) {
      alert(err.message || 'Excel download failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-8">View Result</h1>

        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="max-w-md mx-auto">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter Roll Number
            </label>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Enter Roll Number"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleShowResult}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                View Result
              </button>
            </div>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          </div>
        </div>

        {/* Results Section */}
        {studentData && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* Student Info */}
            <div className="border-b pb-4 mb-6">
              <h2 className="text-xl font-bold text-gray-900">{studentData.name}</h2>
              <p className="text-gray-600">
                Roll Number: {studentData.roll} | Class: {studentData.class} Section {studentData.section}
              </p>
            </div>

            {/* Marks Table */}
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Subject</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-500">Marks</th>
                    <th className="px-4 py-3 text-center text-sm font-medium text-gray-500">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {studentData.subjects.map((subj, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">
                        {subj.subject}
                      </td>
                      <td className="px-4 py-3 text-sm text-center text-gray-500">
                        {subj.marks}/{subj.maxMarks}
                        <div className="text-xs text-gray-500">
                          {subj.percentage}% 
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getGradeColor(subj.grade)}`}>
                          {subj.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50 font-medium">
                    <td className="px-4 py-3 text-sm text-gray-900">Total</td>
                    <td className="px-4 py-3 text-sm text-center text-gray-900">
                      {studentData.totalMarks}/{studentData.maxTotal}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getGradeColor(studentData.grade)}`}>
                        {studentData.grade}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Overall Percentage */}
            <div className="bg-blue-50 rounded-lg p-4 mb-6 text-center">
              <p className="text-sm text-gray-600">Overall Percentage</p>
              <p className="text-xl font-semibold text-blue-700">{studentData.percentage}%</p>
            </div>

            {/* Download Buttons */}
            <div className="flex justify-end gap-4">
              <button
                onClick={handleDownloadPDF}
                className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Download PDF
              </button>
              <button
                onClick={handleDownloadExcel}
                className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Download Excel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
