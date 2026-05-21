// 'use client';
// import React, { useEffect, useState, useMemo } from 'react';
// import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
// import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
// import Image from 'next/image';
// import Pagination from '@/components/common/Pagination';
// import AdminPropertyTable from '@/components/admin-property-components/AdminPropertyTable';
// import AdminPropertyFilterCard from '@/components/admin-property-components/AdminPropertyFilterCard';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchAdminProperties } from '@/redux/store/features/admin-property/propertySlice';
// import { useRouter } from 'next/navigation';
// import { useDebounce } from '@/components/customers/useDebounce';

// const LIMIT = 10;

// const page = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [searchValue, setSearchValue] = useState('');
//   const debouncedSearch = useDebounce(searchValue, 500);
//   const [currentPage, setCurrentPage] = useState(1);
//   const tableHeader = [
//     'Image',
//     'Property Name',
//     'Property Type',
//     'Property Category',
//     'Link Site',
//     'Size',
//     'Price',
//     'Switch',
//     'Date',
//     'Action',
//   ];
//   const router = useRouter();

//   // Get user from localStorage
//   const [loginUserId, setLoginUserId] = useState(null);

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem('loginUser'));
//     setLoginUserId(user?.id);
//   }, []);

//   const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
//   const propertyTypes = ['Constructed House', 'Commercial Shop', 'Flat', 'Plot'];

//   const dispatch = useDispatch();
//   const { properties, pagination } = useSelector((state) => state?.properties);
//   const { totalItems, totalPages } = pagination;

//   // Filter properties to show only those created by the logged-in user
//   const filteredProperties = useMemo(() => {
//     if (!loginUserId || !properties) return [];

//     return properties.filter(property => property.created_by === loginUserId);
//   }, [properties, loginUserId]);

//   console.log('filtered properties -> ', filteredProperties.length);

//   // Fetch page 1 on mount
//   useEffect(() => {
//     dispatch(fetchAdminProperties({ page: 1, limit: LIMIT }));
//   }, [dispatch]);

//   useEffect(() => {
//     const query = {
//       page: 1,
//       limit: LIMIT,
//       searchValue: debouncedSearch,
//     };

//     if (debouncedSearch.trim()) {
//       query.search = debouncedSearch.trim();
//     }

//     dispatch(fetchAdminProperties(query));
//     setCurrentPage(1);
//   }, [debouncedSearch, dispatch]);

//   // Handle pagination change
//   const handlePageChange = (page = 1) => {
//     setCurrentPage(page);
//     dispatch(fetchAdminProperties({ page, limit: LIMIT }));
//   };

//   const handleApplyFilters = (filters) => {
//     console.log(filters);
//     dispatch(fetchAdminProperties({ page: 1, limit: LIMIT, ...filters }));
//   };

//   return (
//     <div className="w-full py-3 px-6">
//       <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
//         {/* Top Bar */}
//         <div className="flex justify-between">
//           <div>
//             <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
//               Admin Property List
//             </h1>
//             {loginUserId && (
//               <p className="text-sm text-gray-600 mt-1">
//                 Showing your properties (User ID: {loginUserId})
//               </p>
//             )}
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
//               className="hidden cursor-pointer w-[126px] h-[46px] md:flex items-center justify-center border bg-primary text-white rounded-[12px]"
//               onClick={() => router.push('/admin/add-property')}
//             >
//               Add Property
//             </div>
//           </div>
//         </div>

//         {/* Table Section */}
//         <div className="mt-4 flex flex-col h-full justify-between">
//           {filteredProperties.length > 0 ? (
//             <>
//               <AdminPropertyTable headers={tableHeader} lists={filteredProperties}/>
//               <div className="flex justify-end mb-5">
//                 <Pagination
//                   currentPage={currentPage}
//                   totalPages={totalPages}
//                   totalItems={filteredProperties?.length}
//                   onPageChange={handlePageChange}
//                   // totalItems={filteredProperties.length}
//                 />
//               </div>
//             </>
//           ) : (
//             <div className="flex justify-center items-center h-64">
//               <p className="text-gray-500 text-lg">
//                 {loginUserId
//                   ? "No properties found for your account."
//                   : "Please log in to view your properties."}
//               </p>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Overlay Backdrop */}
//       <div
//         className={`
//           fixed inset-0 z-[50] transition-opacity duration-300 ease-in-out
//           ${isOpen ? 'backdrop-blur-[0.1px] bg-black/20 visible opacity-[0.1px]' : 'invisible opacity-0'}
//         `}
//         onClick={() => setIsOpen(false)}
//       ></div>

//       {/* Slide-In Filter Panel */}
//       <div
//         className={`
//         fixed inset-0 z-[60] flex items-start justify-center pt-[20%] md:pt-[7%]
//         transition-opacity duration-300 ease-in-out
//         ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
//       `}
//       >
//         <div
//           className={`
//           transform transition-transform duration-300
//           ${isOpen ? 'translate-x-0' : 'translate-x-[200px]'}
//         `}
//         >
//           <AdminPropertyFilterCard
//             radioItem={radioItem}
//             propertyTypes={propertyTypes}
//             onClose={() => setIsOpen(false)}
//             onApplyFilters={handleApplyFilters}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default page;

// 'use client';
// import React, { useEffect, useState, useMemo } from 'react';
// import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
// import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
// import Image from 'next/image';
// import Pagination from '@/components/common/Pagination';
// import AdminPropertyTable from '@/components/admin-property-components/AdminPropertyTable';
// import AdminPropertyFilterCard from '@/components/admin-property-components/AdminPropertyFilterCard';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchAdminProperties } from '@/redux/store/features/admin-property/propertySlice';
// import { useRouter } from 'next/navigation';
// import { useDebounce } from '@/components/customers/useDebounce';
// import { getCurrentUser } from '@/utils/permissions';

// const LIMIT = 10;

// const page = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [searchValue, setSearchValue] = useState('');
//   const debouncedSearch = useDebounce(searchValue, 500);
//   const [currentPage, setCurrentPage] = useState(1);
//   const tableHeader = [
//     'Image',
//     'Property Name',
//     'Property Type',
//     'Property Category',
//     'Link Site',
//     'Size',
//     'Price',
//     'Switch',
//     'Date',
//     'Action',
//   ];
//   const router = useRouter();

//   // Get user from localStorage
//   const [loginUserId, setLoginUserId] = useState(null);
//   const [loginUserRoleId, setLoginUserRoleId] = useState(null);

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem('loginUser'));
//     // defensive reads for role id shape
//     const roleId = user?.role_id ?? user?.roleId ?? user?.role?.id ?? null;
//     setLoginUserId(user?.id ?? null);
//     setLoginUserRoleId(roleId ?? null);
//   }, []);

//   const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
//   const propertyTypes = ['Constructed House', 'Commercial Shop', 'Flat', 'Plot'];

//   const dispatch = useDispatch();
//   const { properties = [], pagination = {} } = useSelector((state) => state?.properties || {});
//   const { totalItems, totalPages } = pagination;

//   const currentLoginUser = getCurrentUser();

//   console.log('current login user tabele -> ',currentLoginUser)
//   console.log('PROPERTY -> ', properties)

//   // Role-based filtering:
//   // - If user role_id === 1 => show ALL properties
//   // - Otherwise => show only properties where created_by === loginUserId
//   const filteredProperties = useMemo(() => {
//     if (!properties || properties.length === 0) return [];

//     // normalize role and user id as numbers for safe compare
//     const roleIdNum =
//       loginUserRoleId !== null && loginUserRoleId !== undefined ? Number(loginUserRoleId) : null;
//     const userIdNum =
//       loginUserId !== null && loginUserId !== undefined ? Number(loginUserId) : null;

//     if (roleIdNum === 1) {
//       return properties;
//     }

//     if (!userIdNum) return [];

//     return properties.filter((property) => {
//       // property.created_by may be string or number — normalize
//       const propCreator = property?.created_by ?? property?.createdBy ?? null;
//       return Number(propCreator) === userIdNum;
//     });
//   }, [properties, loginUserId, loginUserRoleId]);

//   console.log('filtered properties -> ', filteredProperties.length);

//   // Calculate frontend pagination values based on filtered properties
//   const frontendTotalItems = filteredProperties.length;
//   const frontendTotalPages = Math.ceil(frontendTotalItems / LIMIT);

//   // Get current page data
//   const currentPageData = useMemo(() => {
//     const startIndex = (currentPage - 1) * LIMIT;
//     const endIndex = startIndex + LIMIT;
//     return filteredProperties.slice(startIndex, endIndex);
//   }, [filteredProperties, currentPage]);

//   // Reset to page 1 when filtered properties change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [filteredProperties]);

//   // Fetch page 1 on mount
//   useEffect(() => {
//     dispatch(fetchAdminProperties({ page: 1, limit: LIMIT }));
//   }, [dispatch]);

//   useEffect(() => {
//     const query = {
//       page: 1,
//       limit: LIMIT,
//       searchValue: debouncedSearch,
//     };

//     if (debouncedSearch.trim()) {
//       query.search = debouncedSearch.trim();
//     }

//     dispatch(fetchAdminProperties(query));
//     setCurrentPage(1);
//   }, [debouncedSearch, dispatch]);

//   // Handle pagination change - now only frontend state change
//   const handlePageChange = (page = 1) => {
//     setCurrentPage(page);
//     // No API call needed since we're paginating frontend data
//   };

//   const handleApplyFilters = (filters) => {
//     // console.log(filters);
//     dispatch(fetchAdminProperties({ page: 1, limit: LIMIT, ...filters }));
//     setCurrentPage(1);
//   };

//   return (
//     <div className="w-full py-3 px-6">
//       <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
//         {/* Top Bar */}
//         <div className="flex justify-between">
//           <div>
//             <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
//               Admin Property List
//             </h1>
//             {loginUserId && (
//               <p className="text-sm text-gray-600 mt-1">
//                 Showing {frontendTotalItems} properties for your account (User: {currentLoginUser?.name})
//               </p>
//             )}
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
//               className="hidden cursor-pointer w-[126px] h-[46px] md:flex items-center justify-center border bg-primary text-white rounded-[12px]"
//               onClick={() => router.push('/admin/add-property')}
//             >
//               Add Property
//             </div>
//           </div>
//         </div>

//         {/* Table Section */}
//         <div className="mt-4 flex flex-col h-full justify-between">
//           {currentPageData.length > 0 ? (
//             <>
//               <AdminPropertyTable headers={tableHeader} lists={currentPageData} />
//               <div className="flex justify-end mb-5">
//                 <Pagination
//                   currentPage={currentPage}
//                   totalPages={frontendTotalPages}
//                   totalItems={frontendTotalItems}
//                   onPageChange={handlePageChange}
//                 />
//               </div>
//             </>
//           ) : (
//             <div className="flex justify-center items-center h-64">
//               <p className="text-gray-500 text-lg">
//                 {loginUserId
//                   ? 'No properties found for your account.'
//                   : 'Please log in to view your properties.'}
//               </p>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Overlay Backdrop */}
//       <div
//         className={`
//           fixed inset-0 z-[50] transition-opacity duration-300 ease-in-out
//           ${isOpen ? 'backdrop-blur-[0.1px] bg-black/20 visible opacity-[0.1px]' : 'invisible opacity-0'}
//         `}
//         onClick={() => setIsOpen(false)}
//       ></div>

//       {/* Slide-In Filter Panel */}
//       <div
//         className={`
//         fixed inset-0 z-[60] flex items-start justify-center pt-[20%] md:pt-[7%] 
//         transition-opacity duration-300 ease-in-out
//         ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
//       `}
//       >
//         <div
//           className={`
//           transform transition-transform duration-300
//           ${isOpen ? 'translate-x-0' : 'translate-x-[200px]'}
//         `}
//         >
//           <AdminPropertyFilterCard
//             radioItem={radioItem}
//             propertyTypes={propertyTypes}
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
import Pagination from '@/components/common/Pagination';
import AdminPropertyTable from '@/components/admin-property-components/AdminPropertyTable';
import AdminPropertyFilterCard from '@/components/admin-property-components/AdminPropertyFilterCard';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminProperties } from '@/redux/store/features/admin-property/propertySlice';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/components/customers/useDebounce';
import { getCurrentUser } from '@/utils/permissions';

const LIMIT = 10;

const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearch = useDebounce(searchValue, 500);
  const [currentPage, setCurrentPage] = useState(1);
  const tableHeader = [
    'Image',
    'Property Name',
    'Property Type',
    'Property Category',
    'Link Site',
    'Size',
    'Price',
    'Switch',
    'Date',
    'Action',
  ];
  const router = useRouter();

  // Get current login user
  const [currentLoginUser, setCurrentLoginUser] = useState(null);
  const [loginUserId, setLoginUserId] = useState(null);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentLoginUser(user);
    setLoginUserId(user?.id ?? null);
  }, []);

  const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
  const propertyTypes = ['Constructed House', 'Commercial Shop', 'Flat', 'Plot'];

  const dispatch = useDispatch();
  const { properties = [], pagination = {} } = useSelector((state) => state?.properties || {});
  const { totalItems, totalPages } = pagination;

  console.log('current login user table -> ', currentLoginUser);

  // Role-based filtering and pagination logic
  const isRootUser = currentLoginUser?.name === 'root';
  
  // Filter properties for non-root users
  const filteredProperties = useMemo(() => {
    if (!properties || properties.length === 0) return [];
    
    if (isRootUser) {
      return properties; // Root sees all properties
    }
    
    // For non-root users (staff), filter by created_by
    if (!loginUserId) return [];
    
    return properties.filter((property) => {
      const propCreator = property?.created_by ?? property?.createdBy ?? null;
      return Number(propCreator) === Number(loginUserId);
    });
  }, [properties, loginUserId, isRootUser]);

  console.log('filtered properties -> ', filteredProperties.length);

  // Pagination logic based on user role
  const frontendTotalItems = filteredProperties.length;
  const frontendTotalPages = Math.ceil(frontendTotalItems / LIMIT);

  // For root users: use backend pagination data
  // For non-root users: use frontend pagination data
  const displayTotalItems = isRootUser ? totalItems : frontendTotalItems;
  const displayTotalPages = isRootUser ? totalPages : frontendTotalPages;

  // Get current page data
  const currentPageData = useMemo(() => {
    if (isRootUser) {
      // Root users get data directly from API (backend paginated)
      return properties;
    } else {
      // Non-root users get frontend-paginated data
      const startIndex = (currentPage - 1) * LIMIT;
      const endIndex = startIndex + LIMIT;
      return filteredProperties.slice(startIndex, endIndex);
    }
  }, [properties, filteredProperties, currentPage, isRootUser]);

  // Reset to page 1 when filtered properties change for non-root users
  useEffect(() => {
    if (!isRootUser) {
      setCurrentPage(1);
    }
  }, [filteredProperties, isRootUser]);

  // Fetch properties on mount
  useEffect(() => {
    dispatch(fetchAdminProperties({ page: 1, limit: LIMIT }));
  }, [dispatch]);

  // Handle search with debounce
  useEffect(() => {
    const query = {
      page: 1,
      limit: LIMIT,
      searchValue: debouncedSearch,
    };

    if (debouncedSearch.trim()) {
      query.search = debouncedSearch.trim();
    }

    dispatch(fetchAdminProperties(query));
    setCurrentPage(1);
  }, [debouncedSearch, dispatch]);

  // Handle pagination change based on user role
  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    
    if (isRootUser) {
      // For root users, fetch new page from backend
      const query = {
        page,
        limit: LIMIT,
      };

      if (debouncedSearch.trim()) {
        query.search = debouncedSearch.trim();
      }

      dispatch(fetchAdminProperties(query));
    }
    // For non-root users, no API call needed (frontend pagination only)
  };

  const handleApplyFilters = (filters) => {
    dispatch(fetchAdminProperties({ page: 1, limit: LIMIT, ...filters }));
    setCurrentPage(1);
  };

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        {/* Top Bar */}
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Admin Property List
            </h1>
            {currentLoginUser && (
              <p className="text-sm text-gray-600 mt-1">
                {isRootUser 
                  ? `Showing all properties (Root Access) - Total: ${displayTotalItems} properties`
                  : `Showing your properties only - ${displayTotalItems} properties for ${currentLoginUser?.name}`
                }
              </p>
            )}
          </div>

          <div className="flex gap-[18px] items-center">
            <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-full md:w-[245px] h-[44px]">
              <Image src={MagnifyingIcon} alt="searchIcon" />
              <input
                placeholder="Search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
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
              className="hidden cursor-pointer w-[126px] h-[46px] md:flex items-center justify-center border bg-primary text-white rounded-[12px]"
              onClick={() => router.push('/admin/add-property')}
            >
              Add Property
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="mt-4 flex flex-col h-full justify-between">
          {currentPageData.length > 0 ? (
            <>
              <AdminPropertyTable headers={tableHeader} lists={currentPageData} />
              <div className="flex justify-end mb-5">
                <Pagination
                  currentPage={currentPage}
                  totalPages={displayTotalPages}
                  totalItems={displayTotalItems}
                  onPageChange={handlePageChange}
                />
              </div>
            </>
          ) : (
            <div className="flex justify-center items-center h-64">
              <p className="text-gray-500 text-lg">
                {currentLoginUser
                  ? isRootUser 
                    ? 'No properties found in the system.'
                    : 'No properties found for your account.'
                  : 'Please log in to view properties.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Overlay Backdrop */}
      <div
        className={`
          fixed inset-0 z-[50] transition-opacity duration-300 ease-in-out
          ${isOpen ? 'backdrop-blur-[0.1px] bg-black/20 visible opacity-[0.1px]' : 'invisible opacity-0'}
        `}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Slide-In Filter Panel */}
      <div
        className={`
        fixed inset-0 z-[60] flex items-start justify-center pt-[20%] md:pt-[7%] 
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
          <AdminPropertyFilterCard
            radioItem={radioItem}
            propertyTypes={propertyTypes}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default page;