// src/app/admin/layout.js
import Sidebar from '@/components/Sidebar';

export default function AdminLayout({ children }) {
  const role = 'admin';
  return (
    <div className="flex min-h-screen">
      <Sidebar role={role} />
      <main className="flex-1 p-8 bg-gray-50">
        {children}
      </main>
    </div>
  );
}

