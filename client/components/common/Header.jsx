'use client';
import Image from 'next/image';
import React, { useState, useRef, useEffect } from 'react';
import MenuIcon from '../../public/logos/bitcoin-icons_menu-filled.svg';
import dropdownIcon from '../../public/logos/queryIcon/CaretDown.svg';
import settingIcon from '../../public/logos/queryIcon/settings.svg';
import signOutIcon from '../../public/logos/queryIcon/sign out.svg';
// import Avatar from './Avater';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import Spinner from './Spinner';
import { useDispatch } from 'react-redux';
import { logout } from '@/redux/store/features/auth/loginSlice';
import { jwtDecode } from 'jwt-decode';
import Avatar from 'react-avatar';

const Header = ({ sideBarToggle }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tokenforUser, setTokenforUser] = useState('');
  const [userData, setUserData] = useState(null);
  const dropdownRef = useRef(null);
  const router = useRouter();
  const dispatch = useDispatch();

  // console.log("user data -> ", userData)

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const handleSignOut = () => {
    // Cookies.remove('token');
    dispatch(logout());
    localStorage.removeItem('loginUser');
    router.replace('/login');
  };

  useEffect(() => {
    setLoading(true);
    const token = Cookies.get('token');
    const user = JSON.parse(localStorage.getItem('loginUser'));
    setTokenforUser(token);
    setUserData(user);

    if (!token) {
      router.replace('/login');
    } else {
      try {
        const decoded = jwtDecode(token); // <-- decode the token
        console.log('Decoded user data:', decoded);
        // decoded will be something like:
        // { id: 1, role: "ROOT", permissions: ["VIEW_USER_LIST", ...], iat: 1761106738, exp: 1761365938 }
      } catch (err) {
        console.error('Invalid token', err);
        router.replace('/login');
      }
      setLoading(false);
    }

    const handlePopState = () => {
      const currentToken = Cookies.get('token');
      if (!currentToken) {
        setLoading(true);
        router.replace('/login');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center fixed inset-0 bg-white z-[9999]">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="w-full bg-white h-[98px] flex justify-between items-center shadow shadow-[#E2ECF980]">
      {/* Left Section */}
      <div className="flex items-center">
        <Image
          src={MenuIcon}
          alt="menuIcon"
          className="mx-[32px] cursor-pointer"
          onClick={sideBarToggle}
        />
      </div>

      {/* Right Section */}
      <div className="relative flex items-center gap-[18px] pr-[32px]" ref={dropdownRef}>
        <div className="flex items-center gap-2 cursor-pointer" onClick={toggleDropdown}>
          <Avatar
            name={userData?.name}
            round={true}
            size="40"
             style={{ fontSize: '20px' }}
           />
          <span className="text-[#3C3C3C] text-[20px] leading-[150%] whitespace-nowrap">{userData?.name}</span>
          <Image
            src={dropdownIcon}
            alt="dropdownIcon"
            className={`${dropdownOpen ? 'rotate-180 duration-200' : 'duration-200'}`}
          />
        </div>

        {/* Dropdown Menu */}
        {dropdownOpen && (
          <div className="absolute top-[60px] right-1 bg-white shadow-lg shadow-black/10 rounded-xl w-[200px] p-3 z-50">
            <div>
              {/* <div className="flex items-center gap-2 px-4 py-3 cursor-pointer rounded-lg hover:bg-gray-100 text-[#1A1A1A]">
                <Image src={settingIcon} alt="settingIcon" />
                <span className="text-[16px] -tracking-[1%] text-[#000929]">Profile</span>
              </div> */}
              {/* <div className="w-full border border-b my-1"></div> */}
              <div
                className="flex items-center gap-2 px-4 py-3 cursor-pointer rounded-lg hover:bg-gray-100 text-[#1A1A1A]"
                onClick={handleSignOut}
              >
                <Image src={signOutIcon} alt="signOutIcon" />
                <span className="text-[16px] -tracking-[1%] text-[#000929]">Sign Out</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
