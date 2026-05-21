// 'use client';
// import React, { useEffect, useState } from 'react';
// import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
// import Image from 'next/image';
// import { useDispatch, useSelector } from 'react-redux';
// import Pagination from '@/components/common/Pagination';
// import NotificationTable from '@/components/notification/NotificationTable';
// import { useRouter } from 'next/navigation';
// import { getAllNotifications } from '@/redux/store/features/notification/notificationSlice';
// import { getCurrentUser, hasPermission } from '@/utils/permissions';
// import { toast } from 'sonner';

// const LIMIT = 10;

// const page = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [searchValue, setSearchValue] = useState('');
  
//   const { pagination, notifications } = useSelector((state) => state.notification);
//   console.log('Notification state -> ', pagination);

//   const [currentPage, setCurrentPage] = useState(pagination?.currentPage || 1);

//   const tableHeader = ['Image', 'Title', 'Body', 'Link', 'Listing Date', 'Action'];
//   const dispatch = useDispatch();
//   const router = useRouter();

//   const loginUser = getCurrentUser();
//   const canAddNotification = hasPermission('Add Notification', loginUser);

//   const login_user_id = loginUser ? loginUser.id : null;
//   const role = loginUser ? loginUser.role : null;

//   // Add this click handler function
//   const handleAddNotificationClick = () => {
//     if (canAddNotification) {
//       router.push('/admin/add-notification');
//     } else {
//       toast.warning('You do not have permission to create notifications');
//     }
//   };

//   useEffect(() => {
//     dispatch(getAllNotifications({ page: 1, limit: LIMIT }));
//   }, []);

//   // Handle page change function
//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//     dispatch(getAllNotifications({ page: pageNumber, limit: LIMIT }));
//   };

//   // Optional: Handle search if you want to implement it
//   const handleSearch = (e) => {
//     const value = e.target.value;
//     setSearchValue(value);
//     // You can dispatch search here if your API supports search
//     dispatch(getAllNotifications({ page: 1, limit: LIMIT, search: value }));
//   };

//   const handleApplyFilters = (filters) => {};

//   return (
//     <div className="w-full py-3 px-6">
//       <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
//         <div className="flex justify-between">
//           <div>
//             <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
//               Notification List
//             </h1>
//           </div>

//           <div className="flex gap-[18px] items-center">
//             <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-full md:w-[245px] h-[44px]">
//               <Image src={MagnifyingIcon} alt="searchIcon" />
//               <input
//                 placeholder="Search"
//                 className="bg-transparent w-full py-2 focus:ring-0 focus:outline-none border-0"
//                 value={searchValue}
//                 onChange={handleSearch}
//               />
//             </div>

//             <div
//               className={`hidden w-[200px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
//                 canAddNotification
//                   ? 'bg-primary text-white hover:bg-primary-dark'
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//               }`}
//               onClick={handleAddNotificationClick}
//               title={
//                 canAddNotification
//                   ? 'Create New Notification'
//                   : "You don't have permission to create notifications"
//               }
//             >
//               Create Notification
//             </div>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="mt-4 flex flex-col h-full justify-between">
//           <NotificationTable headers={tableHeader} notifications={notifications} />
//           <div className="flex justify-end mb-5">
//             {notifications && notifications.length > 0 && pagination && (
//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={pagination?.totalPages}
//                 onPageChange={handlePageChange}
//                 limit={pagination?.limit}
//                 totalItems={pagination?.totalItems}
//               />
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default page;

'use client';
import React, { useEffect, useState } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@/components/common/Pagination';
import NotificationTable from '@/components/notification/NotificationTable';
import { useRouter } from 'next/navigation';
import { getAllNotifications } from '@/redux/store/features/notification/notificationSlice';
import { getCurrentUser, hasPermission } from '@/utils/permissions';
import { toast } from 'sonner';

const LIMIT = 10;

const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  
  const { pagination, notifications } = useSelector((state) => state.notification);
  console.log('Notification state -> ', pagination);

  const [currentPage, setCurrentPage] = useState(pagination?.currentPage || 1);

  const tableHeader = ['Image', 'Title', 'Body', 'Link', 'Listing Date', 'Action'];
  const dispatch = useDispatch();
  const router = useRouter();

  const loginUser = getCurrentUser();
  const canAddNotification = hasPermission('Add Notification', loginUser);

  const login_user_id = loginUser ? loginUser.id : null;
  const role = loginUser ? loginUser.role : null;

  console.log(login_user_id, role)

  // Add this click handler function
  const handleAddNotificationClick = () => {
    if (canAddNotification) {
      router.push('/admin/add-notification');
    } else {
      toast.warning('You do not have permission to create notifications');
    }
  };

  // Initial load with login_user_id and role
  useEffect(() => {
    dispatch(getAllNotifications({ 
      page: 1, 
      limit: LIMIT,
      login_user_id, // 🔹 NEW
      role           // 🔹 NEW
    }));
  }, [dispatch, login_user_id, role]);

  // Handle page change function
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    dispatch(getAllNotifications({ 
      page: pageNumber, 
      limit: LIMIT,
      login_user_id, // 🔹 NEW
      role           // 🔹 NEW
    }));
  };

  // Optional: Handle search if you want to implement it
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    // You can dispatch search here if your API supports search
    dispatch(getAllNotifications({ 
      page: 1, 
      limit: LIMIT, 
      search: value,
      login_user_id, // 🔹 NEW
      role           // 🔹 NEW
    }));
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleApplyFilters = (filters) => {
    // If you implement filters, add login_user_id and role here too
    dispatch(getAllNotifications({
      page: 1,
      limit: LIMIT,
      ...filters,
      login_user_id, // 🔹 NEW
      role           // 🔹 NEW
    }));
    setCurrentPage(1);
  };

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Notification List
            </h1>
          </div>

          <div className="flex gap-[18px] items-center">
            <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-full md:w-[245px] h-[44px]">
              <Image src={MagnifyingIcon} alt="searchIcon" />
              <input
                placeholder="Search"
                className="bg-transparent w-full py-2 focus:ring-0 focus:outline-none border-0"
                value={searchValue}
                onChange={handleSearch}
              />
            </div>

            <div
              className={`hidden w-[200px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
                canAddNotification
                  ? 'bg-primary text-white hover:bg-primary-dark'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddNotificationClick}
              title={
                canAddNotification
                  ? 'Create New Notification'
                  : "You don't have permission to create notifications"
              }
            >
              Create Notification
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <NotificationTable headers={tableHeader} notifications={notifications} />
          <div className="flex justify-end mb-5">
            {notifications && notifications.length > 0 && pagination && (
              <Pagination
                currentPage={currentPage}
                totalPages={pagination?.totalPages}
                onPageChange={handlePageChange}
                limit={pagination?.limit}
                totalItems={pagination?.totalItems}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;