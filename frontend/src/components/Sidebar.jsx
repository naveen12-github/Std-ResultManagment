// 'use client';

// // src/components/Sidebar.js
// import Link from 'next/link';
// import { useState } from 'react';
// import { Menu, X, ChevronRight, Home } from 'lucide-react';

// const menuItems = {
//   admin: [
//     { name: 'Dashboard', path: '/admin' },
//     { name: 'Manage Classes', path: '/admin/manage-classes' },
//     { name: 'Manage Subjects', path: '/admin/manage-subjects' },
//     { name: 'Manage Marks', path: '/admin/manage-marks' },
//     { name: 'Create IDs', path: '/admin/create-ids' },
//   ],
//   teacher: [
//     { name: 'Dashboard', path: '/teacher' },
//     { name: 'View Results', path: '/teacher/view-result' },
//     { name: 'Upload Marks', path: '/teacher/manage-marks/upload-marks' },
    
//   ],
//   student: [
//     { name: 'View & Download Result', path: '/student/view-result' },
//   ],
//   parent: [
//     { name: 'View Child Result', path: '/parent/child-result' },
//   ],
// };

// export default function Sidebar({ role }) {
//   const [isOpen, setIsOpen] = useState(true);
//   const items = menuItems[role] || [];
  
//   return (
//     <>
//       {/* Mobile menu button */}
//       <button 
//         className="fixed top-4 left-4 z-40 md:hidden bg-white p-2 rounded-md shadow-md"
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         {isOpen ? <X size={24} /> : <Menu size={24} />}
//       </button>
      
//       {/* Sidebar */}
//       <aside className={`fixed inset-y-0 left-0 z-30 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out bg-white shadow-lg md:static md:w-64 h-screen`}>
//         <div className="p-6 font-bold text-xl border-b flex justify-between items-center">
//           <span>{role.charAt(0).toUpperCase() + role.slice(1)} Portal</span>
//           <button onClick={() => setIsOpen(false)} className="md:hidden">
//             <X size={20} />
//           </button>
//         </div>
        
//         <nav className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-120px)]">
//           {items.map((item) => (
//             <Link
//               key={item.path}
//               href={item.path}
//               className="flex items-center py-2 px-4 rounded hover:bg-blue-100 text-gray-700 transition-colors"
//             >
//               <ChevronRight size={16} className="mr-2" />
//               <span>{item.name}</span>
//             </Link>
//           ))}
          
//           {/* Return to Homepage - added for all user types */}
//           <div className="pt-4 mt-4 border-t border-gray-200">
//             <Link
//               href="/"
//               className="flex items-center py-2 px-4 rounded hover:bg-blue-100 text-gray-700 transition-colors"
//             >
//               <Home size={16} className="mr-2" />
//               <span>Return to Homepage</span>
//             </Link>
//           </div>
//         </nav>
//       </aside>
      
//       {/* Overlay for mobile */}
//       {isOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
//           onClick={() => setIsOpen(false)}
//         />
//       )}
//     </>
//   );
// }

'use client';

// src/components/Sidebar.js
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronRight, Home } from 'lucide-react';

const menuItems = {
  admin: [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Manage Classes', path: '/admin/manage-classes' },
    { name: 'Manage Subjects', path: '/admin/manage-subjects' },
    { name: 'Manage Marks', path: '/admin/manage-marks' },
    { name: 'Create IDs', path: '/admin/create-ids' },
  ],
  teacher: [
    { name: 'Dashboard', path: '/teacher' },
    { name: 'View Results', path: '/teacher/view-result' },
    { name: 'Upload Marks', path: '/teacher/manage-marks/upload-marks' },
  ],
  student: [
    { name: 'View & Download Result', path: '/student/view-result' },
  ],
  parent: [
    { name: 'View Child Result', path: '/parent/child-result' },
  ],
};

export default function Sidebar({ role }) {
  const [isOpen, setIsOpen] = useState(true);
  const items = menuItems[role] || [];
  
  return (
    <>
      {/* Mobile menu button */}
      <button 
        className="fixed top-4 left-4 z-40 md:hidden bg-white p-2 rounded-md shadow-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out bg-white shadow-lg md:static md:w-64 h-screen`}>
        {/* Top section with black background and white text */}
        <div className="p-6 font-bold text-xl border-b flex justify-between items-center bg-black text-white">
          <span>{role.charAt(0).toUpperCase() + role.slice(1)} Portal</span>
          <button onClick={() => setIsOpen(false)} className="md:hidden">
            <X size={20} />
          </button>
        </div>
        
        {/* Navigation items */}
        <nav className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-120px)]">
          {items.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className="flex items-center py-2 px-4 rounded hover:bg-blue-100 text-gray-700 transition-colors"
            >
              <ChevronRight size={16} className="mr-2" />
              <span>{item.name}</span>
            </Link>
          ))}
          
          {/* Return to Homepage */}
          <div className="pt-4 mt-4 border-t border-gray-200">
            <Link
              href="/"
              className="flex items-center py-2 px-4 rounded hover:bg-blue-100 text-gray-700 transition-colors"
            >
              <Home size={16} className="mr-2" />
              <span>Return to Homepage</span>
            </Link>
          </div>
        </nav>
      </aside>
      
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
