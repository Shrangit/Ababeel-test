import axiosClient from '@/lib/utils/axiosClient';
import React, { useState } from 'react';
import { toast } from 'sonner';
import Spinner from '../common/Spinner';

const RestModal = ({ open, setIsOpen }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // simple regex for email validation
  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (!value) {
      setError('');
    } else if (!validateEmail(value)) {
      setError('Invalid email');
    } else {
      setError('');
    }
  };

  const handleVerifyEmail = async () => {
    if (!validateEmail(email)) return;

    setLoading(true);
    try {
      const res = await axiosClient.post('/auth/forgot-password', { email });
      if (res.data?.success) {
        toast.success('Email Sent Successfully');
        setIsOpen(false);
      }
    } catch (error) {
      toast.error('Email not registered!');
    } finally {
      setLoading(false);
    }
  };

  const isDisabled = loading || !validateEmail(email);

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[0.1px] p-3 md:p-0">
          <div className="bg-white w-full max-w-md p-6 rounded-[4px] shadow-xl">
            <h2 className="text-xl font-bold mb-2">Forgot Password</h2>
            <p className="text-sm text-gray-600 mb-4">
              Enter your email address. We’ll send you a link to reset your password.
            </p>

            <input
              type="email"
              className={`w-full border rounded-[4px] p-2 mb-1  ${
                error ? '' : 'border-gray-300 focus:ring-gray-400'
              }`}
              placeholder="Enter your email"
              value={email}
              onChange={handleEmailChange}
              disabled={loading}
            />

            {error && <p className="text-xs text-red-500 mb-3">{error}</p>}

            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-[4px] hover:bg-gray-300 cursor-pointer"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={handleVerifyEmail}
                className={`px-4 py-2 rounded-[4px] cursor-pointer flex items-center gap-2 ${
                  isDisabled
                    ? 'bg-[#9f97f0] text-white cursor-not-allowed'
                    : 'bg-primary text-white'
                }`}
                disabled={isDisabled}
              >
                {loading ? (
                  <>
                    <Spinner />
                    Sending...
                  </>
                ) : (
                  'Send Mail'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RestModal;
