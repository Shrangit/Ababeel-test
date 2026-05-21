'use client';
import Image from 'next/image';
import React, { useEffect, useState, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import companyLogo from '../../public/companylogo/ababeel_logo.svg';
import LogoIcon from '@/public/logos/LogoSvg.svg';
import dropdownIcon from '../../public/logos/queryIcon/chevron-right 2.svg';
import propertyIcon from '@/public/propertyIcons/property_icon.svg';
import unslectedPropertIcon from '@/public/propertyIcons/unselectedProperty_icon.svg';
import unselectedQueryIcon from '@/public/logos/queryIcon/unselectedQueryIcon.svg';
import selectedQueryIcon from '@/public/logos/queryIcon/selectedQueryIcon.svg';
import TestimonialUnselectedIcon from '@/public/logos/queryIcon/dashicons_testimonial.svg';
import testimonialSelecetdIcon from '@/public/testimonialIcon/testimonialSelectedIcon.svg';
import staffUnselectedIcon from '@/public/logos/queryIcon/ix_user-management-settings-filled.svg';
import engineerSelectedIcon from '@/public/engineerIcon/engineerSelectedIcon.svg';
import engineerUnSelectedIcon from '@/public/engineerIcon/engineerUnSelectedIcon.svg';
import selectedStaffIcon from '@/public/selected_staff.svg';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import servicesSelectedIcon from '@/public/servicesIcon/servicesSelectedIcon.svg';
import servicesUnSelectedIcon from '@/public/servicesIcon/servicesUnSelectedIcon.svg';
import selectedConstructionIcon from '@/public/constructionIcon/selectedConstructionIcon.svg';
import unselectedConstructionIcon from '@/public/constructionIcon/unSelectedConstructionIcon.svg';
import NotificationSelectedIcon from '@/public/notificationIcon/NotificationSelectedIcon.svg';
import NotificationUnselectedIcon from '@/public/notificationIcon/UnSelectedNotificationIcon.svg';
import { useDispatch } from 'react-redux';
import { clearSingleStaff } from '@/redux/store/features/staff/staffSlice';

const menuItems = [
  {
    parent: 'User & Query Management',
    icon: {
      active: selectedQueryIcon,
      inactive: unselectedQueryIcon,
    },
    children: [
      { label: 'Customer List', path: '/customer-list', permission: 'Customer List' },
      { label: 'Customer Query', path: '/admin/queries', permission: 'Customer Query' },
    ],
  },
  {
    parent: 'Property Management',
    icon: {
      active: propertyIcon,
      inactive: unslectedPropertIcon,
    },
    children: [
      { label: 'Property View', path: '/admin/property-view', permission: 'Property View' },
      {
        label: 'User Property List',
        path: '/admin/user-property-list',
        permission: 'User Property List',
      },
      {
        label: 'Admin Property List',
        path: '/admin/admin-property-list',
        permission: 'Admin Property List',
      },
      { label: 'City List', path: '/admin/city-list', permission: 'City List' },
      { label: 'Locality List', path: '/admin/locality-list', permission: 'Locality List' },
      { label: 'Site List', path: '/admin/site-list', permission: 'Site List' },
      { label: 'Add City', path: '/admin/add-city', permission: 'Add City' },
      { label: 'Add Locality', path: '/admin/add-locality', permission: 'Add Locality' },
      { label: 'Add Site', path: '/admin/add-site', permission: 'Add Site' },
      { label: 'Add Property', path: '/admin/add-property', permission: 'Add Property' },
    ],
  },
  {
    parent: 'Staff Management',
    icon: {
      active: selectedStaffIcon,
      inactive: staffUnselectedIcon,
    },
    children: [
      { label: 'Add Staff', path: '/admin/add-staff', permission: 'Add Staff' },
      { label: 'Staff List', path: '/admin/staff-list', permission: 'Staff List' },
    ],
  },
  {
    parent: 'Testimonial Management',
    icon: {
      active: testimonialSelecetdIcon,
      inactive: TestimonialUnselectedIcon,
    },
    children: [
      { label: 'Add Testimonial', path: '/admin/add-testimonial', permission: 'Add Testimonial' },
      {
        label: 'Testimonial List',
        path: '/admin/testimonial-list',
        permission: 'Testimonial List',
      },
      { label: 'Video Review', path: '/admin/video-review-list', permission: 'Video Review' },
      { label: 'Text Review', path: '/admin/text-review-list', permission: 'Text Review' },
    ],
  },
  {
    parent: 'Engineer Management',
    icon: {
      active: engineerSelectedIcon,
      inactive: engineerUnSelectedIcon,
    },
    children: [
      { label: 'Add Engineer', path: '/admin/add-engineering', permission: 'Add Engineer' },
      { label: 'Engineer List', path: '/admin/engineering-list', permission: 'Engineer List' },
    ],
  },
  {
    parent: ' Services Management',
    icon: {
      active: servicesSelectedIcon,
      inactive: servicesUnSelectedIcon,
    },
    children: [
      { label: 'Add Services', path: '/admin/add-services', permission: 'Add Services' },
      { label: 'Services List', path: '/admin/services-list', permission: 'Services List' },
      { label: 'Category List', path: '/admin/category-list', permission: 'Category List' },
    ],
  },
  {
    parent: 'Construction Management',
    icon: {
      active: selectedConstructionIcon,
      inactive: unselectedConstructionIcon,
    },
    children: [
      {
        label: 'Construction Items',
        path: '/admin/add-construction',
        permission: 'Add Construction',
      },
      { label: 'Brand List', path: '/admin/brand-list', permission: 'Brand List' },

      {
        label: 'Construction Item List',
        path: '/admin/construction-item-list',
        permission: 'Construction List',
      },
    ],
  },
  {
    parent: 'Service Order',
    icon: {
      active: selectedConstructionIcon,
      inactive: unselectedConstructionIcon,
    },
    children: [{ label: 'Order List', path: '/admin/order-list', permission: 'Order List' }],
  },
  {
    parent: 'Notification Management',
    icon: {
      active: NotificationSelectedIcon,
      inactive: NotificationUnselectedIcon,
    },
    children: [
      {
        label: 'Notification List',
        path: '/admin/notification-list',
        permission: 'Notification List',
      },
      {
        label: 'Add Notification',
        path: '/admin/add-notification',
        permission: 'Add Notification',
      },
    ],
  },
];

const SideBar = ({ isOpen, setIsSideOpen }) => {
  const pathname = usePathname();
  const [openParent, setOpenParent] = useState(null);
  const [activeParent, setActiveParent] = useState(null);
  const [isOverlay, setIsOverlay] = useState(false);
  const [user, setUser] = useState(null);

  const dispatch = useDispatch();

  console.log('user in side bar -> ', user)

  // Get user from localStorage on client side
  useEffect(() => {
    const loginUser = JSON.parse(localStorage.getItem('loginUser'));
    setUser(loginUser);
  }, []);

  // Filter menu items based on user permissions
  const filteredMenuItems = useMemo(() => {
    if (!user) return [];

    // If user is ROOT, show all menu items
    if (user.role === 'ROOT') {
      return menuItems;
    }

    // For STAFF users, filter based on permissions
    return menuItems
      .map((item) => {
        // Filter children based on permissions
        const filteredChildren = item.children.filter((child) => {
          return user.permissions?.includes(child.permission);
        });

        // Only include parent if it has at least one allowed child
        if (filteredChildren.length > 0) {
          return {
            ...item,
            children: filteredChildren,
          };
        }
        return null;
      })
      .filter((item) => item !== null); // Remove null items
  }, [user]);

  // Check if sidebar should behave as overlay
  useEffect(() => {
    const checkScreenSize = () => {
      if (typeof window !== 'undefined') {
        const width = window.innerWidth;
        setIsOverlay(width < 1300);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Auto-open parent menu if child path matches
  useEffect(() => {
    filteredMenuItems.forEach((item, index) => {
      const found = item.children.some((child) => pathname === child.path);
      if (found) {
        setOpenParent(index);
        setActiveParent(index);
      }
    });
  }, [pathname, filteredMenuItems]);

  const toggleParent = (index) => {
    setActiveParent(index);
    setOpenParent(openParent === index ? null : index);
  };

  const handleChildClick = (e, path) => {
    e.preventDefault();

    if (isOverlay) {
      setIsSideOpen(false);
    }

    window.location.href = path;
  };

  const handleBackdropClick = () => {
    setIsSideOpen(false);
  };

  useEffect(() => {
    if (pathname === '/admin/add-staff') {
      dispatch(clearSingleStaff());
    }
  }, [pathname, dispatch]);

  // Show loading state while user data is being fetched
  if (!user) {
    return (
      <>
        {isOpen && isOverlay && (
          <div className="fixed inset-0 z-40 lg:hidden" onClick={handleBackdropClick} />
        )}
        <div
          className={`bg-[#FEFEFE] shadow shadow-[#E2ECF980] transition-all duration-300
          ${isOpen ? 'w-[240px]' : 'w-0'}
          ${isOverlay ? 'fixed inset-y-0 left-0 z-50' : 'sticky top-0'}
          h-screen overflow-y-auto flex-shrink-0 scrollbar-hide`}
        >
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-500">Loading...</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Backdrop for overlay mode */}
      {isOpen && isOverlay && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={handleBackdropClick} />
      )}

      <div
        className={`bg-[#FEFEFE] shadow shadow-[#E2ECF980] transition-all duration-300
        ${isOpen ? 'w-[240px]' : 'w-0'}
        ${isOverlay ? 'fixed inset-y-0 left-0 z-50' : 'sticky top-0'}
        h-screen overflow-y-auto flex-shrink-0 scrollbar-hide z-50`}
      >
        {/* Close button (mobile/tablet only) */}
        {isOpen && isOverlay && (
          <div className="absolute top-4 right-4">
            <Image
              src={crossIcon}
              alt="Close sidebar"
              width={24}
              height={24}
              className="cursor-pointer"
              onClick={() => setIsSideOpen(false)}
            />
          </div>
        )}

        {/* Logo */}
        <div
          className={`flex items-center justify-center mt-[22px] mb-[33px] ${!isOpen ? 'hidden' : ''}`}
        >
          <div
            className={`transition-all duration-300 ${isOpen ? 'w-[110px] h-[110px]' : 'hidden'}`}
          >
            <Image
              src={LogoIcon}
              alt="company logo"
              className="w-full h-full object-contain cursor-pointer"
            />
          </div>
        </div>

        {/* User Role Info */}
        {isOpen && user && (
          <div className="px-4 mb-4">
            <div className="bg-gray-100 rounded-full w-[49px] p-3">
              {/* <p className="text-sm font-medium text-gray-800">{user.name}</p> */}
              <p className="text-xs text-gray-800 capitalize">{user.role.toLowerCase()}</p>
            </div>
          </div>
        )}

        {/* Menu */}
        <div className={`flex flex-col mx-[5px] ${!isOpen ? 'hidden' : ''}`}>
          {filteredMenuItems.length > 0 ? (
            filteredMenuItems.map((item, index) => (
              <div key={index} className="mb-4">
                <div className="cursor-pointer" onClick={() => toggleParent(index)}>
                  <div
                    className={`flex items-center justify-between h-[56px] rounded-[4px] ${
                      activeParent === index ? 'bg-primary' : ''
                    }`}
                  >
                    <div className="flex gap-1 items-center">
                      <div className="w-[40px] h-[40px] flex items-center justify-center flex-shrink-0">
                        <Image
                          src={activeParent === index ? item.icon.active : item.icon.inactive}
                          alt={`${item.parent} icon`}
                          className="w-[24px] h-[24px] object-contain"
                        />
                      </div>
                      <span
                        className={`whitespace-nowrap text-[12.5px] ${
                          activeParent === index ? 'text-[#FEFEFE]' : 'text-[#8E8E8E]'
                        }`}
                      >
                        {item.parent}
                      </span>
                    </div>
                    <Image
                      src={dropdownIcon}
                      alt="dropdown indicator"
                      width={16}
                      height={16}
                      className={`mr-5 lg:mr-7 ml-2 transition-all duration-200 ${
                        openParent === index ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>
                {openParent === index && (
                  <div className="ml-8 mt-2">
                    {item.children.map((child, idx) => {
                      const isActive = pathname === child.path;
                      return (
                        <a
                          key={idx}
                          href={child.path}
                          onClick={(e) => handleChildClick(e, child.path)}
                          className={`flex items-center py-1 h-[46px] transition-transform ${
                            isActive ? 'text-[#7065F0]' : 'text-gray-700 hover:text-[#7065F0]'
                          }`}
                        >
                          <span
                            className={`border-l-2 w-[24px] h-[24px] ${
                              isActive ? 'border-[#7065F0]' : 'border-[#8E8E8E]'
                            }`}
                          ></span>
                          <div className="border-[#7065F0] pl-2 text-[14px] -tracking-[1%]">
                            {child.label}
                          </div>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center p-4 text-gray-500">
              No menu items available for your role
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SideBar;
