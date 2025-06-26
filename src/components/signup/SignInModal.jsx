import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoClose } from 'react-icons/io5';
import logo from '../../assets/logo.png';
import signupImg from '../../assets/signupImg.gif';
import { Eye, EyeOff } from 'lucide-react';
import { Base_url } from '../../utils/Baseurl';

const SignInModal = ({ onClose, openSignUp }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: '' }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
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
      const res = await fetch(`${Base_url}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      // Optionally store token: localStorage.setItem('token', data.token);
      console.log('Login successful:', data);
      onClose();
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex justify-center items-center bg-black/30 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-2xl w-full max-w-4xl mx-4 md:mx-auto overflow-hidden shadow-xl flex flex-col md:flex-row max-h-[95vh] overflow-y-auto"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Left Side */}
          <div className="relative flex w-full md:w-1/2 bg-[#F7F9FA] flex-col justify-center items-center px-6 py-10 text-center">
            <h2 className="absolute top-8 text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6">
              Welcome Back!
            </h2>
            <img
              src={signupImg}
              alt="Signin illustration"
              className="w-full sm:max-w-[300px] h-[400px] md:max-w-[350px] object-contain"
            />
          </div>

          {/* Right Side - Form */}
          <div className="w-full md:w-1/2 bg-white p-6 sm:p-8 md:p-10 relative">
            <button
              onClick={onClose}
              className="absolute p-2 w-8 h-8 bg-[#F7F9FA] rounded top-3 right-3 text-gray-400 hover:bg-red-500 hover:text-white text-xl"
            >
              <IoClose />
            </button>

            <img src={logo} alt="Logo" className="h-14 mx-auto mb-6" />
            <h2 className="text-xl font-semibold text-center mb-6">Sign In</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {apiError && <p className="text-red-500 text-sm">{apiError}</p>}

              <input
                type="text"
                name="email"
                placeholder="Email or Phone *"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                disabled={loading}
              />
              {formErrors.email && (
                <p className="text-xs text-red-500">{formErrors.email}</p>
              )}

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password *"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 pr-10 text-sm focus:ring-2 focus:ring-blue-500"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
              {formErrors.password && (
                <p className="text-xs text-red-500">{formErrors.password}</p>
              )}

              <button
                type="submit"
                className="w-full bg-[#002244] text-white py-2 rounded-md hover:bg-[#001B36] transition font-medium disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Signing In…' : 'Continue'}
              </button>
            </form>

            <p className="text-sm text-center mt-4">
              Don’t have an account?{' '}
              <span
                className="text-blue-600 font-semibold cursor-pointer hover:underline"
                onClick={() => {
                  onClose();
                  openSignUp();
                }}
              >
                Sign Up
              </span>
            </p>

            <p className="text-xs text-gray-500 mt-4 text-center leading-snug">
              By continuing, I give Gajanan SkillTech Limited my consent to process my data and send me alerts, as detailed in
              Gajanan SkillTech Limited’s{' '}
              <a href="#" className="text-blue-500 underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-blue-500 underline">
                Privacy Policy
              </a>.
            </p>
          </div>
        </motion.div>
      </motion.div>

      <style>
        {`
          .modal-scroll-container::-webkit-scrollbar { display: none; }
          .modal-scroll-container { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>
    </AnimatePresence>
  );
};

export default SignInModal;
