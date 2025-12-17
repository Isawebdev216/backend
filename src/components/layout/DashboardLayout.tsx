import { ReactNode, useEffect, useState } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { Breadcrumbs } from './Breadcrumbs';
import { MobileBottomNav } from './MobileBottomNav';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-dark bg-pattern">
      <Sidebar isMobile={isMobile} />
      
      <div className={`${isMobile ? '' : 'lg:ml-64'} min-h-screen`}>
        <Navbar />
        
        <main className="p-6 pb-24 lg:pb-6">
          <Breadcrumbs />
          {children}
        </main>
      </div>

      {isMobile && <MobileBottomNav />}
    </div>
  );
};
