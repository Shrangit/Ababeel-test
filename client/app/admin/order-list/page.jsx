'use client';
import React, { useEffect, useState } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import Pagination from '@/components/common/Pagination';
import OrderTable from '@/components/order-list-components/OrderListTable';
import OrderListFilterCard from '@/components/order-list-components/OrderListFilterCard';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders } from '@/redux/store/features/order/orderSlice';
import { useDebounce } from '@/components/customers/useDebounce';

const LIMIT = 10;

const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const tableHeader = [
    'Customer Name',
    'Contact',
    'Service ',
    'Link Category',
    'Amount',
    'Expire',
    'Order Date',
    'Amount Status',
    'Action',
  ];
  const list = ['Service'];
  const StatusRedioItem = ['Paid', 'Unpaid', 'Done'];
  const radioItem = ['2 days', '5 days', '10 days', 'More than 10 days'];
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearch = useDebounce(searchValue, 500);

  const { orders, loading, pagination } = useSelector((state) => state.orders);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchOrders({ page: 1, limit: LIMIT }));
  }, []);

  useEffect(() => {
    const query = {
      page: 1,
      limit: LIMIT,
      searchValue: debouncedSearch,
    };

    if (debouncedSearch.trim()) {
      query.search = debouncedSearch.trim();
    }

    dispatch(fetchOrders(query));
    setCurrentPage(1);
  }, [debouncedSearch, dispatch]);

  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    dispatch(fetchOrders({ page, limit: LIMIT }));
  };

  const handleApplyFilters = (filters) => {
    dispatch(fetchOrders({ page: 1, limit: LIMIT, ...filters }));
  };

  return (
    <div className="w-full py-3 px-4 sm:px-6">
      <div
        className="flex flex-col mt-4 w-full h-full p-4 sm:p-6 md:p-8 bg-white rounded-2xl md:rounded-[34px] pt-6 md:pt-[34px] border border-[#D3CFFA]
      "
      >
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Order List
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
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <OrderTable headers={tableHeader} loading={loading} orders={orders} />{' '}
          {/* searchText={debouncedSearch} list={list} loading={loading} */}
          <div className="flex justify-end mb-5">
            {list.length > 0 && (
              <Pagination
                currentPage={currentPage}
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
          <OrderListFilterCard
            radioItem={radioItem}
            StatusRedioItem={StatusRedioItem}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
