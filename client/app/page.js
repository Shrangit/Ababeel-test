'use client';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Home() {
  const router = useRouter();
  const [isCheckingToken, setIsCheckingToken] = useState(true);

  useEffect(() => {
    const token = Cookies.get('token');

    if (token) {
      router.replace('/admin/queries');
    } else {
      router.replace('/login');
    }
    setIsCheckingToken(false);
  }, [router]);

  return (
    <>
      {/* Loading Overlay */}
      {isCheckingToken && (
        <div className="fixed inset-0 bg-white flex items-center justify-center z-[9999] !overflow-hidden">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-base font-medium text-[#141D3A]">Loading...</span>
          </div>
        </div>
      )}
    </>
  );
}
