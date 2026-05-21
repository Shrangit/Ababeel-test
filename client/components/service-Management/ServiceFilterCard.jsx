'use client';

import React, { useEffect, useState } from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';
import { Search, ChevronDown, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoryTitles } from '@/redux/store/features/category/categorySlice';

const ServiceFilterCard = ({ onClose, onApplyFilters }) => {
  const [status, setStatus] = useState(null);
  const [orderBy, setOrderBy] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedEngineer, setSelectedEngineer] = useState('');
  const [isEngineerOpen, setIsEngineerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const dispatch = useDispatch();

  const {categoryTitles} = useSelector((state) => state.category)
  
  const [disabledCategories, setDisabledCategories] = useState([
    'Legal Service',
    'Painting',
    'Housing',
  ]);

  useEffect(() => {
    dispatch(fetchCategoryTitles())
  },[])

  // Debounced filter application
  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      onApplyFilters({
        dateFrom,
        dateTo,
        categoryValue: searchQuery,
      });
    }, 1000);

    return () => clearTimeout(debounceTimeout);
  }, [ dateFrom, dateTo, searchQuery]);

  const onClearFilters = () => {
    setStatus(null);
    setOrderBy('');
    setDateFrom('');
    setDateTo('');
    setSearchQuery('');
  };

  const filteredCategories = categoryTitles.filter((name) =>
    name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-[350px] md:w-[454px]  top-[2rem] h-fit bg-white py-6 px-9 rounded-[6px] shadow-xl relative">
      {/* Header */}
      <div className="flex justify-end -mt-[8px] -mr-1 gap-[20px] items-center">
        <div
          className="items-center h-[18px] underline text-[14px] text-[#3C3C3C] -tracking-[1%] cursor-pointer"
          onClick={onClearFilters}
        >
          Clear Filter
        </div>
        <Image src={crossIcon} alt="crossIcon" onClick={onClose} className="cursor-pointer" />
      </div>

      <h2 className="text-[32px] font-semibold mb-[14px]">Apply Filter</h2>

      {/* Sort by Date */}
      <div className="flex flex-col w-full mb-[16px]">
        <h2 className="text-[#3C3C3C] text-[20px] font-medium leading-[150%] h-[30px]">
          Sort by Date
        </h2>
        <div className="flex gap-1 w-full">
          <div className="flex flex-col bg-[#F4F5F5] w-1/2 pl-[14px]">
            <label className="text-[12px] text-[#848794] pt-[6.46px]">From</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="pb-[12.65px] pr-[18px] bg-transparent outline-none"
            />
          </div>
          <div className="flex flex-col bg-[#F4F5F5] w-1/2 pl-[14px]">
            <label className="text-[12px] text-[#848794] pt-[6.46px]">To</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="pb-[12.65px] pr-[18px] bg-transparent outline-none"
            />
          </div>
        </div>
      </div>

      {/* Category Dropdown with Search */}
      <div className="relative mb-[16px]">
        <h2 className="text-[#3C3C3C] text-[20px] font-medium leading-[150%] mb-1">
          Select Category
        </h2>

        <div className="flex items-center justify-between bg-[#F4F5F5] px-[14px] py-[10px] rounded-md text-sm w-full border border-gray-300">
          <div className="flex items-center gap-2 text-gray-400 flex-1">
            <Search size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsEngineerOpen(true);
              }}
              onClick={() => setIsEngineerOpen(true)}
              className="bg-transparent outline-none ring-0 text-black w-full placeholder:text-gray-400"
              placeholder="Search Category"
            />
            {searchQuery && (
              <X
                size={16}
                className="text-gray-400 cursor-pointer"
                onClick={() => setSearchQuery('')}
              />
            )}
          </div>
          <button type="button" onClick={() => setIsEngineerOpen((prev) => !prev)}>
            <ChevronDown className="text-gray-400" size={18} />
          </button>
        </div>

        {isEngineerOpen && (
          <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
            {/* Recent Searches */}
            <p className="text-[#3C3C3C] font-[400] text-[12px] px-4 py-2">Recent Search</p>
            {disabledCategories.map((name, i) => (
              <li
                key={i}
                className="flex justify-between items-center px-4 py-2 text-sm text-gray-400"
              >
                {name}
                <X
                  size={16}
                  className="text-gray-300 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDisabledCategories((prev) => prev.filter((_, index) => index !== i));
                  }}
                />
              </li>
            ))}

            {/* Active Category Options */}
            {filteredCategories.map((name, index) => {
              if (disabledCategories.includes(name)) return null;
              return (
                <li
                  key={index}
                  onClick={() => {
                    setSelectedEngineer(name);
                    setSearchQuery(name);
                    setIsEngineerOpen(false);
                  }}
                  className={`px-4 py-2 text-[12px] font-[400] cursor-pointer hover:bg-[#F1F0FE] ${
                    selectedEngineer === name
                      ? 'bg-[#F1F0FE] text-[#000929] font-medium border border-[#DCDCDC]'
                      : ''
                  }`}
                >
                  {name}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ServiceFilterCard;
