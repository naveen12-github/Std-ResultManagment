'use client';

import { useEffect, useState } from 'react';
import {
  getClasses,
  createClass,
  updateClass,
  deleteClass
} from '@/utils/api';

export default function ManageClasses() {
  const [classes, setClasses] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingClassId, setEditingClassId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // ensure all three fields always exist and are defined
  const [newClass, setNewClass] = useState({
    name: '',
    section: '',
    strength: '',
  });

  const reload = async () => {
    try {
      const list = await getClasses();
      setClasses(list);
    } catch (err) {
      console.error('Failed to load classes', err);
    }
  };

  useEffect(() => {
    reload();
  }, []);

  const handleEdit = (cls) => {
    setEditingClassId(cls.id);
    setNewClass({
      name:     cls.name,
      section:  cls.section,
      // explicitly set strength so it's never undefined
      strength: String(cls.strength),
    });
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this class?')) return;
    try {
      await deleteClass(id);
      await reload();
    } catch (err) {
      console.error(err);
      alert('Failed to delete class');
    }
  };

  const handleSave = async () => {
    if (!newClass.name || !newClass.section || !newClass.strength) {
      alert('Please fill name, section, and strength');
      return;
    }

    try {
      const payload = {
        name: newClass.name,
        section: newClass.section,
        strength: Number(newClass.strength),
      };

      if (editingClassId) {
        await updateClass(editingClassId, payload);
      } else {
        await createClass(payload);
      }

      setShowAddForm(false);
      setEditingClassId(null);
      setNewClass({ name: '', section: '', strength: '' });
      await reload();
    } catch (err) {
      console.error(err);
      alert(`Failed to ${editingClassId ? 'update' : 'create'} class`);
    }
  };

  const filteredClasses = classes.filter(cls =>
    cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.section.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Classes</h1>
        <button
          onClick={() => {
            setEditingClassId(null);
            setNewClass({ name: '', section: '', strength: '' });
            setShowAddForm(show => !show);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        >
          {showAddForm ? 'Cancel' : 'Add Class'}
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          className="w-full p-3 border border-gray-300 rounded-md"
          placeholder="Search classes..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {showAddForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingClassId ? 'Edit Class' : 'Add New Class'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {['name','section','strength'].map(field => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                  {field}
                </label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={newClass[field]}
                  onChange={e =>
                    setNewClass(nc => ({ ...nc, [field]: e.target.value }))
                  }
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <button
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-2 px-4 rounded-md mr-2"
              onClick={() => {
                setShowAddForm(false);
                setEditingClassId(null);
                setNewClass({ name: '', section: '', strength: '' });
              }}
            >
              Cancel
            </button>
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md"
              onClick={handleSave}
            >
              {editingClassId ? 'Update Class' : 'Add Class'}
            </button>
          </div>
        </div>
      )}

      {filteredClasses.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Section</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Strength</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredClasses.map(cls => (
                <tr key={cls.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{cls.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{cls.section}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{cls.strength}</td>
                  <td className="px-6 py-4 text-right text-sm font-medium">
                    <button onClick={() => handleEdit(cls)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(cls.id)} className="text-red-600 hover:text-red-900">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-500">
            No classes found. {searchTerm && 'Try adjusting your search.'}
          </p>
        </div>
      )}
    </div>
  );
}
