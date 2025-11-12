import React from "react";

const NavItem = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-4 py-2 rounded hover:bg-gray-300  ${
      active ? 'bg-blue-100 font-medium text-dark' : 'text-white'
    }`}
  >
    {label}
  </button>
);
export const Sidebar = ({ selectedTab, setSelectedTab }) => (
  <nav className="w-60 min-h-screen p-4 my-2 space-y-2 bg-gray-900 text-white flex flex-col">
    <NavItem
      label="My Profile"
      active={selectedTab === 'profile'}
      onClick={() => setSelectedTab('profile')}
    />
    <NavItem
      label="Jobs"
      active={selectedTab === 'jobs'}
      onClick={() => setSelectedTab('jobs')}
    />
    <NavItem
      label="Applied"
      active={selectedTab === 'Applied'}
      onClick={() => setSelectedTab('Applied')}
    />
    <NavItem
      label="Response"
      active={selectedTab === 'status'}
      onClick={() => setSelectedTab('status')}
    />

    {/* Optional footer area */}
    <div className="mt-auto text-xs text-gray-400 text-center">
      © 2025 Job Portal
    </div>
  </nav>
);
