import React, { useState } from "react";

const NavItem = ({ label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full text-left px-4 py-2 rounded hover:bg-gray-100 ${
            active ? 'bg-blue-100 font-medium' : 'text-gray-700'
        }`}
    >
        {label}
    </button>
);

export const EmployerSidebar = ({ selectedTab, setSelectedTab }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Toggle Button for Mobile */}
            <div className="md:hidden p-4">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-gray-800 border p-2 rounded"
                >
                    ☰ Menu
                </button>
            </div>

            {/* Sidebar */}
            <nav
                className={`bg-gray-50 p-4 space-y-2 h-screen fixed top-0 left-0 z-50 transform transition-transform duration-300
                    w-64 md:static md:translate-x-0 ${
                        isOpen ? 'translate-x-0' : '-translate-x-full'
                    } md:block`}
            >
                <NavItem
                    label="My Profile"
                    active={selectedTab === 'profile'}
                    onClick={() => {
                        setSelectedTab('profile');
                        setIsOpen(false);
                    }}
                />
                <NavItem
                    label="Post Jobs"
                    active={selectedTab === 'postjobs'}
                    onClick={() => {
                        setSelectedTab('postjobs');
                        setIsOpen(false);
                    }}
                />
                <NavItem
                    label="View Jobs"
                    active={selectedTab === 'viewjobs'}
                    onClick={() => {
                        setSelectedTab('viewjobs');
                        setIsOpen(false);
                    }}
                />
            </nav>

            {/* Overlay when menu is open on mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
};
