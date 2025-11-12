import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoClose } from 'react-icons/io5';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/Auth';
import { Base_url } from '../../utils/Baseurl';
import logo from '/logo.png';
import signupImg from '/signupImg.gif';
import axios from 'axios';
import Cookies from 'js-cookie';

const SignInModal = ({ onClose, openSignUp }) => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [formErrors, setFormErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const openListener = () => setIsVisible(true);
    document.addEventListener('openSignInModal', openListener);
    return () => document.removeEventListener('openSignInModal', openListener);
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setFormErrors(prev => ({ ...prev, [name]: '' }));
    setApiError('');
  };
const handleSubmit = async e => {
  e.preventDefault();
  const errors = {};
  if (!formData.email.trim()) errors.email = 'Email or Phone is required';
  if (!formData.password) errors.password = 'Password is required';
  if (Object.keys(errors).length) {
    setFormErrors(errors);
    return;
  }

  setLoading(true);
  setApiError('');
  try {
    const res = await axios.post(
      `${Base_url}/api/auth/login`,
      formData,
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' },
      }
    );

    const { user, token } = res.data;
    login({ user, token });

    switch (user.registerAs) {
      case 'jobseeker':
        navigate('/jobseeker');
        break;
      case 'employer':
        navigate('/employer');
        break;
      case 'college':
        navigate('/colleges');
        break;
      case 'agency':
        navigate('/trainees');
        break;
      default:
        navigate('/dashboard ');
    }

    onClose();
  } catch (err) {
    console.error('[SignInModal] login error:', err.response?.data || err.message);
    setApiError(err.response?.data?.message || 'Login failed');
  } finally {
    setLoading(false);
  }
};

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex justify-center items-center bg-black/30 backdrop-blur-sm"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-2xl w-full max-w-4xl mx-4 md:mx-auto overflow-hidden shadow-xl flex flex-col md:flex-row max-h-[95vh] overflow-y-auto"
          initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }} onClick={e => e.stopPropagation()}
        >
          {/* Left Side */}
          <div className="relative flex w-full md:w-1/2 bg-[#F7F9FA] flex-col justify-center items-center px-6 py-10 text-center">
            <h2 className="absolute top-8 text-lg sm:text-xl font-semibold text-gray-800" style={{fontWeight:'bold'}}>Welcome Back!</h2>
            <img src={signupImg} alt="Signin" className="w-full sm:max-w-[300px] h-[400px] object-contain" />
          </div>

          {/* Right Side - Form */}
          <div className="w-full md:w-1/2 bg-white p-6 sm:p-8 md:p-10 relative">
            <button onClick={onClose} className="absolute p-2 w-8 h-8 bg-[#F7F9FA] rounded top-3 right-3 text-gray-400 hover:bg-red-500 hover:text-white text-xl">
              <IoClose />
            </button>

            <img src={logo} alt="Logo" className="h-14 mx-auto mb-6" />
            <h2 className="text-xl font-semibold text-center mb-6">Sign In</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {apiError && <p className="text-red-500 text-sm">{apiError}</p>}

              <input
                type="text" name="email" placeholder="Email or Phone *"
                value={formData.email} onChange={handleChange} disabled={loading}
                className="w-full border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />
              {formErrors.email && <p className="text-xs text-red-500">{formErrors.email}</p>}

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'} name="password" placeholder="Password *"
                  value={formData.password} onChange={handleChange} disabled={loading}
                  className="w-full border-gray-300 rounded-md px-4 py-2 pr-10 focus:ring-2 focus:ring-blue-500"
                />
                <button type="button" onClick={() => setShowPassword(v => !v)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
              {formErrors.password && <p className="text-xs text-red-500">{formErrors.password}</p>}

              <button
                type="submit" disabled={loading}
                className="w-full bg-[#002244] text-white py-2 rounded-md hover:bg-[#001B36] transition disabled:opacity-50"
              >
                {loading ? 'Signing In…' : 'Continue'}
              </button>
            </form>

            <p className="text-sm text-center mt-4">
              Don’t have an account?{' '}
              <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => { onClose(); openSignUp(); }}>
                Sign Up
              </span>
            </p>

            <p className="text-xs text-gray-500 mt-4 text-center">
              By continuing, I give my consent to process my data as detailed in our{' '}
              <a href="#" className="underline text-blue-500">Terms of Service</a> and{' '}
              <a href="#" className="underline text-blue-500">Privacy Policy</a>.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SignInModal;
