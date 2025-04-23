// src/app/admin/page.js
export default function AdminDashboard() {
    // Dummy stats data and recent activity
    const stats = {
      classes: 12,
      subjects: 24,
      marksEntries: 210,
      idsCreated: 150,
    };
  
    const recentActivity = [
      { id: 1, description: "Added new class: Grade 10", time: "10 mins ago" },
      { id: 2, description: "Updated subject: Mathematics", time: "25 mins ago" },
      { id: 3, description: "Created teacher ID: John Doe", time: "1 hour ago" },
      { id: 4, description: "Updated marks for Grade 9 Science", time: "2 hours ago" },
      { id: 5, description: "Created student ID: Jane Smith", time: "3 hours ago" },
    ];
  
    return (
      <div>
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-2 text-gray-600">Welcome to the administration portal. Manage all aspects of the system from here.</p>
        </header>
  
        {/* Quick Stats Section */}
        <div className="grid gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow transition-shadow duration-300 border border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-gray-700">Total Classes</h2>
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>
            <p className="mt-4 text-3xl font-bold text-blue-600">{stats.classes}</p>
            <p className="mt-1 text-sm text-gray-500">Classes registered</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow transition-shadow duration-300 border border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-gray-700">Subjects</h2>
              <div className="p-2 bg-green-100 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
            <p className="mt-4 text-3xl font-bold text-green-600">{stats.subjects}</p>
            <p className="mt-1 text-sm text-gray-500">Total subjects</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow transition-shadow duration-300 border border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-gray-700">Marks Entries</h2>
              <div className="p-2 bg-purple-100 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
            </div>
            <p className="mt-4 text-3xl font-bold text-purple-600">{stats.marksEntries}</p>
            <p className="mt-1 text-sm text-gray-500">Mark records entered</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow transition-shadow duration-300 border border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-gray-700">IDs Created</h2>
              <div className="p-2 bg-orange-100 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
              </div>
            </div>
            <p className="mt-4 text-3xl font-bold text-orange-600">{stats.idsCreated}</p>
            <p className="mt-1 text-sm text-gray-500">User IDs created</p>
          </div>
        </div>
  
        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="/admin/manage-classes" className="flex items-center p-4 bg-white rounded-xl shadow-sm hover:shadow transition-all duration-300 border-l-4 border-blue-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span className="font-medium">Manage Classes</span>
            </a>
            
            <a href="/admin/manage-subjects" className="flex items-center p-4 bg-white rounded-xl shadow-sm hover:shadow transition-all duration-300 border-l-4 border-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span className="font-medium">Manage Subjects</span>
            </a>
            
            <a href="/admin/manage-marks" className="flex items-center p-4 bg-white rounded-xl shadow-sm hover:shadow transition-all duration-300 border-l-4 border-purple-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              <span className="font-medium">Manage Marks</span>
            </a>
            
            <a href="/admin/create-ids" className="flex items-center p-4 bg-white rounded-xl shadow-sm hover:shadow transition-all duration-300 border-l-4 border-orange-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
              </svg>
              <span className="font-medium">Create IDs</span>
            </a>
          </div>
        </div>
                      
        {/* Recent Activity Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">Recent Activity</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <ul className="divide-y divide-gray-100">
              {recentActivity.map((activity) => (
                <li key={activity.id} className="p-4 hover:bg-gray-50 transition-colors duration-200">
                  <div className="flex justify-between">
                    <p className="font-medium text-gray-800">{activity.description}</p>
                    <p className="text-gray-500 text-sm">{activity.time}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="p-4 text-right border-t">
              <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium">View All Activity</a>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
