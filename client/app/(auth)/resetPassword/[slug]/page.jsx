'use client';
import React, { useMemo, useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';

import LockIconResetPassword from '../../../../public/logos/Icon.svg';
import InputLockIcon from '../../../../public/logos/lock-outline.svg';
import EyeIconHidePass from '../../../../public/logos/Symbol.svg';
import EyeIconOpenPass from '../../../../public/logos/Group.svg';

import {
  setNewPassword,
  setConfirmPassword,
  resetPassword,
} from '@/redux/store/features/auth/resetPasswordSlice';
import { toast } from 'sonner';

const Page = () => {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const router = useRouter();

  const token = useMemo(() => {
    const parts = pathname.split('/');
    return parts[parts.length - 1];
  }, [pathname]);

  const { newPassword, confirmPassword, loading, success, error } = useSelector(
    (state) => state.resetPassword
  );

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isPasswordValid = useMemo(() => {
    return (
      newPassword.length >= 8 &&
      /[A-Z]/.test(newPassword) &&
      /\d/.test(newPassword)
    );
  }, [newPassword]);

  const isButtonDisabled = useMemo(() => {
    return (
      !newPassword ||
      !confirmPassword ||
      newPassword !== confirmPassword ||
      !isPasswordValid
    );
  }, [newPassword, confirmPassword, isPasswordValid]);

  const handleReset = () => {
    if (isButtonDisabled) return;

    dispatch(resetPassword({ token, newPassword }));
  };

  useEffect(() => {
    if (success) {
      toast.success(success);
      router.push('/login');
    }
    if (error) {
      toast.error('Send email again');
      toast.error(error);
    }
  }, [success, error]);

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center">
      <div className="w-[90%] flex flex-col items-center">
        <div className="flex flex-col w-full mb-[32px] md:w-[690px]">
          <Image
            src={LockIconResetPassword}
            alt="Lock-Icon"
            className="w-[60px] h-[60px] mb-[18px]"
          />
          <div className="font-semibold text-[32px] -tracking-[1%] mb-[6px]">
            Set New Password
          </div>
          <p className="text-[14px] text-[#737373] font-[400]">
            Enter your new password to complete the reset process
          </p>
        </div>

        <div className="flex flex-col w-full md:w-[690px]">
          {/* New Password */}
          <div className="relative flex flex-col mb-[16px]">
            <label className="text-[#444546] text-[12px] mb-[6px]">New Password</label>
            <input
              type={showNewPassword ? 'text' : 'password'}
              placeholder="New password"
              value={newPassword}
              onChange={(e) => dispatch(setNewPassword(e.target.value))}
              className="h-[48px] border border-[#CED4DA] rounded-[1px] pl-[42px] pr-[42px] text-[16px] font-medium"
            />
            {!isPasswordValid && newPassword && (
              <small className="text-red-500">
                Password must be at least 8 characters long, include 1 uppercase and 1 number
              </small>
            )}
            <Image
              src={InputLockIcon}
              alt="lock icon"
              className="absolute top-[38px] left-[16px]"
            />
            <div
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute top-[38px] right-[16px] w-[16px] h-[16px] cursor-pointer"
            >
              {newPassword && (
                <Image
                  src={showNewPassword ? EyeIconOpenPass : EyeIconHidePass}
                  alt="toggle password"
                  width={16}
                  height={16}
                  className="absolute top-1"
                />
              )}
            </div>
          </div>

          {/* Confirm Password */}
          <div className="relative flex flex-col mb-[32px]">
            <label className="text-[#444546] text-[12px] mb-[6px]">Confirm New Password</label>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => dispatch(setConfirmPassword(e.target.value))}
              className="h-[48px] border border-[#CED4DA] rounded-[1px] pl-[42px] pr-[42px] text-[16px] font-medium"
            />
            {confirmPassword && newPassword !== confirmPassword && (
              <small className="text-red-500">Passwords do not match</small>
            )}
            <Image
              src={InputLockIcon}
              alt="lock icon"
              className="absolute top-[38px] left-[16px]"
            />
            <div
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute top-[38px] right-[16px] w-[16px] h-[16px] cursor-pointer"
            >
              {confirmPassword && (
                <Image
                  src={showConfirmPassword ? EyeIconOpenPass : EyeIconHidePass}
                  alt="toggle password"
                  width={16}
                  height={16}
                  className="absolute top-1"
                />
              )}
            </div>
          </div>

          <button
            onClick={handleReset}
            disabled={isButtonDisabled || loading}
            className={`w-full h-[48px] rounded-[4px] font-medium ${
              isButtonDisabled || loading
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-[#7065F0] text-white cursor-pointer'
            }`}
          >
            {loading ? 'Resetting...' : 'Save New Password'}
          </button>

          <div className="mt-[32px] text-center text-[14px] text-[#737373] leading-[18.9px]">
            Remember old password?{' '}
            <span
              className="cursor-pointer text-[14px] text-[#7065F0] leading-[100%]"
              onClick={() => router.push('/login')}
            >
              Login
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
