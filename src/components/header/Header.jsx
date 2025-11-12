import React, { useState } from "react";
import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import SignupModal from "../signup/SignupModal";
import SignInModal from "../signup/SignInModal";
import { useSelector } from "react-redux";

function Header() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isSigninOpen, setIsSigninOpen] = useState(false);
  const { user } = useSelector((state) => state?.userLogged);

  const normalizedRole = user?.registerAs?.trim().toLowerCase();
  const allowedRoles = ["jobseeker", "agency", "college", "employer"];

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Govt. Projects", path: "/govjobs" },
    { name: "Paid Courses", path: "/paidcourse" },
    { name: "Blogs", path: "/blogs" },
    { name: "Work With Us", path: "/contactus" },
  ];

  const getDashboardPath = () => {
    switch (normalizedRole) {
      case "jobseeker":
        return "/jobseeker/dashboard/myprofile";
      case "college":
        return "/colleges/dashboard/myprofile";
      case "agency":
        return "/trainees/dashboard/myprofile";
      case "employer":
        return "/employer/dashboard/myprofile";
      default:
        return "/"; // fallback for unknown roles
    }
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const isAllowedUser = user && allowedRoles.includes(normalizedRole);

  return (
    <header className="w-full overflow-x-hidden">
      {/* Top Bar */}
      <div className="bg-teal-400">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center px-4 py-2 text-sm">
          <div className="flex flex-wrap gap-4 text-gray-800">
            {[
              { name: "Job Seekers", path: "/jobseeker", role: "jobseeker" },
              { name: "Trainees", path: "/trainees", role: "agency" },
              { name: "L.M.S", path: "/colleges", role: "college" },
              { name: "Employers", path: "/employer", role: "employer" },
            ].map((link) => (
              <span
                key={link.name}
                className={`${
                  normalizedRole === link.role
                    ? "hover:text-teal-700 cursor-pointer font-medium"
                    : "text-gray-500 opacity-60 cursor-not-allowed"
                }`}
                onClick={() =>
                  normalizedRole === link.role && navigate(link.path)
                }
              >
                {link.name}
              </span>
            ))}
          </div>

          <div className="hidden sm:block text-gray-800">
            <NavLink to="#" className="font-medium hover:underline">
              View Job Listing
            </NavLink>{" "}
            |{" "}
            <NavLink to="#" className="font-medium hover:underline">
              Post Jobs
            </NavLink>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-200">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3"
        >
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-24 sm:w-32 cursor-pointer"
              onClick={() => navigate("/")}
            />
          </div>

          {/* Center Navigation */}
          <nav className="hidden md:flex gap-5 ">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative font-medium transition-colors lg:text-[16px] text-[12px] ${
                    isActive ? "text-teal-600" : "text-gray-800 hover:text-teal-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Side Dashboard / Login */}
          <div className="hidden md:block">
            {isAllowedUser ? (
              <button
                onClick={() => navigate(getDashboardPath())}
                className="bg-teal-400 text-gray-700 font-semibold px-3 py-1 rounded-md border border-teal-500 hover:bg-white transition duration-200"
              >
                Dashboard
              </button>
            ) : (
              <button
                onClick={() => setIsSignupOpen(true)}
                className="bg-teal-400 text-gray-900 font-semibold px-5 py-2 rounded-md border border-teal-500 hover:bg-white transition duration-200"
              >
                Login / SignUp
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu}>
              {menuOpen ? (
                <X className="w-6 h-6 text-gray-800" />
              ) : (
                <Menu className="w-6 h-6 text-gray-800" />
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile Sidebar Menu */}
      {menuOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col bg-teal-500 text-white p-6 md:hidden overflow-x-hidden"
        >
          <div className="flex justify-between items-center mb-6">
            <img src="/logo.png" alt="Logo" className="w-28" />
            <button onClick={toggleMenu}>
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={toggleMenu}
                className="text-lg font-medium hover:text-orange-300"
              >
                {link.name}
              </NavLink>
            ))}

            <button
              onClick={() => {
                toggleMenu();
                if (isAllowedUser) {
                  navigate(getDashboardPath());
                } else {
                  setIsSignupOpen(true);
                }
              }}
              className="mt-8 bg-white text-teal-700 font-semibold px-5 py-2 rounded-md hover:bg-orange-400 hover:text-white transition duration-200"
            >
              {isAllowedUser ? "Dashboard" : "Login / SignUp"}
            </button>
          </nav>
        </motion.div>
      )}

      {/* Modals */}
      {isSignupOpen && (
        <SignupModal
          onClose={() => setIsSignupOpen(false)}
          openSignIn={() => {
            setIsSignupOpen(false);
            setIsSigninOpen(true);
          }}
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
    </header>
  );
}

export default Header;
