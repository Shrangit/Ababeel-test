// 'use client';
// import React, { useEffect, useState } from 'react';
// import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
// import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
// import Image from 'next/image';
// import { useDispatch, useSelector } from 'react-redux';
// import Pagination from '@/components/common/Pagination';
// import LocalityTable from '@/components/locality-components/LocalityTable';
// import LocalityFilterCard from '@/components/locality-components/LocalityFilterCard';
// import { getAllLocalities } from '@/redux/store/features/locality/localitySlice';
// import { useRouter } from 'next/navigation';
// import { useDebounce } from '@/components/customers/useDebounce';
// import { getCurrentUser, hasPermission } from '@/utils/permissions';
// import { toast } from 'sonner';

// const LIMIT = 12;

// const page = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const tableHeader = [
//     'Image',
//     'Locality Name',
//     'Locality Type',
//     'Zipcode',
//     'Listing Date',
//     'Country',
//     'Switch',
//     'Action',
//   ];
//   const list = ['saif'];
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const [currentPage, setCurrentPage] = useState(1);
//   const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
//   const [searchValue, setSearchValue] = useState('');
//   const localityTypes = [
//     'All',
//     'Residential',
//     'Commercial',
//     'Infrastructure',
//     'Institutional',
//     'Recreational / Hospitality',
//     'Industrial',
//   ];
//   const [filters, setFilters] = useState({});
//   const debouncedSearch = useDebounce(searchValue, 500);

//   const { localities, pagination } = useSelector((state) => state.locality);

//   const loginUser = getCurrentUser()
//   const canAddLocality = hasPermission('Add Locality', loginUser)

//   console.log('can add locality -> ', canAddLocality)

//    const handleAddLocalityClick = () => {
//     if (canAddLocality) {
//       router.push('/admin/add-locality');
//     }
//     else {
//       toast.warning('You do not have permission to add locality');
//     }
//   };

//   // list of all created localities.
//   useEffect(() => {
//   dispatch(getAllLocalities({ ...filters, page: 1, limit: LIMIT, searchValue: debouncedSearch }));
// }, [debouncedSearch]);

//   const handlePageChange = (page = 1) => {
//     setCurrentPage(page);
//     dispatch(getAllLocalities({ ...filters, page, limit: LIMIT }));
//   };

//   const handleApplyFilters = (appliedFilters) => {
//     const fullFilters = {
//       ...appliedFilters,
//       page: currentPage,
//       limit: LIMIT,
//     };

//     setFilters(appliedFilters);
//     setCurrentPage(1);
//     dispatch(getAllLocalities(fullFilters));
//   };

//   return (
//     <div className="w-full py-3 px-6">
//       <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
//         <div className="flex justify-between">
//           <div>
//             <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
//               Locality List
//             </h1>
//           </div>

//           <div className="flex gap-[18px] items-center">
//             <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-full md:w-[245px] h-[44px]">
//               <Image src={MagnifyingIcon} alt="searchIcon" />
//               <input
//                 value={searchValue}
//                 onChange={(e) => setSearchValue(e.target.value)}
//                 placeholder="Search"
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

//              <div
//               className={`hidden w-[126px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
//                 canAddLocality 
//                   ? 'bg-primary text-white' 
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//               }`}
//               onClick={handleAddLocalityClick}
//               title={canAddLocality ? "Add New Locality" : "You don't have permission to add cities"}
//             >
//               Add Locality
//             </div>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="mt-4 flex flex-col h-full justify-between">
//           <LocalityTable headers={tableHeader} localities={localities} />{' '}
//           {/* searchText={debouncedSearch} list={list} loading={loading} */}
//           <div className="flex justify-end mb-5">
//             {list.length > 0 && (
//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={pagination?.totalPages}
//                 onPageChange={handlePageChange}
//                 totalItems={pagination?.totalItems}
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
//             fixed inset-0 z-[60] flex items-start justify-center pt-[2%] md:pt-[15%] lg:pt-[2.5%]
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
//           <LocalityFilterCard
//             radioItem={radioItem}
//             localityTypes={localityTypes}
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
import React, { useEffect, useState, useMemo } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@/components/common/Pagination';
import LocalityTable from '@/components/locality-components/LocalityTable';
import LocalityFilterCard from '@/components/locality-components/LocalityFilterCard';
import { getAllLocalities } from '@/redux/store/features/locality/localitySlice';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/components/customers/useDebounce';
import { getCurrentUser, hasPermission } from '@/utils/permissions';
import { toast } from 'sonner';

const LIMIT = 12;

const page = () => {
  const [isOpen, setIsOpen] = useState(false);

  const tableHeader = [
    'Image',
    'Locality Name',
    'Locality Type',
    'Zipcode',
    'Listing Date',
    'Country',
    'Switch',
    'Action',
  ];
  const list = ['saif'];
  const dispatch = useDispatch();
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
  const [searchValue, setSearchValue] = useState('');
  const localityTypes = [
    'All',
    'Residential',
    'Commercial',
    'Infrastructure',
    'Institutional',
    'Recreational / Hospitality',
    'Industrial',
  ];
  const [filters, setFilters] = useState({});
  const debouncedSearch = useDebounce(searchValue, 500);

  const { localities, pagination } = useSelector((state) => state.locality);

  // Get current login user and set up role-based logic
  const [currentLoginUser, setCurrentLoginUser] = useState(null);
  const [loginUserId, setLoginUserId] = useState(null);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentLoginUser(user);
    setLoginUserId(user?.id ?? null);
  }, []);

  const isRootUser = currentLoginUser?.name === 'root';
  
  // Filter localities for non-root users
  const filteredLocalities = useMemo(() => {
    if (!localities || localities.length === 0) return [];
    
    if (isRootUser) {
      return localities; // Root sees all localities
    }
    
    // For non-root users (staff), filter by created_by
    if (!loginUserId) return [];
    
    return localities.filter((locality) => {
      const localityCreator = locality?.created_by ?? locality?.createdBy ?? null;
      return Number(localityCreator) === Number(loginUserId);
    });
  }, [localities, loginUserId, isRootUser]);

  console.log('filtered localities -> ', filteredLocalities.length);

  // Pagination logic based on user role
  const frontendTotalItems = filteredLocalities.length;
  const frontendTotalPages = Math.ceil(frontendTotalItems / LIMIT);

  // For root users: use backend pagination data
  // For non-root users: use frontend pagination data
  const displayTotalItems = isRootUser ? pagination?.totalItems : frontendTotalItems;
  const displayTotalPages = isRootUser ? pagination?.totalPages : frontendTotalPages;

  // Get current page data
  const currentPageData = useMemo(() => {
    if (isRootUser) {
      // Root users get data directly from API (backend paginated)
      return localities;
    } else {
      // Non-root users get frontend-paginated data
      const startIndex = (currentPage - 1) * LIMIT;
      const endIndex = startIndex + LIMIT;
      return filteredLocalities.slice(startIndex, endIndex);
    }
  }, [localities, filteredLocalities, currentPage, isRootUser]);

  const loginUser = getCurrentUser();
  const canAddLocality = hasPermission('Add Locality', loginUser);

  console.log('can add locality -> ', canAddLocality);

  const handleAddLocalityClick = () => {
    if (canAddLocality) {
      router.push('/admin/add-locality');
    } else {
      toast.warning('You do not have permission to add locality');
    }
  };

  // Fetch localities based on user role and filters
  useEffect(() => {
    const queryParams = {
      ...filters,
      page: 1,
      limit: LIMIT,
    };

    if (debouncedSearch.trim()) {
      queryParams.searchValue = debouncedSearch.trim();
    }

    // Only fetch all data for root users or when search/filter is applied
    if (isRootUser || debouncedSearch.trim() || Object.keys(filters).length > 0) {
      dispatch(getAllLocalities(queryParams));
    } else {
      // For non-root users without search/filters, we might need initial data
      // You can adjust this based on your API requirements
      dispatch(getAllLocalities({ page: 1, limit: LIMIT }));
    }
    
    setCurrentPage(1);
  }, [debouncedSearch, filters, isRootUser, dispatch]);

  // Handle pagination change based on user role
  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    
    if (isRootUser) {
      // For root users, fetch new page from backend
      const queryParams = {
        ...filters,
        page,
        limit: LIMIT,
      };

      if (debouncedSearch.trim()) {
        queryParams.searchValue = debouncedSearch.trim();
      }

      dispatch(getAllLocalities(queryParams));
    }
    // For non-root users, no API call needed (frontend pagination only)
  };

  const handleApplyFilters = (appliedFilters) => {
    const fullFilters = {
      ...appliedFilters,
      page: 1,
      limit: LIMIT,
    };

    setFilters(appliedFilters);
    setCurrentPage(1);
    
    // Always dispatch for filters since they affect both root and non-root users
    dispatch(getAllLocalities(fullFilters));
  };

  // Reset to page 1 when filtered localities change for non-root users
  useEffect(() => {
    if (!isRootUser) {
      setCurrentPage(1);
    }
  }, [filteredLocalities, isRootUser]);

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Locality List
            </h1>
            {currentLoginUser && (
              <p className="text-sm text-gray-600 mt-1">
                {isRootUser 
                  ? `Showing all localities (Root Access) - Total: ${displayTotalItems} localities`
                  : `Showing your localities only - ${displayTotalItems} localities for ${currentLoginUser?.name}`
                }
              </p>
            )}
          </div>

          <div className="flex gap-[18px] items-center">
            <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-full md:w-[245px] h-[44px]">
              <Image src={MagnifyingIcon} alt="searchIcon" />
              <input
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search"
                className="bg-transparent w-full py-2 focus:ring-0 focus:outline-none border-0"
              />
            </div>
            <div
              className="w-[118px] h-[43px] px-6 flex items-center justify-center gap-[10px] rounded-[11px] bg-[#F9FBFF] cursor-pointer"
              onClick={() => setIsOpen(true)}
            >
              <span className="text-[#7065F0] font-weight-five">Filter</span>
              <Image src={arrowIcon} alt="arrow" className="font-weight-five" />
            </div>

            <div
              className={`hidden w-[126px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
                canAddLocality 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddLocalityClick}
              title={canAddLocality ? "Add New Locality" : "You don't have permission to add cities"}
            >
              Add Locality
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <LocalityTable 
            headers={tableHeader} 
            localities={currentPageData} 
          />
          <div className="flex justify-end mb-5">
            {currentPageData.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={displayTotalPages}
                onPageChange={handlePageChange}
                totalItems={displayTotalItems}
              />
            )}
          </div>
        </div>
      </div>

      <div
        className={`
          fixed inset-0 z-[50] transition-opacity duration-300 ease-in-out
          ${isOpen ? 'backdrop-blur-[0.1px] bg-black/20 visible opacity-[0.1px]' : 'invisible opacity-0'}
        `}
        onClick={() => setIsOpen(false)}
      ></div>

      <div
        className={`
            fixed inset-0 z-[60] flex items-start justify-center pt-[2%] md:pt-[15%] lg:pt-[2.5%]
            transition-opacity duration-300 ease-in-out
            ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}
      >
        <div
          className={`
              transform transition-transform duration-300 
              ${isOpen ? 'translate-x-0' : 'translate-x-[200px]'}
            `}
        >
          <LocalityFilterCard
            radioItem={radioItem}
            localityTypes={localityTypes}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default page;