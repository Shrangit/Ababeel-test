'use client';
import React, { useState, useEffect } from 'react';
import MagnifyingIcon from '../../public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '../../public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import CustomerTable from '@/components/customers/CustomerTable';
import CustomerFilterCard from '@/components/customers/CustomerFilterCard';
import { fetchCustomers, filterCustomers } from '@/redux/store/features/customers/customersSlice';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@/components/common/Pagination';
import { useDebounce } from '@/components/customers/useDebounce';

const Page = () => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const { list, loading, currentPage, totalPages, totalItems, limit } = useSelector(
    (state) => state?.customers
  );

  const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];
  const tableHeader = ['S No.', 'Username', 'Phone No.', 'Email', 'Date', 'Switch', 'Action'];

  const debouncedSearch = useDebounce(searchText, 1000);

  useEffect(() => {
    if (!debouncedSearch) {
      dispatch(fetchCustomers(currentPage));
    } else {
      dispatch(filterCustomers({ username: debouncedSearch, page: currentPage, limit }));
    }
  }, [debouncedSearch, currentPage, limit, dispatch]);

  const handleApplyFilters = (filters) => {
    dispatch(filterCustomers({ ...filters, page: 1, limit }));
  };

  const handlePageChange = (page) => {
    if (!debouncedSearch) {
      dispatch(fetchCustomers(page));
    } else {
      dispatch(filterCustomers({ username: debouncedSearch, page, limit }));
    }
  };

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1
              className="text-black text-[24px] md:text-[32px] font-[600] leading-none
              tracking-[-0.32px] whitespace-nowrap hidden md:block"
            >
              All Customers
            </h1>
            {/* <span
              className="hidden md:block lg:block xl:block 2xl:block text-[16px] text-[#64A023]
              text-justify"
            >
              All members
            </span> */}
          </div>

          <div className="flex gap-[18px]">
            <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-full md:w-[245px] h-[44px]">
              <Image src={MagnifyingIcon} alt="searchIcon" />
              <input
                placeholder="Search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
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
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <CustomerTable
            headers={tableHeader}
            searchText={debouncedSearch}
            list={list}
            loading={loading}
          />
          <div className="flex justify-end mb-5">
            {list?.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                limit={limit}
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
                  fixed inset-0 z-[60] flex items-start justify-center pt-[40%] md:pt-[10%] 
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
          <CustomerFilterCard
            radioItem={radioItem}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;
