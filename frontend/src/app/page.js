// src/app/page.js
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white">
      {/* Header with Navbar */}
      <header className="bg-white shadow py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Student Result Management</h1>
        
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Welcome to Student Result Management</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
            A comprehensive platform for managing student results, classes, and academic information.
            Please select your role to continue.
          </p>

          {/* Role Selection Cards with Hover Zoom */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Link
              href="/auth/admin/login"
              className="bg-white shadow-md rounded-xl p-8 transition-transform transform hover:scale-105 flex flex-col items-center border-t-4 border-blue-600"
            >
              <div className="w-16 h-16 rounded-full bg-blue-100 mb-4 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Admin</h3>
              <p className="text-gray-600 text-sm">Manage the entire system</p>
            </Link>

            <Link
              href="/auth/teacher/login"
              className="bg-white shadow-md rounded-xl p-8 transition-transform transform hover:scale-105 flex flex-col items-center border-t-4 border-green-600"
            >
              <div className="w-16 h-16 rounded-full bg-green-100 mb-4 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Teacher</h3>
              <p className="text-gray-600 text-sm">Upload and manage marks</p>
            </Link>

            <Link
              href="/auth/student/login"
              className="bg-white shadow-md rounded-xl p-8 transition-transform transform hover:scale-105 flex flex-col items-center border-t-4 border-purple-600"
            >
              <div className="w-16 h-16 rounded-full bg-purple-100 mb-4 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Student</h3>
              <p className="text-gray-600 text-sm">View and download results</p>
            </Link>

            <Link
              href="/auth/parent/login"
              className="bg-white shadow-md rounded-xl p-8 transition-transform transform hover:scale-105 flex flex-col items-center border-t-4 border-orange-600"
            >
              <div className="w-16 h-16 rounded-full bg-orange-100 mb-4 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Parent</h3>
              <p className="text-gray-600 text-sm">Check your child's performance</p>
            </Link>
          </div>
        </div>
      </main>
      {/* Footer removed as requested */}
    </div>
  );
}