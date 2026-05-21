

// 'use client';
// import React, { useEffect, useState } from 'react';
// import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
// import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
// import Image from 'next/image';
// import { useDispatch, useSelector } from 'react-redux';
// import Pagination from '@/components/common/Pagination';
// import TestimonialTable from '@/components/testimonial-component/testimonialTable';
// import { useRouter } from 'next/navigation';
// import TestimonialFilterCArd from '@/components/testimonial-component/testimonialDilterCard';
// import { clearSingleTestimonial, fetchTestimonials } from '@/redux/store/features/testimonial/testimonialSlice';
// import { useDebounce } from '@/components/customers/useDebounce';
// import { getCurrentUser, hasPermission } from '@/utils/permissions'; // Import utility functions
// import { toast } from 'sonner';

// const LIMIT = 10;

// function page() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [searchValue, setSearchValue] = useState('');
//   const router = useRouter();
//   const debouncedSearch = useDebounce(searchValue, 500);

//   const tableHeader = [
//     'Image',
//     'Client Name',
//     'Link Property',
//     'Rating',
//     'Listing Date',
//     'Switch',
//     'Action',
//   ];

//   const stars = ['All', '1 Star', '2 Star', '3 Star', '4 Star', '5 Star'];
//   const [currentPage, setCurrentPage] = useState(1);
//   const dispatch = useDispatch();

//   const { testimonials, loading, pagination } = useSelector((state) => state.testimonial);

//   // Permission check
//   const loginUser = getCurrentUser();
//   const canAddTestimonial = hasPermission('Add Testimonial', loginUser);

//   const handleAddTestimonialClick = () => {
//     if (canAddTestimonial) {
//       dispatch(clearSingleTestimonial());
//       router.push('/admin/add-testimonial');
//     } else {
//       toast.warning('You do not have permission to add testimonials');
//     }
//   };

//   useEffect(() => {
//     dispatch(fetchTestimonials({ page: currentPage, limit: LIMIT, searchValue: debouncedSearch }));
//   }, [dispatch, currentPage, debouncedSearch]);

//   const handleApplyFilters = (filters) => {    
//     dispatch(fetchTestimonials({ page: 1, limit: LIMIT, ...filters }));
//   };

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//     fetchTestimonials({ page: currentPage, limit: LIMIT });
//   };

//   return (
//     <div className="py-2 pl-6 pr-6 w-full overflow-x-hidden">
//       <div className="mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
//         <div className="flex justify-between">
//           <div>
//             <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
//               List Testimonial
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
//               className={`hidden w-[150px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
//                 canAddTestimonial 
//                   ? 'bg-primary text-white hover:bg-primary-dark' 
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//               }`}
//               onClick={handleAddTestimonialClick}
//               title={canAddTestimonial ? "Add New Testimonial" : "You don't have permission to add testimonials"}
//             >
//               Add Testimonial
//             </div>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="mt-4 flex flex-col h-full justify-between">
//           <TestimonialTable
//             headers={tableHeader}
//             testimonials={testimonials}
//             loading={loading}
//           />
//           <div className="flex justify-end mb-5">
//             {testimonials?.length > 0 && (
//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={pagination?.totalPages || 1}
//                 onPageChange={handlePageChange}
//                 totalItems={pagination?.totalItems || 0}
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
//             fixed inset-0 z-[60] flex items-start justify-center pt-[5%]
//             transition-opacity duration-300 ease-in-out
//             ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
//           `}
//       >
//         <div
//           className={`
//               transform transition-transform duration-200 
//               ${isOpen ? 'translate-x-0' : 'translate-x-[200px]'}
//             `}
//         >
//           <TestimonialFilterCArd
//             stars={stars}
//             onClose={() => setIsOpen(false)}
//             onApplyFilters={handleApplyFilters}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default page;

'use client';
import React, { useEffect, useState } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@/components/common/Pagination';
import TestimonialTable from '@/components/testimonial-component/testimonialTable';
import { useRouter } from 'next/navigation';
import TestimonialFilterCArd from '@/components/testimonial-component/testimonialDilterCard';
import {
  clearSingleTestimonial,
  fetchTestimonials,
} from '@/redux/store/features/testimonial/testimonialSlice';
import { useDebounce } from '@/components/customers/useDebounce';
import { getCurrentUser, hasPermission } from '@/utils/permissions';
import { toast } from 'sonner';

const CLIENT_PAGE_SIZE = 10; // frontend pagination size for STAFF

function Page() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const router = useRouter();
  const dispatch = useDispatch();
  const debouncedSearch = useDebounce(searchValue, 500);

  const tableHeader = [
    'Image',
    'Client Name',
    'Link Property',
    'Rating',
    'Listing Date',
    'Switch',
    'Action',
  ];

  const stars = ['All', '1 Star', '2 Star', '3 Star', '4 Star', '5 Star'];

  const { testimonials, loading, pagination } = useSelector(
    (state) => state.testimonial
  );

  // Permission + role check
  const loginUser = getCurrentUser();
  const userRole = loginUser?.role;
  const isRoot = userRole === 'ROOT';
  const isStaff = userRole === 'STAFF';

  const canAddTestimonial = hasPermission('Add Testimonial', loginUser);

  // Filters state (for filter card)
  const [filters, setFilters] = useState({
    stars: 'All',
  });

  const handleAddTestimonialClick = () => {
    if (canAddTestimonial) {
      dispatch(clearSingleTestimonial());
      router.push('/admin/add-testimonial');
    } else {
      toast.warning('You do not have permission to add testimonials');
    }
  };

  // Decide limit based on role
  const LIMIT = isRoot ? 10 : 1000000;

  useEffect(() => {
    const payload= {
      page: isRoot ? currentPage : 1, // STAFF: always 1, frontend pagination karega
      limit: LIMIT,
      searchValue: debouncedSearch,
      ...filters,
    };

    dispatch(fetchTestimonials(payload));
  }, [
    dispatch,
    debouncedSearch,
    isRoot ? currentPage : 1,
    LIMIT,
    filters,
    isRoot,
  ]);

  const handleApplyFilters = (newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // ROOT ke liye useEffect dubara API call karega,
    // STAFF ke liye sirf frontend pagination change hoga.
  };

  // ------------ STAFF filtering + frontend pagination ------------
  const staffFilteredTestimonials = isStaff
    ? (testimonials || []).filter(
        (item) => item.created_by === loginUser?.id
      )
    : testimonials || [];

  const clientTotalItems = isStaff
    ? staffFilteredTestimonials.length
    : pagination?.totalItems || 0;

  const clientTotalPages = isStaff
    ? Math.max(
        1,
        Math.ceil(staffFilteredTestimonials.length / CLIENT_PAGE_SIZE)
      )
    : pagination?.totalPages || 1;

  const paginatedTestimonials = isStaff
    ? staffFilteredTestimonials.slice(
        (currentPage - 1) * CLIENT_PAGE_SIZE,
        currentPage * CLIENT_PAGE_SIZE
      )
    : testimonials || [];

  return (
    <div className="py-2 pl-6 pr-6 w-full overflow-x-hidden">
      <div className="mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              List Testimonial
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
              className={`hidden w-[150px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
                canAddTestimonial
                  ? 'bg-primary text-white hover:bg-primary-dark'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddTestimonialClick}
              title={
                canAddTestimonial
                  ? 'Add New Testimonial'
                  : "You don't have permission to add testimonials"
              }
            >
              Add Testimonial
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <TestimonialTable
            headers={tableHeader}
            testimonials={paginatedTestimonials}
            loading={loading}
          />
          <div className="flex justify-end mb-5">
            {paginatedTestimonials?.length > 0 && (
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

      {/* Backdrop */}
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

      {/* Filter Card */}
      <div
        className={`
            fixed inset-0 z-[60] flex items-start justify-center pt-[5%]
            transition-opacity duration-300 ease-in-out
            ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}
      >
        <div
          className={`
              transform transition-transform duration-200 
              ${isOpen ? 'translate-x-0' : 'translate-x-[200px]'}
            `}
        >
          <TestimonialFilterCArd
            stars={stars}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
}

export default Page;
