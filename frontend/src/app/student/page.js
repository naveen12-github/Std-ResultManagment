'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const StudentPage = () => {
  const router = useRouter();

  useEffect(() => {
    router.push('/student/view-result');
  }, [router]);

  return null;
};

export default StudentPage; 