'use client';

import { useState, useEffect } from 'react';
import { subjectService } from '@/utils/api';

export default function ManageSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingSubjectId, setEditingSubjectId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [newSubject, setNewSubject] = useState({
    name: '',
    code: '',
    classId: '',
    teacherId: ''
  });

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const data = await subjectService.getSubjects();
      setSubjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching subjects:', err);
      setSubjects([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSubject = async () => {
    const { name, code, classId, teacherId } = newSubject;
    if (!name || !code || !classId || !teacherId) {
      alert('Please fill all required fields');
      return;
    }

    try {
      const addedSubject = await subjectService.addSubject({ name, code, classId, teacherId });
      setSubjects((prev) => [...prev, addedSubject]);
      resetForm();
    } catch (err) {
      console.error('Add error:', err);
      alert('Failed to add subject');
    }
  };

  const handleEditSubject = (subject) => {
    setNewSubject({
      name: subject.name,
      code: subject.code,
      classId: subject.classId || '',
      teacherId: subject.teacherId || ''
    });
    setEditingSubjectId(subject.id);
    setShowAddForm(true);
  };

  const handleUpdateSubject = async () => {
    try {
      const updatedSubject = await subjectService.updateSubject(editingSubjectId, newSubject);
      setSubjects((prev) =>
        prev.map((sub) => (sub.id === editingSubjectId ? updatedSubject : sub))
      );
      resetForm();
    } catch (err) {
      console.error('Update error:', err);
      alert('Failed to update subject');
    }
  };

  const handleDeleteSubject = async (id) => {
    if (!confirm('Are you sure you want to delete this subject?')) return;
    try {
      await subjectService.deleteSubject(id);
      setSubjects((prev) => prev.filter((sub) => sub.id !== id));
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete subject');
    }
  };

  const resetForm = () => {
    setNewSubject({ name: '', code: '', classId: '', teacherId: '' });
    setEditingSubjectId(null);
    setShowAddForm(false);
  };

  const filteredSubjects = subjects.filter((sub) =>
    [sub.name, sub.code, sub.teacherId]
      .join(' ')
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Subjects</h1>
        <button
          onClick={() => {
            if (editingSubjectId) resetForm();
            else setShowAddForm(!showAddForm);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        >
          {showAddForm || editingSubjectId ? 'Cancel' : 'Add Subject'}
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          className="w-full p-3 border border-gray-300 rounded-md"
          placeholder="Search by name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {showAddForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingSubjectId ? 'Edit Subject' : 'Add New Subject'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[{ label: 'Subject Name*', key: 'name' },
              { label: 'Subject Code*', key: 'code' },
              { label: 'Class ID*', key: 'classId' },
              { label: 'Teacher ID*', key: 'teacherId' }].map(({ label, key }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={newSubject[key]}
                  onChange={(e) => setNewSubject({ ...newSubject, [key]: e.target.value })}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end space-x-2">
            <button
              onClick={resetForm}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={editingSubjectId ? handleUpdateSubject : handleAddSubject}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
            >
              {editingSubjectId ? 'Update Subject' : 'Add Subject'}
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p>Loading…</p>
      ) : filteredSubjects.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {['Name', 'Code', 'Class', 'Teacher', 'Teacher ID', 'Actions'].map((col) => (
                    <th
                      key={col}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSubjects.map((sub) => (
                  <tr key={sub.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{sub.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{sub.code}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {sub.class?.name || sub.classId || '—'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {sub.teacher?.fullName || '—'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">{sub.teacherId}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm space-x-2">
                      <button
                        onClick={() => handleEditSubject(sub)}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteSubject(sub.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500">No subjects found.</p>
      )}
    </div>
  );
}
