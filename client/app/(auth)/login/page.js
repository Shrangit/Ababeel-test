// 'use client';
// import React, { useState } from 'react';
// import Image from 'next/image';
// import LoginImg from '../../../public/images/RootLoginImage.jpg';
// import EmailLogo from '../../../public/logos/Form_email.svg fill.png';
// import PasswordLogo from '../../../public/logos/Form_password.svg fill.png';
// import EyeIconHidePass from '../../../public/logos/Symbol.svg';
// import EyeIconOpenPass from '../../../public/logos/Group.svg';
// import { useAppDispatch, useAppSelector } from '@/redux/hook';
// import { useRouter } from 'next/navigation';
// import { setEmail, setPassword, setRole, loginUser } from '@/redux/store/features/auth/loginSlice';
// import { toast } from 'sonner';
// import RestModal from '@/components/modal/page';
// import Spinner from '@/components/common/Spinner';
// import companyLogo from '@/public/companylogo/ababeel_logo.svg';

// const page = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [isOpen, setIsOpen] = useState(false);
//   const dispatch = useAppDispatch();
//   const router = useRouter();

//   const { email, password, role, loading, emailError, passwordError } = useAppSelector(
//     (state) => state.auth
//   );

//   const isFormValid = email && password && !emailError && !passwordError;

//   const showRole = role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();

//   const togglePasswordVisibility = () => {
//     setShowPassword((prev) => !prev);
//   };

//   const handleLogin = async () => {
    
//     const res = await dispatch(loginUser({ email, password, role }));
//     console.log('login response from login page -> ', res);

//     if (res?.payload?.success) {
//       localStorage.setItem('loginUser', JSON.stringify(res?.payload?.data?.userData));
//       dispatch(setEmail(''));
//       dispatch(setPassword(''));
//       toast.success(res.payload?.message);
//       router.replace('/admin/queries');
//     } else {
//       toast.error(res.payload?.message || 'Login failed');
//     }
//   };

//   return (
//     <div className="w-full flex relative justify-center items-center">
//       {/* Login form */}
//       <div className="w-full h-screen mx-4 md:w-full xl:w-[60%] 2xl:w-[60%]  flex flex-col items-center justify-center -mt-10">
//         {/* logo */}
//         <Image src={companyLogo} alt="companyLogo" className="w-[200px] h-[152px]" />

//         {/* login card */}
//         <div className="tab-padding tab-responsivness border border-[#B3B3B3] mt-4">
//           {/* Tab */}
//           <div
//             className="flex cursor-pointer w-full md:w-[334px] lg:w-[334px] xl:w-[334px]  h-[60px] bg-[#F1F0FE] rounded-[5px] text-center
//            font-medium text-[16px] leading-[100%] text-[#3C3C3C] -tracking-[1%]"
//           >
//             <div
//               className={`w-full md:w-1/2 lg:w-1/2 xl:w-1/2 h-full flex justify-center items-center ${
//                 role === 'ROOT' ? 'border-b-2 border-[#7065F0]' : ''
//               }`}
//               onClick={() => {
//                 if (role !== 'ROOT') {
//                   dispatch(setRole('ROOT'));
//                   dispatch(setEmail(''));
//                   dispatch(setPassword(''));
//                 }
//               }}
//             >
//               Root
//             </div>

//             <span className="border-r border-[#0000004D]"></span>
//             <span
//               className={`w-full md:w-1/2 lg:w-1/2 xl:w-1/2 h-full flex justify-center items-center ${
//                 role === 'STAFF' ? 'border-b-2 border-[#7065F0]' : ''
//               }`}
//               onClick={() => {
//                 if (role !== 'STAFF') {
//                   dispatch(setRole('STAFF'));
//                   dispatch(setEmail(''));
//                   dispatch(setPassword(''));
//                 }
//               }}
//             >
//               Staff
//             </span>
//           </div>

//           {/* text */}
//           <div className="text-[#999999] text-[14px] pt-[19px] pb-[30.5px]">
//             Login here to your account as {showRole}
//           </div>

//           {/* Inputs */}
//           <div>
//             {/* input email */}
//             <div className="w-full relative">
//               {/* logo */}
//               <Image src={EmailLogo} alt="logo" className="absolute top-[16.41px] left-[14px]" />

//               <input
//                 placeholder="Email"
//                 value={email}
//                 onChange={(e) => dispatch(setEmail(e.target.value))}
//                 className="w-full md:w-[334px] lg:w-[334px] xl:w-[334px] h-[48.19px] border border-[#CED4DA] rounded-[4px] pl-[40px] leading-[150%]
//               text-[16px] font-medium"
//               />
//             </div>
//             {emailError && email && <small className="text-red-500 mt-1 ml-1">{emailError}</small>}

//             {/* input -password */}
//             <div className="w-full relative mt-[13px]">
//               {/* logo */}
//               <Image src={PasswordLogo} alt="logo" className="absolute top-[13.22px] left-[14px]" />
//               <div className="cursor-pointer" onClick={togglePasswordVisibility}>
//                 {password && (
//                   <Image
//                     src={showPassword ? EyeIconOpenPass : EyeIconHidePass}
//                     alt="Toggle Password"
//                     className="absolute right-[14px] top-[14.22px] w-[20.32px] h-[16px]"
//                   />
//                 )}
//               </div>
//               <input
//                 placeholder="Password"
//                 type={showPassword ? 'text' : 'password'}
//                 value={password}
//                 onChange={(e) => dispatch(setPassword(e.target.value))}
//                 className="w-full md:w-[334px] lg:w-[334px] xl:w-[334px] h-[48.19px] border border-[#CED4DA] rounded-[4px] pl-[40px] leading-[150%]
//                 text-[16px] font-medium"
//               />
//             </div>
//             {passwordError && password && (
//               <small className="text-red-500 mt-1 ml-1">{passwordError}</small>
//             )}
//           </div>

//           <button
//             className={`w-full md:w-[334px] lg:w-[334px] xl:w-[334px]  h-[45.2px] border border-[#B3B3B3] ${
//               isFormValid
//                 ? 'bg-[#7065F0] hover:bg-[#4e3ff1] text-white cursor-pointer'
//                 : 'bg-[#a19cdd] text-white cursor-not-allowed'
//             } mt-[16px] rounded-[4px] uppercase font-medium text-center`}
//             onClick={handleLogin}
//             disabled={!isFormValid || loading}
//           >
//             {loading ? <Spinner /> : 'Login'}
//           </button>

//           {/* Forget password */}
//           <p className="text-[14px] text-[#999999] pt-[22px] pb-[10px] leading-[14px]">
//             Forgot your password?
//             <span className="text-[#7065F0] cursor-pointer" onClick={() => setIsOpen(true)}>
//               {' '}
//               Reset Here
//             </span>
//           </p>
//         </div>
//       </div>

//       {/* Right image */}
//       <div
//         className="relative h-screen hidden md:hidden lg:hidden xl:block 2xl:block xl:w-[40%] 2xl:w-[40%] rounded-tl-2xl
//       object-center
//       "
//       >
//         <Image
//           src={LoginImg}
//           alt="RootLoginImage"
//           layout="fill"
//           className="rounded-tl-[40px] rounded-bl-[40px] h-full w-full"
//         />
//         <div className="absolute w-full h-full rounded-tl-[40px] rounded-bl-[40px] bg-[#7065F0] opacity-[19%]"></div>
//       </div>

//       {isOpen && <RestModal open={isOpen} setIsOpen={setIsOpen} />}
//     </div>
//   );
// };

// export default page;

'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import LoginImg from '../../../public/images/RootLoginImage.jpg';
import EmailLogo from '../../../public/logos/Form_email.svg fill.png';
import PasswordLogo from '../../../public/logos/Form_password.svg fill.png';
import EyeIconHidePass from '../../../public/logos/Symbol.svg';
import EyeIconOpenPass from '../../../public/logos/Group.svg';
import { useAppDispatch, useAppSelector } from '@/redux/hook';
import { useRouter } from 'next/navigation';
import { setEmail, setPassword, setRole, loginUser } from '@/redux/store/features/auth/loginSlice';
import { toast } from 'sonner';
import RestModal from '@/components/modal/page';
import Spinner from '@/components/common/Spinner';
import companyLogo from '@/public/companylogo/ababeel_logo.svg';

const page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { email, password, role, loading, emailError, passwordError } = useAppSelector(
    (state) => state.auth
  );

  const isFormValid = email && password && !emailError && !passwordError;

  const showRole = role.charAt(0).toUpperCase() + role.slice(1).toLowerCase();

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  // Function to determine redirect path based on user permissions
  const getRedirectPath = (userData) => {
    // ROOT users always go to queries
    if (userData.role === 'ROOT') {
      return '/admin/queries';
    }

    // STAFF users: check permissions and redirect accordingly
    if (userData.role === 'STAFF' && userData.permissions) {
      // Priority order for redirect paths
      const permissionPaths = [
        { permission: 'Customer Query', path: '/admin/queries' },
        { permission: 'Customer List', path: '/customer-list' },
        { permission: 'Property View', path: '/admin/property-view' },
        { permission: 'Staff List', path: '/admin/staff-list' },
        { permission: 'Testimonial List', path: '/admin/testimonial-list' },
        { permission: 'Engineer List', path: '/admin/engineering-list' },
        { permission: 'Services List', path: '/admin/services-list' },
        { permission: 'Locality List', path: '/admin/locality-list' },
        { permission: 'City List', path: '/admin/city-list' },
        { permission: 'Site List', path: '/admin/site-list' },
        { permission: 'Brand List', path: '/admin/brand-list' },
        { permission: 'Construction List', path: '/admin/construction-item-list' },
        { permission: 'Order List', path: '/admin/order-list' },
        { permission: 'Notification List', path: '/admin/notification-list' },
      ];

      // Find the first permission the user has
      const allowedPath = permissionPaths.find(item => 
        userData.permissions.includes(item.permission)
      );

      return allowedPath ? allowedPath.path : '/admin/unauthorized'; // Fallback if no permissions match
    }

    // Default fallback
    return '/admin/unauthorized';
  };

  const handleLogin = async () => {
    const res = await dispatch(loginUser({ email, password, role }));

    if (res?.payload?.success) {
      const userData = res?.payload?.data?.userData;
      localStorage.setItem('loginUser', JSON.stringify(userData));
      dispatch(setEmail(''));
      dispatch(setPassword(''));
      toast.success(res.payload?.message);
      
      // Get the appropriate redirect path based on user permissions
      const redirectPath = getRedirectPath(userData);
      router.replace(redirectPath);
    } else {
      toast.error(res.payload?.message || 'Login failed');
    }
  };

  return (
    <div className="w-full flex relative justify-center items-center">
      {/* Login form */}
      <div className="w-full h-screen mx-4 md:w-full xl:w-[60%] 2xl:w-[60%]  flex flex-col items-center justify-center -mt-10">
        {/* logo */}
        <Image src={companyLogo} alt="companyLogo" className="w-[200px] h-[152px]" />

        {/* login card */}
        <div className="tab-padding tab-responsivness border border-[#B3B3B3] mt-4">
          {/* Tab */}
          <div
            className="flex cursor-pointer w-full md:w-[334px] lg:w-[334px] xl:w-[334px]  h-[60px] bg-[#F1F0FE] rounded-[5px] text-center
           font-medium text-[16px] leading-[100%] text-[#3C3C3C] -tracking-[1%]"
          >
            <div
              className={`w-full md:w-1/2 lg:w-1/2 xl:w-1/2 h-full flex justify-center items-center ${
                role === 'ROOT' ? 'border-b-2 border-[#7065F0]' : ''
              }`}
              onClick={() => {
                if (role !== 'ROOT') {
                  dispatch(setRole('ROOT'));
                  dispatch(setEmail(''));
                  dispatch(setPassword(''));
                }
              }}
            >
              Root
            </div>

            <span className="border-r border-[#0000004D]"></span>
            <span
              className={`w-full md:w-1/2 lg:w-1/2 xl:w-1/2 h-full flex justify-center items-center ${
                role === 'STAFF' ? 'border-b-2 border-[#7065F0]' : ''
              }`}
              onClick={() => {
                if (role !== 'STAFF') {
                  dispatch(setRole('STAFF'));
                  dispatch(setEmail(''));
                  dispatch(setPassword(''));
                }
              }}
            >
              Staff
            </span>
          </div>

          {/* text */}
          <div className="text-[#999999] text-[14px] pt-[19px] pb-[30.5px]">
            Login here to your account as {showRole}
          </div>

          {/* Inputs */}
          <div>
            {/* input email */}
            <div className="w-full relative">
              {/* logo */}
              <Image src={EmailLogo} alt="logo" className="absolute top-[16.41px] left-[14px]" />

              <input
                placeholder="Email"
                value={email}
                onChange={(e) => dispatch(setEmail(e.target.value))}
                className="w-full md:w-[334px] lg:w-[334px] xl:w-[334px] h-[48.19px] border border-[#CED4DA] rounded-[4px] pl-[40px] leading-[150%]
              text-[16px] font-medium"
              />
            </div>
            {emailError && email && <small className="text-red-500 mt-1 ml-1">{emailError}</small>}

            {/* input -password */}
            <div className="w-full relative mt-[13px]">
              {/* logo */}
              <Image src={PasswordLogo} alt="logo" className="absolute top-[13.22px] left-[14px]" />
              <div className="cursor-pointer" onClick={togglePasswordVisibility}>
                {password && (
                  <Image
                    src={showPassword ? EyeIconOpenPass : EyeIconHidePass}
                    alt="Toggle Password"
                    className="absolute right-[14px] top-[14.22px] w-[20.32px] h-[16px]"
                  />
                )}
              </div>
              <input
                placeholder="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => dispatch(setPassword(e.target.value))}
                className="w-full md:w-[334px] lg:w-[334px] xl:w-[334px] h-[48.19px] border border-[#CED4DA] rounded-[4px] pl-[40px] leading-[150%]
                text-[16px] font-medium"
              />
            </div>
            {passwordError && password && (
              <small className="text-red-500 mt-1 ml-1">{passwordError}</small>
            )}
          </div>

          <button
            className={`w-full md:w-[334px] lg:w-[334px] xl:w-[334px]  h-[45.2px] border border-[#B3B3B3] ${
              isFormValid
                ? 'bg-[#7065F0] hover:bg-[#4e3ff1] text-white cursor-pointer'
                : 'bg-[#a19cdd] text-white cursor-not-allowed'
            } mt-[16px] rounded-[4px] uppercase font-medium text-center`}
            onClick={handleLogin}
            disabled={!isFormValid || loading}
          >
            {loading ? <Spinner /> : 'Login'}
          </button>

          {/* Forget password */}
          <p className="text-[14px] text-[#999999] pt-[22px] pb-[10px] leading-[14px]">
            Forgot your password?
            <span className="text-[#7065F0] cursor-pointer" onClick={() => setIsOpen(true)}>
              {' '}
              Reset Here
            </span>
          </p>
        </div>
      </div>

      {/* Right image */}
      <div
        className="relative h-screen hidden md:hidden lg:hidden xl:block 2xl:block xl:w-[40%] 2xl:w-[40%] rounded-tl-2xl
      object-center
      "
      >
        <Image
          src={LoginImg}
          alt="RootLoginImage"
          layout="fill"
          className="rounded-tl-[40px] rounded-bl-[40px] h-full w-full"
        />
        <div className="absolute w-full h-full rounded-tl-[40px] rounded-bl-[40px] bg-[#7065F0] opacity-[19%]"></div>
      </div>

      {isOpen && <RestModal open={isOpen} setIsOpen={setIsOpen} />}
    </div>
  );
};

export default page;