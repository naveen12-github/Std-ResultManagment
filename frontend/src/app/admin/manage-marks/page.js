

'use client';

import { useState, useEffect } from 'react';
import { studentService, resultService } from '@/utils/api';

export default function ManageMarks() {
  // ── State ────────────────────────────────────────────────────────────────
  const [students, setStudents]       = useState([]);
  const [loading, setLoading]         = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedExam, setSelectedExam]       = useState(null);
  const [isEditing, setIsEditing]     = useState(false);
  const [editedMarks, setEditedMarks] = useState({});
  const [error, setError]             = useState('');

  // ── Load all students once on mount ────────────────────────────────────
  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const list = await studentService.getAllStudents({ limit: 100 });
        const formatted = list.map(s => ({
          id:         s.id,
          rollNumber: s.rollNumber,
          name:       s.fullName,
          class:      s.class?.name || 'N/A',
          section:    s.section,
          exams:      []
        }));
        setStudents(formatted);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // ── Grade Calculator ────────────────────────────────────────────────────
  const calculateGrade = (marks, max) => {
    const pct = (marks / max) * 100;
    if (pct >= 90) return 'A+';
    if (pct >= 80) return 'A';
    if (pct >= 70) return 'B+';
    if (pct >= 60) return 'B';
    if (pct >= 50) return 'C';
    if (pct >= 40) return 'D';
    return 'F';
  };

  // ── Fetch & Format One Student’s Results ──────────────────────────────
  const loadStudentResults = async (student) => {
    setLoading(true);
    setError('');
    try {
      const results = await resultService.getResultsByStudent(student.id);
      if (!results.length) {
        setError('No exam records found for this student');
        return;
      }

      // group by examType
      const groups = {};
      results.forEach(r => {
        if (!groups[r.examType]) {
          groups[r.examType] = {
            examId:        r.examType,
            examName:      r.examType,
            examDate:      new Date(r.examDate).toLocaleDateString(),
            subjects:      [],
            totalMarks:    0,
            maxTotalMarks: 0
          };
        }
        groups[r.examType].subjects.push({
          id:       r.subject.id,
          name:     r.subject.name,
          marks:    r.marks,
          maxMarks: 100,
          grade:    r.grade
        });
        groups[r.examType].totalMarks    += r.marks;
        groups[r.examType].maxTotalMarks += 100;
      });

      Object.values(groups).forEach(ex => {
        ex.percentage   = (ex.totalMarks / ex.maxTotalMarks) * 100;
        ex.overallGrade = calculateGrade(ex.totalMarks, ex.maxTotalMarks);
      });

      const updated      = { ...student, exams: Object.values(groups) };
      setSelectedStudent(updated);
      setSelectedExam(updated.exams[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ── Search Handler ─────────────────────────────────────────────────────
  const handleSearch = () => {
    setError('');
    if (!searchQuery.trim()) {
      setError('Please enter a roll number or name');
      return;
    }

    const q = searchQuery.trim().toLowerCase();
    const found = students.find(s =>
      s.rollNumber.toLowerCase() === q
      || s.name.toLowerCase().includes(q)
    );

    if (found) {
      loadStudentResults(found);
    } else {
      setError('Student not found. Check roll number or name.');
    }
  };

  // ── Edit / Save Marks ───────────────────────────────────────────────────
  const startEditing = () => {
    if (!selectedExam) return;
    const init = {};
    selectedExam.subjects.forEach(s => init[s.id] = s.marks);
    setEditedMarks(init);
    setIsEditing(true);
  };

  const saveEdited = () => {
    const copy = JSON.parse(JSON.stringify(selectedStudent));
    const exam = copy.exams.find(e => e.examId === selectedExam.examId);
    let total = 0;

    exam.subjects.forEach(sub => {
      const m = parseInt(editedMarks[sub.id], 10) || 0;
      sub.marks = m;
      sub.grade = calculateGrade(m, sub.maxMarks);
      total += m;
    });

    exam.totalMarks    = total;
    exam.percentage    = (total / exam.maxTotalMarks) * 100;
    exam.overallGrade  = calculateGrade(total, exam.maxTotalMarks);

    setSelectedStudent(copy);
    setSelectedExam(copy.exams.find(e => e.examId === exam.examId));
    setStudents(students.map(s => s.id === copy.id ? copy : s));
    setIsEditing(false);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setEditedMarks({});
  };

  // ── Helper for badge colors ──────────────────────────────────────────────
  const gradeClass = g => {
    switch (g) {
      case 'A+': case 'A':  return 'bg-green-100 text-green-800';
      case 'B+': case 'B':  return 'bg-blue-100 text-blue-800';
      case 'C':             return 'bg-yellow-100 text-yellow-800';
      case 'D':             return 'bg-orange-100 text-orange-800';
      case 'F':             return 'bg-red-100 text-red-800';
      default:              return 'bg-gray-100 text-gray-800';
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Manage Student Marks</h1>

      {/* Search */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="flex gap-4">
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Roll number or name…"
            className="flex-1 p-2 border rounded"
          />
          <button 
            onClick={handleSearch}
            className="bg-blue-600 text-white px-4 rounded"
          >
            Search
          </button>
        </div>
        {error && <p className="mt-2 text-red-600">{error}</p>}
      </div>

      {loading && <p>Loading…</p>}

      {/* Results */}
      {selectedStudent && selectedExam && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Student Info */}
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold">{selectedStudent.name}</h2>
            <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div><strong>Roll:</strong> {selectedStudent.rollNumber}</div>
              <div><strong>Class:</strong> {selectedStudent.class}</div>
              <div><strong>Section:</strong> {selectedStudent.section}</div>
            </div>
          </div>

          {/* Exam Tabs */}
          <div className="border-b">
            <div className="flex">
              {selectedStudent.exams.map(ex => (
                <button
                  key={ex.examId}
                  onClick={() => { setSelectedExam(ex); setIsEditing(false); }}
                  className={`px-4 py-2 font-medium border-b-2 ${
                    selectedExam.examId === ex.examId
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {ex.examName}
                </button>
              ))}
            </div>
          </div>

          {/* Exam Summary */}
          <div className="p-4 bg-gray-50 flex justify-between">
            <div>
              <h3 className="font-medium">{selectedExam.examName}</h3>
              <p className="text-sm text-gray-500">{selectedExam.examDate}</p>
            </div>
            <div className="text-right">
              <p><strong>Overall:</strong> {selectedExam.percentage.toFixed(1)}%</p>
              <p>
                <strong>Grade:</strong>{' '}
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${gradeClass(selectedExam.overallGrade)}`}>
                  {selectedExam.overallGrade}
                </span>
              </p>
            </div>
          </div>

          {/* Marks Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {['Subject','Marks','Out of','%','Grade'].map(col => (
                    <th key={col} className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {selectedExam.subjects.map(sub => (
                  <tr key={sub.id}>
                    <td className="px-4 py-2">{sub.name}</td>
                    <td className="px-4 py-2">
                      {isEditing
                        ? <input
                            type="number"
                            min="0"
                            max={sub.maxMarks}
                            value={editedMarks[sub.id]}
                            onChange={e => {
                              const v = Math.max(0, Math.min(sub.maxMarks, parseInt(e.target.value)||0));
                              setEditedMarks(m => ({ ...m, [sub.id]: v }));
                            }}
                            className="w-16 p-1 border rounded"
                          />
                        : sub.marks
                      }
                    </td>
                    <td className="px-4 py-2">{sub.maxMarks}</td>
                    <td className="px-4 py-2">
                      {(((isEditing ? editedMarks[sub.id] : sub.marks) / sub.maxMarks) * 100).toFixed(1)}%
                    </td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        gradeClass(
                          isEditing
                            ? calculateGrade(editedMarks[sub.id], sub.maxMarks)
                            : sub.grade
                        )
                      }`}>
                        {isEditing
                          ? calculateGrade(editedMarks[sub.id], sub.maxMarks)
                          : sub.grade}
                      </span>
                    </td>
                  </tr>
                ))}

                {/* Totals Row */}
                <tr className="bg-gray-50 font-medium">
                  <td className="px-4 py-2">Total</td>
                  <td className="px-4 py-2">
                    {isEditing
                      ? Object.values(editedMarks).reduce((a,b)=>a+b,0)
                      : selectedExam.totalMarks}
                  </td>
                  <td className="px-4 py-2">{selectedExam.maxTotalMarks}</td>
                  <td className="px-4 py-2">
                    {(
                      (isEditing
                        ? Object.values(editedMarks).reduce((a,b)=>a+b,0)
                        : selectedExam.totalMarks
                      ) / selectedExam.maxTotalMarks * 100
                    ).toFixed(1)}%
                  </td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      gradeClass(
                        isEditing
                          ? calculateGrade(
                              Object.values(editedMarks).reduce((a,b)=>a+b,0),
                              selectedExam.maxTotalMarks
                            )
                          : selectedExam.overallGrade
                      )
                    }`}>
                      {isEditing
                        ? calculateGrade(
                            Object.values(editedMarks).reduce((a,b)=>a+b,0),
                            selectedExam.maxTotalMarks
                          )
                        : selectedExam.overallGrade}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Edit / Save Buttons */}
          <div className="p-4 bg-gray-50 flex justify-end gap-2">
            {isEditing
              ? <>
                  <button onClick={cancelEditing} className="px-4 py-2 bg-gray-300 rounded">
                    Cancel
                  </button>
                  <button onClick={saveEdited} className="px-4 py-2 bg-green-600 text-white rounded">
                    Save
                  </button>
                </>
              : <button onClick={startEditing} className="px-4 py-2 bg-blue-600 text-white rounded">
                  Edit Marks
                </button>
            }
          </div>
        </div>
      )}

      {/* Placeholder */}
      {!selectedStudent && !loading && (
        <div className="bg-white p-8 rounded shadow text-center">
          <p className="text-gray-500">Search a student to view and manage marks.</p>
        </div>
      )}
    </div>
  );
}

