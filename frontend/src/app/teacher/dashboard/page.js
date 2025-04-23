'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TeacherDashboardRedirect() {
  const router = useRouter();
  
  useEffect(() => {
    router.push('/teacher');
  }, [router]);
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-semibold mb-2">Redirecting...</h2>
        <p className="text-gray-600">Please wait while we redirect you to the teacher dashboard.</p>
      </div>
    </div>
  );
} 