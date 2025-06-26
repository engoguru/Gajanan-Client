import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import SignupModal from '../signup/SignupModal';
import SignInModal from '../signup/SignInModal';
import logo from "/logo.png"

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isSigninOpen, setIsSigninOpen] = useState(false);

  const navLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Govt. Projects', path: '/projects' },
    { name: 'Paid Courses', path: '/courses' },
    { name: 'Oblique', path: '/oblique' },
    { name: 'SDC', path: '/sdc' },
  ];

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      {/* Top Header */}
      <div className='bg-secondary w-full'>
        <div className=" mx-auto max-w-7xl font-Gilroy   px-4 py-3 text-md font-bold flex justify-between items-center">
          <div className="flex space-x-6 text-[#00203F]">
            <NavLink
              to="/job-seekers"
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-[#0D87BB] text-[#0D87BB] transition"
                  : "hover:text-[#0D87BB] transition"
              }
            >
              Job Seekers
            </NavLink>
            <NavLink
              to="/trainees"
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-[#0D87BB] text-[#0D87BB] transition"
                  : "hover:text-[#0D87BB] transition"
              }
            >
              Trainees
            </NavLink>
            <NavLink
              to="/employers"
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-[#0D87BB] text-[#0D87BB] transition"
                  : "hover:text-[#0D87BB] transition"
              }
            >
              Employers
            </NavLink>
            <NavLink
              to="/colleges"
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-[#0D87BB] text-[#0D87BB] transition"
                  : "hover:text-[#0D87BB] transition"
              }
            >
              Colleges
            </NavLink>
          </div>

          <div className="hidden sm:block text-gray-700">
            Looking For Jobs? <NavLink to="#" className="font-semibold text-blue-800 hover:underline">View Job Listing</NavLink>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className='bg-[#00203F]'>
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className=" text-white mx-auto max-w-7xl px-4 py-3 flex gap-10 items-center"
        >
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="Logo" className="w-22 " />
          </div>

          {/* Spacer */}
          <div className="flex-1"></div>

          {/* Main Nav Links */}
          <div className="hidden md:flex space-x-9 mr-4">
            {navLinks.map(link => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `transition font-medium ${isActive
                    ? 'text-[#ED9124] border-b-2 border-[#ED9124]'
                    : 'hover:text-[#ED9124]'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="hidden md:block mr-2">
            <button onClick={() => setIsSignupOpen(true)} className="bg-white text-[#002244] px-4 py-1.5 rounded-md hover:bg-gray-200 transition font-medium text-sm">
              Login/SignUp
            </button>
          </div>
          {/* Mobile Hamburger Menu */}
          <div className="md:hidden ml-auto">
            <button onClick={toggleMenu}>
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Sidebar Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          className="fixed inset-0 bg-[#002244] text-white z-50 p-6 md:hidden flex flex-col"
        >
          <div className="flex justify-between items-center mb-4">
            <img src={logo} alt="Logo" className="h-8 w-auto" />
            <button onClick={toggleMenu}>
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col space-y-4">
            {navLinks.map(link => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={toggleMenu}
                className={({ isActive }) =>
                  `text-lg font-medium ${isActive
                    ? 'text-[#ED9124] border-b border-[#ED9124]'
                    : 'hover:text-[#ED9124]'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <button onClick={() => {
              toggleMenu();
              setIsSignupOpen(true);
            }} className="mt-6 bg-white text-[#002244] px-4 py-2 rounded-md hover:bg-gray-200 transition font-medium text-sm">
              Login/SignUp
            </button>
          </div>
        </motion.div>
      )}
      {/* Modal */}
      {isSignupOpen && (
        <SignupModal
          onClose={() => setIsSignupOpen(false)}
          openSignIn={() => {
            setIsSignupOpen(false);
            setIsSigninOpen(true);
          }}
            setIsSigninOpen={setIsSigninOpen}
        />
      )}

      {isSigninOpen && (
        <SignInModal
          onClose={() => setIsSigninOpen(false)}
          openSignUp={() => {
            setIsSigninOpen(false);
            setIsSignupOpen(true);
          }}
        />
      )}
    </>
  );
};

export default Header;