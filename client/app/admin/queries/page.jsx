'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Table from '@/components/common/Table';
import FilterCard from '@/components/queryComponent/FilterCard';

const Page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortOption, setSortOption] = useState('Newest');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const tableHeaders = ['Query No.', 'Username', 'Query', 'Date', 'Status', 'Action'];
  const radioItem = ['Newest', 'Last 15 Days', 'Last Month', 'Last Year'];

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleFilterChange = (newFilters) => {
    setStatusFilter((prev) => ({
      ...prev,
      ...newFilters,
    }));
  };

  const handleDateFilter = (from, to) => {
    setFromDate(from);
    setToDate(to);
  };

  // clear filter function
  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('');
    setSortOption('Newest');
    setFromDate('');
    setToDate('');
  };

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between md:flex-row items-center mb-[24px]">
          <h1
            className="text-black text-[24px] md:text-[32px] font-[600] leading-none
           tracking-[-0.32px] whitespace-nowrap hidden md:block"
          >
            Query Management
          </h1>

          <div className="flex gap-2 md:gap-[18px] items-center">
            <div className="flex bg-[#F9FBFF] gap-[11px] rounded-[11.38px] pl-[11px] items-center w-full md:w-[245px] h-[44px]">
              <Image src={MagnifyingIcon} alt="searchIcon" />
              <input
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent w-full py-2 focus:ring-0 focus:outline-none border-0"
              />
            </div>

            <div className="relative w-fit">
              <div
                className="w-[118px] h-[43px] flex items-center justify-center gap-[10px] rounded-[11px] bg-[#F9FBFF] cursor-pointer"
                onClick={toggleDropdown}
              >
                <span className="text-[#7065F0] font-weight-five">Filter</span>
                <Image src={arrowIcon} alt="arrow" className="font-weight-five" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col h-full justify-between">
          <Table
            headers={tableHeaders}
            endpoint="/query/query-list"
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            sortOption={sortOption}
            fromDate={fromDate}
            toDate={toDate}
          />
        </div>
      </div>

      {/* FilterCard Overlay */}
      <div
        className={`
          fixed inset-0 z-[50] transition-opacity duration-300 ease-in-out
          ${isOpen ? 'backdrop-blur-[0.1px] bg-black/20 visible opacity-[0.1px]' : 'invisible opacity-0'}
        `}
        onClick={() => setIsOpen(false)}
      ></div>

      <div
        className={`
            fixed inset-0 z-[60] flex items-start justify-center pt-[10%]
            transition-opacity duration-300 ease-in-out
            ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}>
        <div
          className={`
              transform transition-transform duration-300 
              ${isOpen ? 'translate-x-0' : 'translate-x-[200px]'}
            `}
        >
          <FilterCard
            onClose={() => setIsOpen(false)}
            onFilterChange={handleFilterChange}
            onDateRangeChange={handleDateFilter}
            radioItem={radioItem}
            setSortOption={setSortOption}
            sortOption={sortOption}
            fromDate={fromDate}
            setFromDate={setFromDate}
            toDate={toDate}
            setToDate={setToDate}
            onClearFilters={handleClearFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;
