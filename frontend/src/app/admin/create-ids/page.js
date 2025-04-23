
'use client';

import { useState } from 'react';
import { createStudent, createTeacher } from '@/utils/api';

export default function CreateIDs() {
  const [activeTab, setActiveTab] = useState('student');

  // STUDENT FORM STATE
  const [student, setStudent] = useState({
    fullName: '',
    rollNumber: '',
    classGrade: '',
    section: '',
    dob: '',
    academicYear: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
  });
  const [studentList, setStudentList] = useState([]);
  const [studentSearch, setStudentSearch] = useState('');

  // TEACHER FORM STATE
  const [teacher, setTeacher] = useState({
    fullName: '',
    teacherID: '',
    department: '',
    designation: '',
    qualification: '',
    classesHandled: '',
    doj: '',
  });
  const [teacherList, setTeacherList] = useState([]);
  const [teacherSearch, setTeacherSearch] = useState('');

  // 1) HANDLE STUDENT SUBMIT
  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = {
        fullName:      student.fullName,
        rollNumber:    student.rollNumber || undefined,            // backend can generate if blank
        section:       student.section,                           // <- REQUIRED
        classId:       `${student.classGrade}${student.section}`,
        dateOfBirth:   student.dob,                               
        academicYear:  student.academicYear,
        parent: {
          fullName:   student.parentName,
          email:      student.parentEmail,
          phone:      student.parentPhone,
          occupation: 'N/A',
        },
      };

      const result = await createStudent(body);
      if (result.success) {
        // append the returned student object
        setStudentList((prev) => [...prev, result.student]);
        // clear the form
        setStudent({
          fullName: '',
          rollNumber: '',
          classGrade: '',
          section: '',
          dob: '',
          academicYear: '',
          parentName: '',
          parentPhone: '',
          parentEmail: '',
        });
        alert(`✅ Created student: ${result.student.rollNumber}`);
      } else {
        alert(`❌ ${result.message}`);
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // 2) HANDLE TEACHER SUBMIT
  const handleTeacherSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        fullName:     teacher.fullName,
        teacherId:    teacher.teacherID,
        department:   teacher.department,
        designation:  teacher.designation,
        qualification:teacher.qualification,
        classes:      teacher.classesHandled.split(',').map(c => c.trim()),
        dateOfJoining: teacher.doj,
      };
      const result = await createTeacher(payload);
      if (result.success) {
        setTeacherList((prev) => [...prev, result.teacher]);
        setTeacher({
          fullName: '',
          teacherID: '',
          department: '',
          designation: '',
          qualification: '',
          classesHandled: '',
          doj: '',
        });
        alert(`✅ Created teacher: ${result.teacher.teacherId}`);
      } else {
        alert(`❌ ${result.message}`);
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // FILTERED LISTS
  const filteredStudents = studentList.filter(s =>
    s.fullName.toLowerCase().includes(studentSearch.toLowerCase()) ||
    s.rollNumber.toLowerCase().includes(studentSearch.toLowerCase())
  );
  const filteredTeachers = teacherList.filter(t =>
    t.fullName.toLowerCase().includes(teacherSearch.toLowerCase()) ||
    t.teacherId.toLowerCase().includes(teacherSearch.toLowerCase())
  );

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Create Student / Teacher IDs</h1>
      <div className="mb-6">
        <button
          className={`px-4 py-2 rounded ${activeTab === 'student' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          onClick={() => setActiveTab('student')}
        >
          Student IDs
        </button>
        <button
          className={`px-4 py-2 ml-4 rounded ${activeTab === 'teacher' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}
          onClick={() => setActiveTab('teacher')}
        >
          Teacher IDs
        </button>
      </div>

      {activeTab === 'student' ? (
        <>
          <form onSubmit={handleStudentSubmit} className="space-y-4 mb-6">
            <h2 className="text-xl font-semibold">Student Information</h2>
            <input
              type="text" required
              placeholder="Full Name"
              value={student.fullName}
              onChange={e => setStudent({ ...student, fullName: e.target.value })}
              className="border p-2 w-full rounded"
            />
            <input
              type="text"
              placeholder="Roll Number (optional)"
              value={student.rollNumber}
              onChange={e => setStudent({ ...student, rollNumber: e.target.value })}
              className="border p-2 w-full rounded"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="text" required
                placeholder="Class / Grade"
                value={student.classGrade}
                onChange={e => setStudent({ ...student, classGrade: e.target.value })}
                className="border p-2 w-full rounded"
              />
              <input
                type="text" required
                placeholder="Section"
                value={student.section}
                onChange={e => setStudent({ ...student, section: e.target.value })}
                className="border p-2 w-full rounded"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="date" required
                value={student.dob}
                onChange={e => setStudent({ ...student, dob: e.target.value })}
                className="border p-2 w-full rounded"
              />
              <input
                type="text" required
                placeholder="Academic Year"
                value={student.academicYear}
                onChange={e => setStudent({ ...student, academicYear: e.target.value })}
                className="border p-2 w-full rounded"
              />
            </div>

            <h2 className="text-xl font-semibold mt-6">Parent Information</h2>
            <input
              type="text" required
              placeholder="Parent's Full Name"
              value={student.parentName}
              onChange={e => setStudent({ ...student, parentName: e.target.value })}
              className="border p-2 w-full rounded"
            />
            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="tel" required
                placeholder="Parent's Phone"
                value={student.parentPhone}
                onChange={e => setStudent({ ...student, parentPhone: e.target.value })}
                className="border p-2 w-full rounded"
              />
              <input
                type="email" required
                placeholder="Parent's Email"
                value={student.parentEmail}
                onChange={e => setStudent({ ...student, parentEmail: e.target.value })}
                className="border p-2 w-full rounded"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Create Student & Parent IDs
            </button>
          </form>

          <input
            type="text"
            placeholder="Search students…"
            value={studentSearch}
            onChange={e => setStudentSearch(e.target.value)}
            className="border p-2 rounded mb-4 w-full"
          />

          <table className="min-w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2">Roll No</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Class</th>
                <th className="px-4 py-2">Section</th>
                <th className="px-4 py-2">DOB</th>
                <th className="px-4 py-2">Year</th>
                <th className="px-4 py-2">Parent</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(s => (
                <tr key={s.id || s.rollNumber} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{s.rollNumber}</td>
                  <td className="px-4 py-2">{s.fullName}</td>
                  <td className="px-4 py-2">{s.classGrade}</td>
                  <td className="px-4 py-2">{s.section}</td>
                  <td className="px-4 py-2">{s.dob}</td>
                  <td className="px-4 py-2">{s.academicYear}</td>
                  <td className="px-4 py-2">{s.parentName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <>
          <form onSubmit={handleTeacherSubmit} className="space-y-4 mb-6">
            <h2 className="text-xl font-semibold">Teacher Information</h2>
            <input
              type="text" required
              placeholder="Full Name"
              value={teacher.fullName}
              onChange={e => setTeacher({ ...teacher, fullName: e.target.value })}
              className="border p-2 w-full rounded"
            />
            <input
              type="text" required
              placeholder="Teacher ID"
              value={teacher.teacherID}
              onChange={e => setTeacher({ ...teacher, teacherID: e.target.value })}
              className="border p-2 w-full rounded"
            />
            <input
              type="text" required
              placeholder="Department"
              value={teacher.department}
              onChange={e => setTeacher({ ...teacher, department: e.target.value })}
              className="border p-2 w-full rounded"
            />
            <input
              type="text" required
              placeholder="Designation"
              value={teacher.designation}
              onChange={e => setTeacher({ ...teacher, designation: e.target.value })}
              className="border p-2 w-full rounded"
            />
            <input
              type="text" required
              placeholder="Qualification"
              value={teacher.qualification}
              onChange={e => setTeacher({ ...teacher, qualification: e.target.value })}
              className="border p-2 w-full rounded"
            />
            <input
              type="text" required
              placeholder="Classes Handled (comma‑sep)"
              value={teacher.classesHandled}
              onChange={e => setTeacher({ ...teacher, classesHandled: e.target.value })}
              className="border p-2 w-full rounded"
            />
            <input
              type="date" required
              value={teacher.doj}
              onChange={e => setTeacher({ ...teacher, doj: e.target.value })}
              className="border p-2 w-full rounded"
            />

            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Create Teacher ID
            </button>
          </form>

          <input
            type="text"
            placeholder="Search teachers…"
            value={teacherSearch}
            onChange={e => setTeacherSearch(e.target.value)}
            className="border p-2 rounded mb-4 w-full"
          />

          <table className="min-w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2">Teacher ID</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Department</th>
                <th className="px-4 py-2">Designation</th>
                <th className="px-4 py-2">Qualification</th>
                <th className="px-4 py-2">Classes</th>
                <th className="px-4 py-2">DOJ</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.map(t => (
                <tr key={t.id || t.teacherId} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{t.teacherId}</td>
                  <td className="px-4 py-2">{t.fullName}</td>
                  <td className="px-4 py-2">{t.department}</td>
                  <td className="px-4 py-2">{t.designation}</td>
                  <td className="px-4 py-2">{t.qualification}</td>
                  <td className="px-4 py-2">{(t.classes || []).join(', ')}</td>
                  <td className="px-4 py-2">{t.dateOfJoining}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
