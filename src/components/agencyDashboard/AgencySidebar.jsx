import React from "react";

const NavItem = ({ label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full text-left px-4 py-2 rounded hover:bg-gray-100 ${active ? 'bg-blue-100 font-medium' : 'text-gray-700'
            }`}
    >
        {label}
    </button>
);
export const AgencySidebar = ({ selectedTab, setSelectedTab }) => (
    <nav className="w-64 bg-gray-50 p-4 space-y-2">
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