'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const ParentPage = () => {
  const router = useRouter();

  useEffect(() => {
    router.push('/parent/child-result');
  }, [router]);

  return null;
};

export default ParentPage; 