import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { MobileDrawer } from '../components/layout/MobileDrawer';
import { Sidebar } from '../components/layout/Sidebar';
import { TopNav } from '../components/layout/TopNav';

export const AppLayout = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <MobileDrawer visible={drawerVisible} onHide={() => setDrawerVisible(false)} />
      <div className="lg:pl-72">
        <TopNav onMenuClick={() => setDrawerVisible(true)} />
        <main className="mx-auto w-full max-w-7xl px-4 py-5 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
