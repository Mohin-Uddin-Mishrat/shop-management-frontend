// DashboardLayout.tsx
import React from 'react';
import { Outlet } from 'react-router-dom';
// import Sidebar from './components/Sidebar';
// import Header from './components/Header';
import Sidebar from '../sidebar/Sidebar';
import TopBarMenu from '../topbar/Topbar';

const DashboardLayout: React.FC = () => {

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Sidebar */}
      <Sidebar  />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <TopBarMenu />
        
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-2">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;