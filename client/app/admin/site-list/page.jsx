// 'use client';
// import React, { useEffect, useState } from 'react';
// import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
// import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
// import Image from 'next/image';
// import { useDispatch, useSelector } from 'react-redux';
// import Pagination from '@/components/common/Pagination';
// import SiteTable from '@/components/site-components/SiteTable';
// import SiteFilterCard from '@/components/site-components/SiteFilterCard';
// import { getAllSites } from '@/redux/store/features/sites/siteSlice';
// import { useRouter } from 'next/navigation';
// import { useDebounce } from '@/components/customers/useDebounce';
// import { getCurrentUser, hasPermission } from '@/utils/permissions';
// import { toast } from 'sonner';

// const LIMIT = 10;

// const page = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const tableHeader = [
//     'Image',
//     'Site Name',
//     'Site Type',
//     'Site Status',
//     'Locality Link',
//     'Country',
//     'Listing Date',
//     'Switch',
//     'Action',
//   ];
//   const [currentPage, setCurrentPage] = useState(1);
//   const siteTypes = ['All', 'House', 'Commercial Shop', 'Flat', 'Plot'];
//   const siteStatus = ['All', 'Complete', 'Upcoming', 'Ongoing'];
//   const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
//   const [searchValue, setSearchValue] = useState('');
//   // Store filter state
//   const [filters, setFilters] = useState({
//     isActive: null,
//     dateFrom: '',
//     dateTo: '',
//     orderBy: '',
//     siteTypes: ['All'],
//     siteStatus: ['All'],
//     searchValue: '',
//   });
//   const router = useRouter();

//   const dispatch = useDispatch();
//   const debouncedSearch = useDebounce(searchValue, 500);
//   const { allSites, pagination } = useSelector((state) => state?.site);
//   const { totalItems, totalPages } = pagination;

//   console.log("all sites -> ",allSites)

//     const loginUser = getCurrentUser(); // Use utility function
//     const canAddSite = hasPermission('Add Site', loginUser); // Use utility function
//     console.log('Login user in site -> ', loginUser)

//     const handleAddSiteClick = () => {
//       if (canAddSite) {
//         router.push('/admin/add-site');
//       }else{
//         toast.warning('You do not have permission to add site');
//       }
//     };

//   useEffect(() => {
//     const cleanedFilters = {
//       ...filters,
//       page: currentPage,
//       limit: LIMIT,
//       siteTypes:
//         filters.siteTypes?.includes('All') || !filters.siteTypes?.length
//           ? undefined
//           : filters.siteTypes.join(','),
//       siteStatus:
//         filters.siteStatus?.includes('All') || !filters.siteStatus?.length
//           ? undefined
//           : filters.siteStatus.join(','),
//       searchValue: debouncedSearch,
//     };

//     dispatch(getAllSites(cleanedFilters));
//   }, [filters, currentPage, debouncedSearch]);

//   const handlePageChange = (page = 1) => {
//     setCurrentPage(page);
//     dispatch(getAllSites({ page, limit: LIMIT }));
//   };

//   const handleApplyFilters = (newFilters) => {
//     setFilters((prev) => ({
//       ...prev,
//       ...newFilters,
//     }));
//     setCurrentPage(1); // Reset page to 1 on new filters
//   };

//   return (
//     <div className="w-full py-3 px-6">
//       <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
//         <div className="flex justify-between">
//           <div>
//             <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
//               Site List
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

//              <div
//               className={`hidden w-[126px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
//                 canAddSite
//                   ? 'bg-primary text-white'
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//               }`}
//               onClick={handleAddSiteClick}
//               title={canAddSite ? "Add New Site" : "You don't have permission to add sites"}
//             >
//               Add site
//             </div>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="mt-4 flex flex-col h-full justify-between">
//           <SiteTable headers={tableHeader} siteData={allSites} />{' '}
//           {/* searchText={debouncedSearch} list={list} loading={loading} */}
//           <div className="flex justify-end mb-5">
//             {allSites?.length > 0 && (
//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={handlePageChange}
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
//             fixed inset-0 z-[60] flex items-start justify-center pt-[1%]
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
//           <SiteFilterCard
//             radioItem={radioItem}
//             siteTypes={siteTypes}
//             siteStatus={siteStatus}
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
import SiteTable from '@/components/site-components/SiteTable';
import SiteFilterCard from '@/components/site-components/SiteFilterCard';
import { getAllSites } from '@/redux/store/features/sites/siteSlice';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/components/customers/useDebounce';
import { getCurrentUser, hasPermission } from '@/utils/permissions';
import { toast } from 'sonner';

const CLIENT_PAGE_SIZE = 10; // frontend pagination size for STAFF

const Page = () => {
  const [isOpen, setIsOpen] = useState(false);

  const tableHeader = [
    'Image',
    'Site Name',
    'Site Type',
    'Site Status',
    'Locality Link',
    'Country',
    'Listing Date',
    'Switch',
    'Action',
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const siteTypes = ['All', 'House', 'Commercial Shop', 'Flat', 'Plot'];
  const siteStatus = ['All', 'Complete', 'Upcoming', 'Ongoing'];
  const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
  const [searchValue, setSearchValue] = useState('');

  // Store filter state
  const [filters, setFilters] = useState({
    isActive: null,
    dateFrom: '',
    dateTo: '',
    orderBy: '',
    siteTypes: ['All'],
    siteStatus: ['All'],
    searchValue: '',
  });

  const router = useRouter();
  const dispatch = useDispatch();
  const debouncedSearch = useDebounce(searchValue, 500);
  const { allSites, pagination } = useSelector((state) => state?.site);
  const { totalItems, totalPages } = pagination || {};

  const loginUser = getCurrentUser(); // Use utility function
  const userRole = loginUser?.role;
  const isRoot = userRole === 'ROOT';
  const isStaff = userRole === 'STAFF';

  const canAddSite = hasPermission('Add Site', loginUser); // Use utility function

  const handleAddSiteClick = () => {
    if (canAddSite) {
      router.push('/admin/add-site');
    } else {
      toast.warning('You do not have permission to add site');
    }
  };

  // Decide limit based on role
  const LIMIT = isRoot ? 10 : 1000000;

  useEffect(() => {
    const cleanedFilters = {
      ...filters,
      // server page:
      page: isRoot ? currentPage : 1, // STAFF always page 1 (we paginate on frontend)
      limit: LIMIT,
      siteTypes:
        filters.siteTypes?.includes('All') || !filters.siteTypes?.length
          ? undefined
          : filters.siteTypes.join(','),
      siteStatus:
        filters.siteStatus?.includes('All') || !filters.siteStatus?.length
          ? undefined
          : filters.siteStatus.join(','),
      searchValue: debouncedSearch,
    };

    dispatch(getAllSites(cleanedFilters));
  }, [
    dispatch,
    filters,
    debouncedSearch,
    isRoot ? currentPage : 1, // currentPage only affects ROOT fetch
    LIMIT,
    isRoot,
  ]);

  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    // No direct dispatch here — useEffect will handle ROOT;
    // STAFF will only change frontend page.
  };

  const handleApplyFilters = (newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
    setCurrentPage(1); // Reset page to 1 on new filters
  };

  // ---------- STAFF filtering + frontend pagination ----------
  // If STAFF -> only show sites created by this user
  const staffFilteredSites = isStaff
    ? (allSites || []).filter((site) => site.created_by === loginUser?.id)
    : allSites || [];

  // For STAFF: frontend pagination on filtered list
  const clientTotalItems = isStaff ? staffFilteredSites.length : totalItems;
  const clientTotalPages = isStaff
    ? Math.max(1, Math.ceil(staffFilteredSites.length / CLIENT_PAGE_SIZE))
    : totalPages;

  const paginatedSites = isStaff
    ? staffFilteredSites.slice(
        (currentPage - 1) * CLIENT_PAGE_SIZE,
        currentPage * CLIENT_PAGE_SIZE
      )
    : allSites || [];

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Site List
            </h1>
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
              className={`hidden w-[126px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
                canAddSite
                  ? 'bg-primary text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddSiteClick}
              title={
                canAddSite
                  ? 'Add New Site'
                  : "You don't have permission to add sites"
              }
            >
              Add site
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <SiteTable headers={tableHeader} siteData={paginatedSites} />
          <div className="flex justify-end mb-5">
            {paginatedSites?.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={clientTotalPages}
                onPageChange={handlePageChange}
                totalItems={clientTotalItems}
              />
            )}
          </div>
        </div>
      </div>

      <div
        className={`
          fixed inset-0 z-[50] transition-opacity duration-300 ease-in-out
          ${
            isOpen
              ? 'backdrop-blur-[0.1px] bg-black/20 visible opacity-[0.1px]'
              : 'invisible opacity-0'
          }
        `}
        onClick={() => setIsOpen(false)}
      ></div>

      <div
        className={`
            fixed inset-0 z-[60] flex items-start justify-center pt-[1%]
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
          <SiteFilterCard
            radioItem={radioItem}
            siteTypes={siteTypes}
            siteStatus={siteStatus}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;


