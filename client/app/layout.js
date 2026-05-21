'use client';
import './globals.css';
import { useEffect, useRef, useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from '../redux/store/store';
import { Toaster } from 'sonner';
import SideBar from '@/components/common/SideBar';
import Header from '@/components/common/Header';
import { usePathname } from 'next/navigation';
import React, { Suspense } from 'react';
import { LoadScript } from '@react-google-maps/api';
import { DM_Sans } from 'next/font/google';
import Spinner from '@/components/common/Spinner';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
});

function StoreProvider({ children }) {
  const storeRef = useRef();
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }
  return <Provider store={storeRef.current}>{children}</Provider>;
}

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/$/, '');
  const isPublicRoute = normalizedPath === '/login' || normalizedPath.startsWith('/resetPassword');
  const [isSideOpen, setIsSideOpen] = useState(true);

  const toggleSideBar = () => {
    setIsSideOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleResize = () => {
      const zoomLevel = calculateZoomLevel();

      if (zoomLevel >= 110) {
        setIsSideOpen(false);
      } else {
        if (window.innerWidth < 768) {
          setIsSideOpen(false);
        } else if (window.innerWidth <= 1300 && window.innerWidth >= 768) {
          setIsSideOpen(false);
        } else if (window.innerWidth > 1024) {
          setIsSideOpen(true);
        }
      }
    };

    const calculateZoomLevel = () => {
      const actualDPI = window.screen.deviceXDPI || window.devicePixelRatio * 96;
      const defaultDPI = 96;
      const zoomLevel = (actualDPI / defaultDPI) * 100;

      if (isNaN(zoomLevel) || zoomLevel === 0) {
        const ratio = window.outerWidth / window.innerWidth;
        return Math.round(ratio * 100);
      }

      return Math.round(zoomLevel);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  if (isPublicRoute) {
    return (
      <html lang="en">
        <head>
          <title>Ababeel Builders</title>
        </head>
        <body className={dmSans.variable}>
          <StoreProvider>
            <LoadScript
              googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}
              libraries={['places']}
            >
              <Toaster
                position="top-center"
                richColors
                toastOptions={{
                  style: { fontSize: '14px' },
                  className: 'purple-toast',
                }}
              />
              <style jsx global>{`
                .purple-toast {
                  background-color: #f3e8ff !important;
                  color: #7065f0 !important;
                  border: 1px solid #7065f0 !important;
                }
              `}</style>
              {children}
            </LoadScript>
          </StoreProvider>
        </body>
      </html>
    );
  }

  return (
    <html lang="en">
      <head>
        <title>Ababeel Builders</title> 
      </head>
      <body className="bg-[#F9FBFF] !overflow-x-hidden">
        <StoreProvider>
          <LoadScript
            googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY}
            libraries={['places']}
          >
            <Toaster
              position="top-center"
              richColors
              toastOptions={{
                style: { fontSize: '14px' },
                className: 'purple-toast',
              }}
            />
            <style jsx global>{`
              .purple-toast {
                background-color: #f3e8ff !important;
                color: #7065f0 !important;
                border: 1px solid #7065f0 !important;
              }
            `}</style>
            <div className="flex min-h-screen">
              <SideBar isOpen={isSideOpen} setIsSideOpen={setIsSideOpen} />

              <div className="w-full">
                <div className="w-full h-full overflow-y-auto">
                  <Header sideBarToggle={toggleSideBar} />
                  <Suspense fallback={<Spinner/>}>{children}</Suspense>
                </div>
              </div>
            </div>
          </LoadScript>
        </StoreProvider>
      </body>
    </html>
  );
}
