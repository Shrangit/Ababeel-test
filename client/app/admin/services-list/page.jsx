

// 'use client';
// import React, { useEffect, useState } from 'react';
// import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
// import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
// import Image from 'next/image';
// import { useDispatch, useSelector } from 'react-redux';
// import Pagination from '@/components/common/Pagination';
// import ServiceTable from '@/components/service-Management/ServiceTable';
// import ServiceFilterCard from '@/components/service-Management/ServiceFilterCard';
// import { useRouter } from 'next/navigation';
// import { fetchServices } from '@/redux/store/features/services/serviceSlice';
// import { useDebounce } from '@/components/customers/useDebounce';
// import { getCurrentUser, hasPermission } from '@/utils/permissions'; // Import utility functions
// import { toast } from 'sonner';

// const lIMIT = 10;

// const page = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const dispatch = useDispatch();
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchValue, setSearchValue] = useState('');
//   const debouncedSearch = useDebounce(searchValue, 500);

//   const tableHeader = ['Title', 'Category', 'Service Price', 'Listing Date', 'Action'];
//   const list = ['Service'];
//   const router = useRouter();

//   const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];

//   const { services, pagination } = useSelector((state) => state.services);
//   const { totalItems, totalPages } = pagination;

//   // Permission check
//   const loginUser = getCurrentUser();
//   const login_user_id = loginUser ? loginUser.id : null;
//   const role = loginUser ? loginUser.role : null;
//   console.log(role)
//   const canAddService = hasPermission('Add Services', loginUser);

//   const handleAddServiceClick = () => {
//     if (canAddService) {
//       router.push('/admin/add-services');
//     } else {
//       toast.warning('You do not have permission to add services');
//     }
//   };

//   useEffect(() => {
//     dispatch(fetchServices({ page: 1, limit: lIMIT }));
//   }, []);

//   const handlePageChange = (page = 1) => {
//     setCurrentPage(page);
//     dispatch(fetchServices({ page, limit: lIMIT }));
//   };

//    useEffect(() => {
//      const query = {
//        page: 1,
//        limit: lIMIT,
//        searchValue: debouncedSearch,
//      };
 
//      if (debouncedSearch.trim()) {
//        query.search = debouncedSearch.trim();
//      }
 
//      dispatch(fetchServices(query));
//      setCurrentPage(1);
//    }, [debouncedSearch, dispatch]);

//   const handleApplyFilters = (filters) => {
//     dispatch(fetchServices({ page: 1, limit: lIMIT, ...filters }));
//   };

//   return (
//     <div className="w-full py-3 px-6">
//       <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
//         <div className="flex justify-between">
//           <div>
//             <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
//               Service List
//             </h1>
//           </div>

//           <div className="flex gap-[18px] items-center">
//             <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-full md:w-[245px] h-[44px]">
//               <Image src={MagnifyingIcon} alt="searchIcon" />
//               <input
//                 placeholder="Search"
//                 value={searchValue}
//                 onChange={(e) => setSearchValue(e.target.value)}
//                 className="bg-transparent w-full py-2 focus:ring-0 focus:outline-none border-0"
//               />
//             </div>
//             <div
//               className="w-[118px] h-[43px] px-6 flex items-center justify-center gap-[10px] rounded-[11px] bg-[#F9FBFF] cursor-pointer"
//               onClick={() => setIsOpen(true)}
//             >
//               <span className="text-[#7065F0] font-weight-five">Filter</span>
//               <Image src={arrowIcon} alt="arrow" className="font-weight-five" />
//             </div>

//             <div
//               className={`hidden w-[140px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
//                 canAddService 
//                   ? 'bg-primary text-white hover:bg-primary-dark' 
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//               }`}
//               onClick={handleAddServiceClick}
//               title={canAddService ? "Add New Service" : "You don't have permission to add services"}
//             >
//               Add Service
//             </div>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="mt-4 flex flex-col h-full justify-between">
//           <ServiceTable headers={tableHeader} services={services} />
//           <div className="flex justify-end mb-5">
//             {list.length > 0 && (
//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={handlePageChange}
//                 limit={lIMIT}
//                 totalItems={totalItems}
//               />
//             )}
//           </div>
//         </div>
//       </div>

//       <div
//         className={`
//           fixed inset-0 z-[50] transition-opacity duration-300 ease-in-out
//           ${isOpen ? 'backdrop-blur-[0.1px] bg-black/20 visible opacity-[0.1px]' : 'invisible opacity-0'}
//         `}
//         onClick={() => setIsOpen(false)}
//       ></div>

//       <div
//         className={`
//             fixed inset-0 z-[60] flex items-start justify-center pt-[4%]
//             transition-opacity duration-300 ease-in-out
//             ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
//           `}
//       >
//         <div
//           className={`
//               transform transition-transform duration-300 
//               ${isOpen ? 'translate-x-0' : 'translate-x-[200px]'}
//             `}
//         >
//           <ServiceFilterCard
//             radioItem={radioItem}
//             onClose={() => setIsOpen(false)}
//             onApplyFilters={handleApplyFilters}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default page;

'use client';
import React, { useEffect, useState } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@/components/common/Pagination';
import ServiceTable from '@/components/service-Management/ServiceTable';
import ServiceFilterCard from '@/components/service-Management/ServiceFilterCard';
import { useRouter } from 'next/navigation';
import { fetchServices } from '@/redux/store/features/services/serviceSlice';
import { useDebounce } from '@/components/customers/useDebounce';
import { getCurrentUser, hasPermission } from '@/utils/permissions';
import { toast } from 'sonner';

const lIMIT = 10;

const page = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState('');

  const debouncedSearch = useDebounce(searchValue, 500);

  const tableHeader = ['Title', 'Category', 'Service Price', 'Listing Date', 'Action'];
  const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];

  const { services, pagination } = useSelector((state) => state.services);
  const { totalItems, totalPages } = pagination;

  // 🔹 USER & ROLE
  const loginUser = getCurrentUser();
  const login_user_id = loginUser?.id || null;
  const role = loginUser?.role || null;

  const canAddService = hasPermission('Add Services', loginUser);

  /* ---------------- HELPERS ---------------- */

  const buildParams = (extra = {}) => ({
    page: currentPage,
    limit: lIMIT,
    searchValue,
    login_user_id,
    role,
    ...extra,
  });

  /* ---------------- EFFECTS ---------------- */

  // Initial load
  useEffect(() => {
    if (!login_user_id || !role) return;

    dispatch(
      fetchServices(
        buildParams({
          page: 1,
        })
      )
    );
  }, [dispatch, login_user_id, role]);

  // Search
  useEffect(() => {
    if (!login_user_id || !role) return;

    dispatch(
      fetchServices(
        buildParams({
          page: 1,
          searchValue: debouncedSearch,
        })
      )
    );
    setCurrentPage(1);
  }, [debouncedSearch, dispatch, login_user_id, role]);

  /* ---------------- HANDLERS ---------------- */

  const handlePageChange = (page = 1) => {
    setCurrentPage(page);

    dispatch(
      fetchServices(
        buildParams({
          page,
        })
      )
    );
  };

  const handleApplyFilters = (filters) => {
    dispatch(
      fetchServices(
        buildParams({
          page: 1,
          ...filters,
        })
      )
    );
    setCurrentPage(1);
  };

  const handleAddServiceClick = () => {
    if (canAddService) {
      router.push('/admin/add-services');
    } else {
      toast.warning('You do not have permission to add services');
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600]">
            Service List
          </h1>

          <div className="flex gap-[18px] items-center">
            {/* Search */}
            <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-[245px] h-[44px]">
              <Image src={MagnifyingIcon} alt="searchIcon" />
              <input
                placeholder="Search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="bg-transparent w-full py-2 focus:ring-0 focus:outline-none border-0"
              />
            </div>

            {/* Filter */}
            <div
              className="w-[118px] h-[43px] px-6 flex items-center justify-center gap-[10px] rounded-[11px] bg-[#F9FBFF] cursor-pointer"
              onClick={() => setIsOpen(true)}
            >
              <span className="text-[#7065F0]">Filter</span>
              <Image src={arrowIcon} alt="arrow" />
            </div>

            {/* Add Service */}
            <div
              className={`hidden md:flex w-[140px] h-[46px] items-center justify-center rounded-[12px] cursor-pointer ${
                canAddService
                  ? 'bg-primary text-white hover:bg-primary-dark'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddServiceClick}
            >
              Add Service
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <ServiceTable headers={tableHeader} services={services} />

          <div className="flex justify-end mb-5">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              limit={lIMIT}
              totalItems={totalItems}
            />
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[50] ${
          isOpen ? 'bg-black/20 visible' : 'invisible'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Filter Drawer */}
      <div
        className={`fixed inset-0 z-[60] flex justify-center pt-[4%] ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className={`transition-transform duration-300 ${
            isOpen ? 'translate-x-0' : 'translate-x-[200px]'
          }`}
        >
          <ServiceFilterCard
            radioItem={radioItem}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
