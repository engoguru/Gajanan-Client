import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { IoClose } from 'react-icons/io5';
import logo from '/logo.png';
import signupImg from '/signupImg.gif';
import { Base_url } from '../../utils/Baseurl';
import { useNavigate } from 'react-router-dom';

const roles = [
  { value: 'Employer', label: 'Employer' },
  { value: 'Job Seeker', label: 'Job Seeker' },
  { value: 'College', label: 'College' },
  { value: 'Skill Development Agency', label: 'Skill Development Agency' },
];
const roleMapping = {
  Employer: 'employer',
  'Job Seeker': 'jobseeker',
  College: 'college',
  'Skill Development Agency': 'agency',
};

const SignupModal = ({ onClose, openSignIn, setIsSigninOpen }) => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    registerAs: 'none',
    termsAccepted: false,
  });
  const [formErrors, setFormErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setFormErrors(prev => ({ ...prev, [name]: '' }));
    setApiError('');
  };

  const validatePassword = pw => /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(pw);

  const validate = () => {
    const errs = {};
    const { name, email, phone, password, confirmPassword, registerAs, termsAccepted } = formData;

    if (!name.trim()) errs.name = 'Name is required';
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = 'Invalid email format';

    if (!phone.trim()) errs.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(phone)) errs.phone = 'Phone must be 10 digits';

    if (!password) errs.password = 'Password is required';
    else if (!validatePassword(password))
      errs.password = 'Password must be 8+ chars, include uppercase, lowercase, number & special char';

    if (!confirmPassword) errs.confirmPassword = 'Confirm password is required';
    else if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match';

    if (registerAs === 'none') errs.registerAs = 'Please select a role';
    if (!termsAccepted) errs.termsAccepted = 'You must accept the Terms & Conditions';

    return errs;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length) {
      setFormErrors(errors);
      return;
    }

    setLoading(true);
    setApiError('');
    try {
      const payload = {
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        registerAs: roleMapping[formData.registerAs],
        acceptTerms: formData.termsAccepted,
      };

      const res = await fetch(`${Base_url}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      setShowOtpScreen(true);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async e => {
    e.preventDefault();
    if (!otp.trim()) {
      setApiError('Please enter the OTP');
      return;
    }

    setOtpLoading(true);
    setApiError('');
    try {
      const res = await fetch(`${Base_url}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, otp }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'OTP verification failed');
      openSignIn()
    } catch (err) {
      setApiError(err.message);
    } finally {
      setOtpLoading(false);
    }
  };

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
          className="modal-scroll-container bg-white rounded-2xl w-full max-w-5xl mx-4 md:mx-auto overflow-hidden shadow-xl flex flex-col md:flex-row max-h-[95vh] overflow-y-auto"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Left Side */}
          <div className="relative flex w-full md:w-1/2 bg-[#F7F9FA] flex-col justify-center items-center px-6 py-10 text-center">
            <h2 className="absolute top-8 text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6">
              Welcome to Gajanan SkillTech Limited!
            </h2>
            <img
              src={signupImg}
              alt="Signup illustration"
              className="w-[100%] sm:max-w-[300px] h-[400px] md:max-w-[350px] object-contain"
            />
          </div>

          {/* Right Side */}
          <div className="w-full md:w-1/2 bg-white p-6 sm:p-8 md:p-10 relative">
            <button
              onClick={onClose}
              className="absolute p-2 w-8 h-8 bg-[#F7F9FA] rounded top-3 right-3 text-gray-400 hover:bg-red-500 hover:text-white text-xl"
            >
              <IoClose />
            </button>

            <img src={logo} alt="Logo" className="h-16 mx-auto mb-5" />

            {!showOtpScreen ? (
              <>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm"
                  />
                  {formErrors.name && <p className="text-xs text-red-500">{formErrors.name}</p>}

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Id *"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm"
                  />
                  {formErrors.email && <p className="text-xs text-red-500">{formErrors.email}</p>}
                  <p className="text-[13px] text-gray-600 -mt-2">An OTP will be sent to your email for verification</p>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm"
                  />
                  {formErrors.phone && <p className="text-xs text-red-500">{formErrors.phone}</p>}

                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      placeholder="Password *"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-md px-4 py-2 pr-10 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-[50%] translate-y-[-50%] text-gray-500"
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                    {formErrors.password && <p className="text-xs text-red-500">{formErrors.password}</p>}
                  </div>

                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      placeholder="Confirm Password *"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-md px-4 py-2 pr-10 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-[50%] translate-y-[-50%] text-gray-500"
                    >
                      {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                    {formErrors.confirmPassword && <p className="text-xs text-red-500">{formErrors.confirmPassword}</p>}
                  </div>


                  <select
                    name="registerAs"
                    value={formData.registerAs}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-500"

                  >
                    <option value="none" disabled hidden>
                      Register As *
                    </option>
                    {roles.map((role, index) => (
                      <option key={role.value || index} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                  {formErrors.registerAs && <p className="text-xs text-red-500">{formErrors.registerAs}</p>}

                  <div className="flex items-start space-x-2 text-sm">
                    <input
                      type="checkbox"
                      name="termsAccepted"
                      checked={formData.termsAccepted}
                      onChange={handleChange}
                      className="mt-1"
                    />
                    <label htmlFor="termsAccepted" className="text-gray-700">
                      I agree to the{' '}
                      <a href="#" className="text-blue-600 underline">Terms & Conditions</a> and{' '}
                      <a href="#" className="text-blue-600 underline">Privacy Policy</a>
                    </label>
                  </div>
                  {formErrors.termsAccepted && <p className="text-xs text-red-500">{formErrors.termsAccepted}</p>}

                  <button
                    type="submit"
                    className="w-full bg-[#002244] text-white py-2 rounded-md hover:bg-[#001B36] transition font-medium"
                  >
                    Continue
                  </button>
                </form>

                <p className="text-sm text-center mt-2">
                  Already have an account?{' '}
                  <span
                    className="text-blue-600 font-semibold cursor-pointer hover:underline"
                    onClick={() => {
                      onClose();
                      openSignIn();
                    }}
                  >
                    Sign In
                  </span>
                </p>
              </>
            ) : (
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <h2 className="text-[20px] font-semibold text-center mb-8">
                  Enter OTP sent to{' '}
                  <span className="text-[#002244] text-[20px]">"{formData.email}"</span>
                </h2>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-[#002244] text-white py-2 rounded-md hover:bg-[#001B36] transition font-medium"
                >
                  Verify OTP
                </button>
              </form>
            )}

            <p className="text-xs text-gray-500 mt-4 text-center leading-snug">
              By continuing, I give Gajanan SkillTech Limited my consent to process my data and send me alerts, as detailed in
              Gajanan SkillTech Limited’s <a href="#" className="text-blue-500 underline">Terms of Service</a> and
              <a href="#" className="text-blue-500 underline ml-1">Privacy Policy</a>.
            </p>
          </div>
        </motion.div>
      </motion.div>
      <style>
        {`
          .modal-scroll-container::-webkit-scrollbar {
            display: none;
          }
          .modal-scroll-container {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>
    </AnimatePresence>
  );
};

export default SignupModal;
