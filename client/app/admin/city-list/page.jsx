

'use client';
import React, { useState, useEffect } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@/components/common/Pagination';
import { useDebounce } from '@/components/customers/useDebounce';
import CityTable from '@/components/city-components/CityTable';
import CityFilterCard from '@/components/city-components/CityFilterCard';
import { useRouter } from 'next/navigation';
import { getAllCities } from '@/redux/store/features/city/citySlices';
import { hasPermission, getCurrentUser } from '@/utils/permissions';
import { toast } from 'sonner';

const LIMIT = 10;

const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const tableHeader = [
    'Image',
    'City Name',
    'Country',
    'City Type',
    'Listing Date',
    'Switch',
    'Action',
  ];

  const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
  const cityTypes = ['All', 'Tier 1', 'Tier 2', 'Tier 3', 'Tier 4'];
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(LIMIT);
  const dispatch = useDispatch();
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearch = useDebounce(searchValue, 500); // debounce search input

  const { cities, loading } = useSelector((state) => state.city);
  const { data } = cities || {};
  const pagination = cities?.pagination;

  const loginUser = getCurrentUser();
  const canAddCity = hasPermission('Add City', loginUser);

  // Fetch cities when component mounts and whenever page / debouncedSearch changes
  useEffect(() => {
    dispatch(
      getAllCities({
        page: currentPage,
        limit: limit || LIMIT,
        searchValue: debouncedSearch || '',
        login_user_id: loginUser?.id,
      })
    );
  }, [dispatch, currentPage, limit, debouncedSearch, loginUser?.id]);

  const handleAddCityClick = () => {
    if (canAddCity) {
      router.push('/admin/add-city');
    } else {
      toast.warning('You do not have permission to add city');
    }
  };

  const handleApplyFilters = (filters) => {
    // example: if filters change you might want to reset to page 1
    setCurrentPage(1);
    // include filter fields in the dispatch above (or add local state + include in deps)
  };

  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    // no need to dispatch here because useEffect will run when currentPage changes
  };

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              City List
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
                canAddCity
                  ? 'bg-primary text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleAddCityClick}
              title={canAddCity ? "Add New City" : "You don't have permission to add cities"}
            >
              Add City
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <CityTable
            headers={tableHeader}
            cities={data}
            limit={limit}
            loading={loading}
            page={currentPage}
            searchValue={searchValue}
          />
          <div className="flex justify-end mb-5">
            {/* render pagination based on actual data/pagination, not placeholder */}
            {pagination?.totalItems > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={pagination?.totalPages}
                onPageChange={handlePageChange}
                limit={limit}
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
          <CityFilterCard
            radioItem={radioItem}
            cityTypes={cityTypes}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
