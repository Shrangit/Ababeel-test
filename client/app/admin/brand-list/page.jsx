// 'use client';
// import React, { useEffect, useState } from 'react';
// import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
// import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
// import Image from 'next/image';
// import Pagination from '@/components/common/Pagination';
// import LocalityTable from '@/components/locality-components/LocalityTable';
// import ConstructionFilterCard from '@/components/construnctionManagment-components/ConstructionFilterCard';
// import { useRouter } from 'next/navigation';
// import AddBrandModal from '@/components/brandModal/AddbrandModal';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchBrands } from '@/redux/store/features/brands/brandSlice';
// import BrandTable from '@/components/brandModal/BrandTable';
// import { useDebounce } from '@/components/customers/useDebounce';
// import { getConstructionItemNames } from '@/redux/store/features/construction/constructionSlice';
// import { getCurrentUser, hasPermission } from '@/utils/permissions';
// import { toast } from 'sonner';

// const LIMIT = 10;

// const page = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isModalOpen, setModalOpen] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentBrand, setCurrentBrand] = useState(null);
//   const [brandId, setBrandId] = useState(null);
//   const tableHeader = ['Logo', 'Brand Name', 'Construction Item', 'Listing Date', 'Action'];
//   const debouncedSearch = useDebounce(searchTerm, 500);
//   const list = ['Service'];
//   const router = useRouter();
//   const dispatch = useDispatch();

//   const radioItem = ['Painting', 'Sanitary', 'Wiring', 'Flooring', 'Kitchen', 'Outdoor'];

//   // Add this permission check after the other state declarations
//   const loginUser = getCurrentUser();
//   const canAddBrand = hasPermission('Add Brand', loginUser);

//   const login_user_id = loginUser ? loginUser.id : null;
//   const role = loginUser ? loginUser.role : null;

//   console.log(login_user_id, role)

//   // Add this click handler function
//   const handleAddBrandClick = () => {
//     if (canAddBrand) {
//       setModalOpen(true);
//     } else {
//       toast.warning('You do not have permission to add brands');
//     }
//   };

//   const { brands, pagination } = useSelector((state) => state.brands);
//   const { itemNames } = useSelector((state) => state.construction);

//   const handleEditClick = (brand) => {
//     setCurrentBrand(brand);
//     setModalOpen(true);
//   };

//   useEffect(() => {
//     dispatch(getConstructionItemNames());
//   }, []);


//   useEffect(() => {
//     dispatch(fetchBrands({ page: 1, limit: LIMIT }));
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

//     dispatch(fetchBrands(query));
//     setCurrentPage(1);
//   }, [debouncedSearch, dispatch]);

//   const handlePageChange = (page = 1) => {
//     setCurrentPage(page);
//     dispatch(fetchBrands({ page, limit: LIMIT }));
//   };

//   const handleApplyFilters = (filters) => {
//     dispatch(fetchBrands({ page: 1, limit: LIMIT, ...filters }));
//   };

//   return (
//     <div className="w-full py-3 px-6">
//       <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
//         <div className="flex justify-between">
//           <div>
//             <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
//               Brand List
//             </h1>
//           </div>

//           <div className="flex gap-[18px] items-center">
//             <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center  md:w-[245px] h-[44px]">
//               <Image src={MagnifyingIcon} alt="searchIcon" />
//               <input
//                 placeholder="Search"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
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
//               className={`whitespace-nowrap flex px-3 w-[100px] md:w-[126px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
//                 canAddBrand
//                   ? 'bg-primary text-white hover:bg-primary-dark'
//                   : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//               }`}
//               onClick={handleAddBrandClick}
//               title={canAddBrand ? 'Add New Brand' : "You don't have permission to add brands"}
//             >
//               Add Brand
//             </div>

            
//             <AddBrandModal
//               disabled={false}
//               isOpen={isModalOpen}
//               // onClose={() => setModalOpen(false)}
//               itemNames={itemNames}
//               onClose={() => {
//                 setModalOpen(false);
//                 setCurrentBrand(null); // Reset after close
//               }}
//               // itemNames={itemNames}
//               brandToEdit={currentBrand}
//               brandId={brandId}
//             />
//           </div>
//         </div>

//         {/* Table */}
//         <div className="mt-4 flex flex-col h-full justify-between">
//           {/* <LocalityTable headers={tableHeader}/>{' '} */}
//           <BrandTable
//             headers={tableHeader}
//             brands={brands}
//             onEditClick={handleEditClick}
//             setBrandId={setBrandId}
//             brandId={brandId}
//           />
//           {/* searchText={debouncedSearch} list={list} loading={loading} */}
//           <div className="flex justify-end mb-5">
//             {list.length > 0 && (
//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={pagination?.totalPages}
//                 onPageChange={handlePageChange}
//                 // limit={limit}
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
//           <ConstructionFilterCard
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
import Pagination from '@/components/common/Pagination';
import LocalityTable from '@/components/locality-components/LocalityTable';
import ConstructionFilterCard from '@/components/construnctionManagment-components/ConstructionFilterCard';
import { useRouter } from 'next/navigation';
import AddBrandModal from '@/components/brandModal/AddbrandModal';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBrands } from '@/redux/store/features/brands/brandSlice';
import BrandTable from '@/components/brandModal/BrandTable';
import { useDebounce } from '@/components/customers/useDebounce';
import { getConstructionItemNames } from '@/redux/store/features/construction/constructionSlice';
import { getCurrentUser, hasPermission } from '@/utils/permissions';
import { toast } from 'sonner';

const LIMIT = 10;

const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentBrand, setCurrentBrand] = useState(null);
  const [brandId, setBrandId] = useState(null);
  const tableHeader = ['Logo', 'Brand Name', 'Construction Item', 'Listing Date', 'Action'];
  const debouncedSearch = useDebounce(searchTerm, 500);
  const list = ['Service'];
  const router = useRouter();
  const dispatch = useDispatch();

  const radioItem = ['Painting', 'Sanitary', 'Wiring', 'Flooring', 'Kitchen', 'Outdoor'];

  // Add this permission check after the other state declarations
  const loginUser = getCurrentUser();
  const canAddBrand = hasPermission('Add Brand', loginUser);

  const login_user_id = loginUser ? loginUser.id : null;
  const role = loginUser ? loginUser.role : null;

  console.log(login_user_id, role)

  // Add this click handler function
  const handleAddBrandClick = () => {
    if (canAddBrand) {
      setModalOpen(true);
    } else {
      toast.warning('You do not have permission to add brands');
    }
  };

  const { brands, pagination } = useSelector((state) => state.brands);
  const { itemNames } = useSelector((state) => state.construction);

  const handleEditClick = (brand) => {
    setCurrentBrand(brand);
    setModalOpen(true);
  };

  useEffect(() => {
    dispatch(getConstructionItemNames());
  }, []);

  // Initial load - add login_user_id and role
  useEffect(() => {
    dispatch(fetchBrands({ 
      page: 1, 
      limit: LIMIT,
      login_user_id,
      role 
    }));
  }, [dispatch, login_user_id, role]);

  // Search effect - add login_user_id and role
  useEffect(() => {
    const query = {
      page: 1,
      limit: LIMIT,
      searchValue: debouncedSearch,
      login_user_id,
      role
    };

    if (debouncedSearch.trim()) {
      query.search = debouncedSearch.trim();
    }

    dispatch(fetchBrands(query));
    setCurrentPage(1);
  }, [debouncedSearch, dispatch, login_user_id, role]);

  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    dispatch(fetchBrands({ 
      page, 
      limit: LIMIT,
      login_user_id,
      role 
    }));
  };

  const handleApplyFilters = (filters) => {
    dispatch(fetchBrands({ 
      page: 1, 
      limit: LIMIT, 
      ...filters,
      login_user_id,
      role 
    }));
  };

 

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Brand List
            </h1>
          </div>

          <div className="flex gap-[18px] items-center">
            <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center  md:w-[245px] h-[44px]">
              <Image src={MagnifyingIcon} alt="searchIcon" />
              <input
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
              className={`whitespace-nowrap flex px-3 w-[100px] md:w-[126px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
                canAddBrand
                  ? 'bg-primary text-white hover:bg-primary-dark'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddBrandClick}
              title={canAddBrand ? 'Add New Brand' : "You don't have permission to add brands"}
            >
              Add Brand
            </div>

            
            <AddBrandModal
              disabled={false}
              isOpen={isModalOpen}
              onClose={() => {
                setModalOpen(false);
                setCurrentBrand(null); // Reset after close
              }}
              itemNames={itemNames}
              brandToEdit={currentBrand}
              brandId={brandId}
            />
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <BrandTable
            headers={tableHeader}
            brands={brands}
            onEditClick={handleEditClick}
            setBrandId={setBrandId}
            brandId={brandId}
          />
          <div className="flex justify-end mb-5">
            {list.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={pagination?.totalPages}
                onPageChange={handlePageChange}
                totalItems={pagination?.totalItems}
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
          <ConstructionFilterCard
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