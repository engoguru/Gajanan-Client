import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/Auth';
import { IoChevronDown } from 'react-icons/io5';
import { Base_url } from '../../utils/Baseurl';
import axios from 'axios';
import { toast } from 'react-toastify';

const ProfileDropdown = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      // ✅ Call backend logout API (with cookies)
      await axios.post(`${Base_url}/api/auth/log-out`, {}, { withCredentials: true });

      // ✅ Clear local/session storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('user');

      // ✅ Trigger global auth cleanup
      logout();

      toast.success('You have been signed out successfully 👋', {
        position: 'top-center',
      });

      // ✅ Redirect to login page
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout failed:', error);
      toast.error('Something went wrong while logging out.');
    }
  };

  const menuItems = ['My Profile', 'Privacy Center', 'Sign Out'];

  const handleSelect = (item) => {
    setOpen(false);
    switch (item) {
      case 'My Profile':
        if (user?.registerAs === 'jobseeker') {
          navigate('/jobseeker/dashboard/myprofile');
        } else if (user?.registerAs === 'college') {
          navigate('/colleges/dashboard/myprofile');
        } else if (user?.registerAs === 'agency') {
          navigate('/trainees/dashboard/myprofile');
        } else {
          navigate('/employer/dashboard/myprofile');
        }
        break;

      case 'Privacy Center':
        navigate('/privacy-center');
        break;

      case 'Sign Out':
        handleLogout();
        break;

      default:
        break;
    }
  };

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center space-x-2 focus:outline-none"
      >
        <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center font-semibold text-gray-700">
          {user?.fullName?.[0]?.toUpperCase() || 'U'}
        </div>
        <span className="text-white">{user?.fullName || 'User'}</span>
        <IoChevronDown className="h-4 w-4 text-white" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg py-1 z-20">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => handleSelect(item)}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
