import Sidebar from '@/components/Sidebar';

export default function StudentLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar role="student" />
      <main className="flex-1 p-6 bg-gray-50">{children}</main>
    </div>
  );
}
