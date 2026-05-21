// 'use client';
// import React, { useEffect, useState } from 'react';
// import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
// import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
// import Image from 'next/image';
// import Pagination from '@/components/common/Pagination';
// import CategoryTable from '@/components/category-components/CategoryListTable';
// import CategoryFilterCard from '@/components/category-components/CategoryFilterCard';
// import CategoryModal from '../../../components/category-components/AddCategory';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchCategories } from '@/redux/store/features/category/categorySlice';
// import { useDebounce } from '@/components/customers/useDebounce';
// import { getCurrentUser, hasPermission } from '@/utils/permissions'; // Import utility functions
// import { toast } from 'sonner';

// const LIMIT = 10;
// const page = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isModalOpen, setModalOpen] = useState(false);
//   const [searchValue, setSearchValue] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const debouncedSearch = useDebounce(searchValue, 500);
//   const dispatch = useDispatch();

//   const { categories, pagination } = useSelector((state) => state.category);


//   const { totalItems, totalPages } = pagination;

//   const tableHeader = ['Category Title', 'Listing Date', 'Action'];

//   // Permission check
//   const loginUser = getCurrentUser();
//   const canAddCategory = hasPermission('Add Category', loginUser);

//   const login_user_id = loginUser ? loginUser.id : null;
//   const role = loginUser ? loginUser.role : null;
//   console.log('role ', role)

//   const handleAddCategoryClick = () => {
//     if (canAddCategory) {
//       setModalOpen(true);
//     } else {
//       toast.warning('You do not have permission to add categories');
//     }
//   };

//   useEffect(() => {
//     dispatch(fetchCategories({ limit: LIMIT, page: 1 }));
//   }, []);

//   useEffect(() => {
//     const query = {
//       page: 1,
//       limit: LIMIT,
//       searchValue: debouncedSearch,
//     };

//     if (debouncedSearch.trim()) {
//       query.search = debouncedSearch.trim();
//     }

//     dispatch(fetchCategories(query));
//     setCurrentPage(1);
//   }, [debouncedSearch, dispatch]);

//   const handlePageChange = (page = 1) => {
//     setCurrentPage(page);
//     dispatch(fetchCategories({ page, limit: LIMIT }));
//   };

//   const list = ['Service'];
//   const handleApplyFilters = (filters) => {
//     dispatch(fetchCategories({ page: 1, limit: LIMIT, ...filters }));
//   };

//   return (
//     <div className="w-full py-3 px-6">
//       <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
//         <div className="flex justify-between">
//           <div>
//             <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
//               Category List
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
//                 canAddCategory 
//                   ? 'bg-primary text-white hover:bg-primary-dark' 
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//               }`}
//               onClick={handleAddCategoryClick}
//               title={canAddCategory ? "Add New Category" : "You don't have permission to add categories"}
//             >
//               Add Category
//             </div>
//             <CategoryModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
//           </div>
//         </div>

//         {/* Table */}
//         <div className="mt-4 flex flex-col h-full justify-between">
//           <CategoryTable headers={tableHeader} categories={categories} />
//           <div className="flex justify-end mb-5">
//             {list.length > 0 && (
//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={handlePageChange}
//                 limit={LIMIT}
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
//           <CategoryFilterCard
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
import Pagination from '@/components/common/Pagination';
import CategoryTable from '@/components/category-components/CategoryListTable';
import CategoryFilterCard from '@/components/category-components/CategoryFilterCard';
import CategoryModal from '../../../components/category-components/AddCategory';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '@/redux/store/features/category/categorySlice';
import { useDebounce } from '@/components/customers/useDebounce';
import { getCurrentUser, hasPermission } from '@/utils/permissions'; // Import utility functions
import { toast } from 'sonner';

const LIMIT = 10;
const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const debouncedSearch = useDebounce(searchValue, 500);
  const dispatch = useDispatch();

  const { categories, pagination } = useSelector((state) => state.category);
  const { totalItems, totalPages } = pagination;

  const tableHeader = ['Category Title', 'Listing Date', 'Action'];

  // Permission check and user info
  const loginUser = getCurrentUser();
  const canAddCategory = hasPermission('Add Category', loginUser);

  // 🔹 Get user info for filtering
  const login_user_id = loginUser ? loginUser.id : null;
  const role = loginUser ? loginUser.role : null;
  
  console.log('User Role:', role, 'User ID:', login_user_id);

  const handleAddCategoryClick = () => {
    if (canAddCategory) {
      setModalOpen(true);
    } else {
      toast.warning('You do not have permission to add categories');
    }
  };

  // 🔹 Initial fetch with login_user_id and role
  useEffect(() => {
    const params = {
      limit: LIMIT,
      page: 1,
    };
    
    // 🔹 Add user info to params if available
    if (login_user_id && role) {
      params.login_user_id = login_user_id;
      params.role = role;
    }
    
    dispatch(fetchCategories(params));
  }, [dispatch, login_user_id, role]); // Add dependencies

  // 🔹 Search with login_user_id and role
  useEffect(() => {
    const query = {
      page: 1,
      limit: LIMIT,
      searchValue: debouncedSearch,
    };
    
    // 🔹 Add user info to query if available
    if (login_user_id && role) {
      query.login_user_id = login_user_id;
      query.role = role;
    }

    if (debouncedSearch.trim()) {
      query.search = debouncedSearch.trim();
    }

    dispatch(fetchCategories(query));
    setCurrentPage(1);
  }, [debouncedSearch, dispatch, login_user_id, role]); // Add dependencies

  // 🔹 Page change with login_user_id and role
  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    const params = {
      page,
      limit: LIMIT,
    };
    
    // 🔹 Add user info to params
    if (login_user_id && role) {
      params.login_user_id = login_user_id;
      params.role = role;
    }
    
    dispatch(fetchCategories(params));
  };

  // 🔹 Filter apply with login_user_id and role
  const handleApplyFilters = (filters) => {
    const params = {
      page: 1,
      limit: LIMIT,
      ...filters,
    };
    
    // 🔹 Add user info to params
    if (login_user_id && role) {
      params.login_user_id = login_user_id;
      params.role = role;
    }
    
    dispatch(fetchCategories(params));
  };

  const list = ['Service'];

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Category List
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
                canAddCategory 
                  ? 'bg-primary text-white hover:bg-primary-dark' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddCategoryClick}
              title={canAddCategory ? "Add New Category" : "You don't have permission to add categories"}
            >
              Add Category
            </div>
            <CategoryModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <CategoryTable headers={tableHeader} categories={categories} />
          <div className="flex justify-end mb-5">
            {list.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                limit={LIMIT}
                totalItems={totalItems}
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
            fixed inset-0 z-[60] flex items-start justify-center pt-[4%]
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
          <CategoryFilterCard
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default page;