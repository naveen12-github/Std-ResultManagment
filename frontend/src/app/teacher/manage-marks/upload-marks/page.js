

'use client'

import { useState, useEffect } from 'react'
import { getClasses, getSubjects, addOrUpdateMarks } from '@/utils/api'

export default function UploadMarks() {
  const [form, setForm] = useState({
    classId:   '',
    studentId: '',
    subjectId: '',
    examType:  '',
    marks:     '',
    maxMarks:  100,
  })
  const [classList,   setClassList]   = useState([])
  const [subjectList, setSubjectList] = useState([])
  const [filtered,    setFiltered]    = useState([])
  const [log,         setLog]         = useState([])
  const [msg,         setMsg]         = useState({ error: '', success: '' })

  const examTypes = [
    'Mid-Term Assessment',
    'Final Exam',
    'Quiz',
    'Practical'
  ]

  // load classes & subjects
  useEffect(() => {
    ;(async () => {
      try {
        const [cls, sub] = await Promise.all([ getClasses(), getSubjects() ])
        setClassList(cls)
        setSubjectList(sub)
      } catch (e) {
        setMsg({ error: e.message, success: '' })
      }
    })()
  }, [])

  // filter subjects by class
  useEffect(() => {
    setFiltered(subjectList.filter(s => s.classId === form.classId))
  }, [form.classId, subjectList])

  const handleChange = e => {
    const { name, value } = e.target
    setMsg({ error: '', success: '' })
    setForm(f => ({ ...f, [name]: value }))
  }

  const calcGrade = (m, max) => {
    const pct = (m / max) * 100
    if (pct >= 90) return 'A+'
    if (pct >= 80) return 'A'
    if (pct >= 70) return 'B+'
    if (pct >= 60) return 'B'
    if (pct >= 50) return 'C'
    if (pct >= 40) return 'D'
    return 'F'
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const { classId, studentId, subjectId, examType, marks, maxMarks } = form

    if (![classId, studentId, subjectId, examType].every(Boolean) || marks === '') {
      return setMsg({ error: 'All fields are required', success: '' })
    }
    const m = parseInt(marks, 10)
    if (isNaN(m) || m < 0 || m > maxMarks) {
      return setMsg({ error: `Marks must be between 0 and ${maxMarks}`, success: '' })
    }

    const grade      = calcGrade(m, maxMarks)
    const percentage = +((m / maxMarks) * 100).toFixed(1)

    try {
      const result = await addOrUpdateMarks([{
        studentId,
        subjectId,
        examType,
        marks:      m,
        grade,
        percentage,
        classId
      }])
      const record = result[0]

      setLog(l => [
        {
          id:         record.id,
          ...form,
          marks:      m,
          grade,
          percentage
        },
        ...l
      ])
      setMsg({ error: '', success: '✔️ Marks uploaded successfully!' })
      setForm(f => ({ ...f, studentId: '', subjectId: '', examType: '', marks: '' }))
    } catch (e) {
      setMsg({ error: e.message, success: '' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Dark‑Gray Header */}
        <div className="bg-gray-800 text-white rounded-t-lg p-6 shadow">
          <h1 className="text-2xl font-semibold">Upload / Update Marks</h1>
        </div>

        {/* Card Container */}
        <div className="bg-white rounded-b-lg shadow-lg overflow-hidden">
          {/* Alerts */}
          <div className="p-4">
            {msg.error && (
              <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">{msg.error}</div>
            )}
            {msg.success && (
              <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">{msg.success}</div>
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 grid gap-6 md:grid-cols-2">
            {/* Class */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select
                name="classId"
                value={form.classId}
                onChange={handleChange}
                className="w-full border-gray-300 rounded focus:ring-gray-700 focus:border-gray-700"
              >
                <option value="">Select Class</option>
                {classList.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Roll Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
              <input
                name="studentId"
                value={form.studentId}
                onChange={handleChange}
                placeholder="e.g. STU2023-101"
                className="w-full border-gray-300 rounded focus:ring-gray-700 focus:border-gray-700"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select
                name="subjectId"
                value={form.subjectId}
                onChange={handleChange}
                disabled={!form.classId}
                className="w-full border-gray-300 rounded focus:ring-gray-700 focus:border-gray-700"
              >
                <option value="">Select Subject</option>
                {filtered.map(s => (
                  <option key={s.id} value={s.code}>{s.name}</option>
                ))}
              </select>
            </div>

            {/* Exam Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Exam Type</label>
              <select
                name="examType"
                value={form.examType}
                onChange={handleChange}
                className="w-full border-gray-300 rounded focus:ring-gray-700 focus:border-gray-700"
              >
                <option value="">Select Exam</option>
                {examTypes.map(x => (
                  <option key={x} value={x}>{x}</option>
                ))}
              </select>
            </div>

            {/* Marks Obtained */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Marks Obtained</label>
              <input
                name="marks"
                type="number"
                min="0"
                max={form.maxMarks}
                value={form.marks}
                onChange={handleChange}
                className="w-full border-gray-300 rounded focus:ring-gray-700 focus:border-gray-700"
              />
            </div>

            {/* Maximum Marks */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Marks</label>
              <input
                name="maxMarks"
                type="number"
                min="1"
                value={form.maxMarks}
                onChange={handleChange}
                className="w-full border-gray-300 rounded focus:ring-gray-700 focus:border-gray-700"
              />
            </div>

            {/* Black Submit Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full py-3 bg-black hover:bg-gray-900 text-white font-semibold rounded transition"
              >
                Submit Marks
              </button>
            </div>
          </form>

          {/* Recent Log */}
          {log.length > 0 && (
            <div className="p-6 border-t border-gray-200">
              <h2 className="text-lg font-medium mb-4">Recent Uploads</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-3 py-2">Roll</th>
                      <th className="px-3 py-2">Class</th>
                      <th className="px-3 py-2">Subject</th>
                      <th className="px-3 py-2">Exam</th>
                      <th className="px-3 py-2 text-center">Marks</th>
                      <th className="px-3 py-2 text-center">%</th>
                      <th className="px-3 py-2">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {log.map(e => (
                      <tr key={e.id} className="border-b">
                        <td className="px-3 py-2">{e.studentId}</td>
                        <td className="px-3 py-2">
                          {classList.find(c => c.id === e.classId)?.name}
                        </td>
                        <td className="px-3 py-2">{e.subjectId}</td>
                        <td className="px-3 py-2">{e.examType}</td>
                        <td className="px-3 py-2 text-center">{e.marks}/{e.maxMarks}</td>
                        <td className="px-3 py-2 text-center">{e.percentage}%</td>
                        <td className="px-3 py-2 font-semibold">{e.grade}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
