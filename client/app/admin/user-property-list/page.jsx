'use client';
import React, { useEffect, useState } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import Pagination from '@/components/common/Pagination';
import { useDebounce } from '@/components/customers/useDebounce';
import UserPropertyTable from '@/components/user-property-components/UserPropertyTable';
import UserPropertyFilterCard from '@/components/user-property-components/UserPropertyFilterCard';
import { useDispatch, useSelector } from 'react-redux';
import { getAllUserProperties } from '@/redux/store/features/user-property/userPropertySlice';
import { useRouter } from 'next/navigation';

const LIMIT = 10;

const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearch = useDebounce(searchValue, 500);
  const dispatch = useDispatch();
  const router = useRouter();
  const tableHeader = [
    'Image',
    'Property Name',
    'Property Type',
    'Property Category',
    'Link Site',
    'Size',
    'Price',
    'Sell',
    'Date',
    'Action',
  ];
  const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
  const propertyTypes = ['All', 'Constructed House', 'Commercial Shop', 'Flat', 'Plot'];

  const { properties, pagination, loading } = useSelector((state) => state?.userProperty);


  const list = properties;

  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    dispatch(getAllUserProperties({page, limit: LIMIT }));
  };

  useEffect(() => {
    dispatch(getAllUserProperties({ page: 1, limit: LIMIT, searchValue: debouncedSearch }));
  }, [dispatch, currentPage, debouncedSearch]);

  const handleApplyFilters = (filters) => {
    dispatch(getAllUserProperties({ page: 1, limit: LIMIT, ...filters }));
  };

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              User Property List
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

            {/* <div
              className="hidden w-[126px] h-[46px] md:flex items-center justify-center
             border bg-primary text-white rounded-[12px] cursor-pointer"
              onClick={() => router.push('/admin/add-property')}
            >
              Add Property
            </div> */}
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <UserPropertyTable headers={tableHeader} lists={properties} loading={loading}/>{' '}
          {/* searchText={debouncedSearch} list={list} loading={loading} */}
          <div className="flex justify-end mb-5">
            {list.length > 0 && (
              <Pagination
                currentPage={pagination?.currentPage}
                totalPages={pagination?.totalPages}
                onPageChange={handlePageChange}
                // limit={limit}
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
          fixed top-[5%] right-0 h-full z-[60] transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-[2.5%] md:-translate-x-[30%] lg:-translate-x-[78%] xl:-translate-x-[78%]' : 'translate-x-full'}
        `}
      >
        <div className="h-full flex items-center pr-[40px]">
          <UserPropertyFilterCard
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
