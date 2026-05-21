'use client';
import React, { useEffect, useState } from 'react';
import MagnifyingIcon from '@/public/logos/queryIcon/MagnifyingGlass.svg';
import arrowIcon from '@/public/logos/queryIcon/Arrow 1.svg';
import Image from 'next/image';
import Pagination from '@/components/common/Pagination';
import ConstructionItemListTable from '@/components/construnctionManagment-components/ConstrunctionItemListTable';
import ConstructionItemLsitFilterCard from '@/components/construnctionManagment-components/ContructionItemListFilterCard';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { getAllConstructionItems } from '@/redux/store/features/construction/constructionSlice';
import { useDebounce } from '@/components/customers/useDebounce';

const LIMIT = 10;
const page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  const tableHeader = [
    'Title',
    'Item Link',
    'Brand Selection',
    'Pricing',
    'Listing Date',
    'Action',
  ];
  const list = ['Service'];
  const router = useRouter();
  const ConstructionItem = ['Painting', 'Sanitary', 'Wiring', 'Flooring', 'Kitchen', 'Outdoor'];
  const radioItem = ['Default', 'Percentage'];

  const dispatch = useDispatch();

  const { items, pagination } = useSelector((state) => state.construction);
  const [currentPage, setCurrentPage] = useState(1);
  const { totalItems, totalPages } = pagination;

  // fetch all contruction items
  useEffect(() => {
    dispatch(getAllConstructionItems({ limit: LIMIT, page: currentPage }));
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

    dispatch(getAllConstructionItems(query));
    setCurrentPage(1);
  }, [debouncedSearch, dispatch]);

  const handleApplyFilters = (filters) => {
    dispatch(getAllConstructionItems({ page: 1, limit: LIMIT, ...filters }));
  };

  const handlePageChange = (page = 1) => {
    setCurrentPage(page);
    dispatch(getAllConstructionItems({ page, limit: LIMIT }));
  };

  return (
    <div className="w-full py-3 px-6">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className="hidden lg:block text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              Construction Items List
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
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 flex flex-col h-full justify-between">
          <ConstructionItemListTable headers={tableHeader} items={items} />{' '}
          {/* searchText={debouncedSearch} list={list} loading={loading} */}
          <div className="flex justify-end mb-5">
            {list.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                // limit={limit}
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
          <ConstructionItemLsitFilterCard
            radioItem={radioItem}
            ConstructionItem={ConstructionItem}
            onClose={() => setIsOpen(false)}
            onApplyFilters={handleApplyFilters}
          />
        </div>
      </div>
    </div>
  );
};

export default page;
