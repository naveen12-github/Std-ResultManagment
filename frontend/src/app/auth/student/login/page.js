'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { studentLogin } from '@/utils/api'; // alias import — clean and error-free

export default function StudentLogin() {
  const [studentId, setStudentId] = useState('');
  const [error, setError]         = useState('');
  const router                    = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!studentId.trim()) {
      setError('Please enter your Student ID.');
      return;
    }

    try {
      const student = await studentLogin(studentId.trim());
      localStorage.setItem('student', JSON.stringify(student));
      router.push(`/student/view-result?roll=${student.roll}`);

    } catch (err) {
      setError(err.message || 'Invalid Student ID.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-md shadow p-6">
        <h1 className="text-2xl font-bold text-center mb-4">Student Login</h1>

        {error && (
          <p className="text-red-600 text-sm text-center mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="studentId" className="block text-sm font-medium">
              Student ID
            </label>
            <input
              id="studentId"
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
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
