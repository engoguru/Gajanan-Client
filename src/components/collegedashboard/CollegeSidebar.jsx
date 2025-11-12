import React from "react";

const NavItem = ({ label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full text-left px-4 py-2  rounded hover:bg-gray-100 ${active ? 'bg-white text-black font-medium' : 'text-gray-300'
            }`}
    >
        {label}
    </button>
);
export const CollegeSidebar = ({ selectedTab, setSelectedTab }) => (
    <nav className="w-64  p-4 space-y-2 bg-dark h-screen my-2">
        <NavItem
            label="My Profile"
            active={selectedTab === 'profile'}
            onClick={() => setSelectedTab('profile')}
        />
        <NavItem
            label="Add students"
            active={selectedTab === 'Addstudent'}
            onClick={() => setSelectedTab('Addstudent')}
        />
        <NavItem
            label="All students"
            active={selectedTab === 'allstudents'}
            onClick={() => setSelectedTab('allstudents')}
        />
    </nav>
);