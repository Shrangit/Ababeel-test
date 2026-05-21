

'use client';
import React, { useEffect, useState } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@/components/common/Pagination';
import { useDebounce } from '@/components/customers/useDebounce';
import StaffTable from '@/components/staff-component/StaffTable';
import StaffFilterCard from '@/components/staff-component/StaffFilterCard';
import { useRouter } from 'next/navigation';
import { clearSingleStaff, fetchStaffList } from '@/redux/store/features/staff/staffSlice';
import { getCurrentUser, hasPermission } from '@/utils/permissions'; // Import utility functions
import { toast } from 'sonner';

const LIMIT = 10;

const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  const tableHeader = ['Image', 'Name', 'Email', 'Listing Date', 'Switch', 'Action'];

  const loginUser = getCurrentUser();
  const canAddStaff = hasPermission('Add Staff', loginUser);

  const handleAddStaffClick = () => {
    if (canAddStaff) {
      dispatch(clearSingleStaff());
      router.push('/admin/add-staff');
    } else {
      toast.warning('You do not have permission to add staff');
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();

  const { staffList, loading, pagination } = useSelector((state) => state.staff);

  useEffect(() => {
    dispatch(fetchStaffList({ page: 1, limit: LIMIT }));
  }, [dispatch]);

  const handleApplyFilters = (filters) => {
    const query = {
      page: 1,
      limit: LIMIT,
    };

    if (filters.isActive !== null && filters.isActive !== undefined) {
      query.is_active = filters.isActive;
    }

    if (filters.dateFrom) {
      query.from = filters.dateFrom;
    }

    if (filters.dateTo) {
      query.to = filters.dateTo;
    }

    setCurrentPage(1);
    dispatch(fetchStaffList(query));
  };

  useEffect(() => {
    const query = {
      page: 1,
      limit: LIMIT,
    };

    if (debouncedSearch.trim()) {
      query.search = debouncedSearch.trim();
    }

    dispatch(fetchStaffList(query));
    setCurrentPage(1);
  }, [debouncedSearch, dispatch]);

  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    dispatch(fetchStaffList({ page, limit: LIMIT }));
  };

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Staff List
            </h1>
          </div>

          <div className="flex gap-[18px] items-center">
            <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-full md:w-[245px] h-[44px]">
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
              className={`hidden w-[126px] h-[46px] md:flex items-center justify-center border rounded-[12px] cursor-pointer ${
                canAddStaff 
                  ? 'bg-primary text-white hover:bg-primary-dark' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddStaffClick}
              title={canAddStaff ? "Add New Staff" : "You don't have permission to add staff"}
            >
              Add Staff
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <StaffTable headers={tableHeader} staffs={staffList} loading={loading} />
          <div className="flex justify-end mb-5">
            {staffList?.length > 0 && (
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
            fixed inset-0 z-[60] flex items-start justify-center pt-[13%]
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
          <StaffFilterCard
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default page;