'use client';
import Link from 'next/link';

const ManageMarks = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-2xl font-bold text-gray-900">Manage Marks</h1>
          <p className="mt-1 text-sm text-gray-600">
            Choose an option to manage student marks
          </p>
        </div>

        {/* Options Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Upload Marks Card */}
          <Link
            href="/teacher/manage-marks/upload-marks"
            className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow duration-300"
          >
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 bg-blue-500 rounded-md p-3">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                    />
                  </svg>
                </div>
                <div className="ml-5">
                  <h3 className="text-lg font-medium text-gray-900">Upload Marks</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Upload marks for multiple students using Excel or CSV files
                  </p>
                </div>
              </div>
            </div>
          </Link>

       
        </div>
      </div>
    </div>
  );
};

export default ManageMarks; 