

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import OTPVerification from '@/components/auth/OTPVerification';

interface RegisterResponse {
  access_token: string;
  user: {
    role: string;
    username: string;
    phoneNumber: string;
  };
  message?: string;
}

const Signup = () => {
  const navigate = useNavigate();
  const { setToken, setRole, setUsername } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showOTPVerification, setShowOTPVerification] = useState(false);
  const [form, setForm] = useState({
    username: '',
    role: '',
    phoneNumber: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";
      const response = await axios.post(
        `${apiUrl}/api/auth/send-otp`,
        { phoneNumber: form.phoneNumber, purpose: 'signup' }
      );

      if (response.status === 200) {
        setShowOTPVerification(true);
      }
    } catch (error: any) {
      console.error('Send OTP error:', error.response?.data || error.message);
      setError(error.response?.data?.error || 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerificationSuccess = (data: RegisterResponse) => {
    const { access_token, user } = data;
    setToken(access_token);
    setRole(user.role);
    setUsername(user.username);

    if (user.role === 'customer') {
      navigate('/customer-dashboard');
    } else {
      navigate('/vendor/registration');
    }
  };

  const handleResendOTP = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";
      await axios.post(
        `${apiUrl}/api/auth/send-otp`,
        { phoneNumber: form.phoneNumber, purpose: 'signup' }
      );
    } catch (error: any) {
      console.error('Resend OTP error:', error.response?.data || error.message);
    }
  };

  if (showOTPVerification) {
    return (
      <OTPVerification
        phoneNumber={form.phoneNumber}
        purpose="signup"
        username={form.username}
        role={form.role}
        onVerificationSuccess={handleVerificationSuccess}
        onBack={() => setShowOTPVerification(false)}
        onResendOTP={handleResendOTP}
      />
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="w-full max-w-md p-8 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🚀</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Create Account
          </h2>
          <p className="text-gray-300 text-sm">
            Join BillBox to start managing your bills smarter
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSendOTP}>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50 transition-all"
              placeholder="Enter your username"
            />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-300 mb-2">
              Role
            </label>
            <select
              id="role"
              name="role"
              value={form.role}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50 transition-all"
            >
              <option value="" disabled className="bg-gray-800">-- Select Role --</option>
              <option value="vendor" className="bg-gray-800">Vendor</option>
              <option value="customer" className="bg-gray-800">Customer</option>
            </select>
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-300 mb-2">
              Mobile Number
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50 transition-all"
              placeholder="+91 98765 43210"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !form.username.trim() || !form.role || !form.phoneNumber.trim()}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending OTP...
              </>
            ) : (
              "Send OTP"
            )}
          </button>

          {error && (
            <p className="text-red-400 text-center text-sm">{error}</p>
          )}
        </form>

        <p className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
