'use client';
import React, { useEffect, useState } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@/components/common/Pagination';
import { useDebounce } from '@/components/customers/useDebounce';
import EngineeringTable from '@/components/engineering-components/EngineeringTable';
import EngineeringFilterCard from '@/components/engineering-components/EngineeringFilterCard';
import { useRouter } from 'next/navigation';
import { fetchAllEngineers } from '@/redux/store/features/engineers/engineerSlice';
import { getCurrentUser, hasPermission } from '@/utils/permissions'; // Import utility functions
import { toast } from 'sonner';

const LIMIT = 10;

function page() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearch = useDebounce(searchValue, 500);
  const tableHeader = [
    'Image',
    'Engineer Name ',
    'Specialization',
    'Location',
    'Experience',
    'Contact',
    'Status',
    'Action',
  ];
  const [filters, setFilters] = useState({
    status: 'All',
    specialization: 'All',
    orderBy: 'Newest',
  });

  const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
  const Specialization = ['All', 'Civil', 'Architecture', 'Interior Designer', 'Lawyer'];
  const [currentPage, setCurrentPage] = useState(1);

  const { engineers, loading, totalItems, totalPages } = useSelector((state) => state.engineers);

  console.log('ALL ENGINEER -> ', engineers);
  const currentLoginUser = getCurrentUser();
  console.log('current login user -> ', currentLoginUser);

  const dispatch = useDispatch();

  // Permission check
  const loginUser = getCurrentUser();
  const canAddEngineer = hasPermission('Add Engineer', loginUser);

  const handleAddEngineerClick = () => {
    if (canAddEngineer) {
      router.push('/admin/add-engineering');
    } else {
      toast.warning('You do not have permission to add engineers');
    }
  };

  // useEffect(() => {
  //   dispatch(
  //     fetchAllEngineers({
  //       page: currentPage,
  //       limit: LIMIT,
  //       searchValue: debouncedSearch,
  //       ...filters,
  //     })
  //   );
  // }, [filters, debouncedSearch, currentPage]);

  useEffect(() => {
    if (!currentLoginUser?.id) return;

    dispatch(
      fetchAllEngineers({
        page: currentPage,
        limit: LIMIT,
        searchValue: debouncedSearch,
        ...filters,
        login_user_id: currentLoginUser.id, // 🔹 ADD THIS
      })
    );
  }, [filters, debouncedSearch, currentPage, currentLoginUser?.id]);

  const handleApplyFilters = (appliedFilters) => {
    setFilters(appliedFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
  };

  return (
    <div className="py-2 pl-8 pr-2 w-full overflow-x-hidden">
      <div className="mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Engineer List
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
              className={`hidden w-[140px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
                canAddEngineer
                  ? 'bg-primary text-white hover:bg-primary-dark'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddEngineerClick}
              title={
                canAddEngineer ? 'Add New Engineer' : "You don't have permission to add engineers"
              }
            >
              Add Engineer
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <EngineeringTable headers={tableHeader} engineers={engineers} loading={loading} />
          <div className="flex justify-end mb-5">
            {engineers?.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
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
          <EngineeringFilterCard
            radioItem={radioItem}
            Specialization={Specialization}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
}

export default page;
