'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { teacherLogin } from '@/utils/api';

export default function TeacherLogin() {
  const [teacherId, setTeacherId] = useState('');
  const [error, setError]         = useState('');
  const router                    = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!teacherId.trim()) {
      setError('Please enter your Teacher ID.');
      return;
    }

    try {
      const teacher = await teacherLogin(teacherId.trim());
      // store teacher object in localStorage (or context)
      localStorage.setItem('teacher', JSON.stringify(teacher));
      // navigate to your teacher dashboard (adjust path as needed)
      router.push(`/teacher/dashboard?teacherId=${encodeURIComponent(teacher.teacherId)}`);
    } catch (err) {
      setError(err.message || 'Invalid Teacher ID.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-md shadow p-6">
        <h1 className="text-2xl font-bold text-center mb-4">Teacher Login</h1>

        {error && (
          <p className="text-red-600 text-sm text-center mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="teacherId" className="block text-sm font-medium">
              Teacher ID
            </label>
            <input
              id="teacherId"
              type="text"
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link href="/" className="text-sm text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
