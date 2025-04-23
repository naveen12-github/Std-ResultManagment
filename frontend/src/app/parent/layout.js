// src/app/parent/layout.js
import Sidebar from '@/components/Sidebar';

export default function ParentLayout({ children }) {
  const role = 'parent';
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      <Sidebar role={role} />
      <main className="flex-1 p-4 md:p-8 pt-16 md:pt-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
