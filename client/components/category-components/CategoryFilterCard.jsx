'use client';

import React, { useEffect, useState } from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';
import { Search, ChevronDown, X } from 'lucide-react';

const CategoryFilterCard = ({ onClose, onApplyFilters }) => {
  const [status, setStatus] = useState(null);
  const [orderBy, setOrderBy] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedTypes, setSelectedTypes] = useState(['All']);
  const [selectedEngineer, setSelectedEngineer] = useState('');
  const [isEngineerOpen, setIsEngineerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [disabledCategories, setDisabledCategories] = useState([
    'Legal Service',
    'Painting',
    'Housing',
  ]);

  const engineerName = [
    'Legal Service',
    'Painting',
    'Housing',
    'Sanitary',
    'Flooring',
    'Outdoor',
    'Kitchen',
  ];

  // Debounced filter application
  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      onApplyFilters({
        dateFrom,
        dateTo,
      });
    }, 1000);

    return () => clearTimeout(debounceTimeout);
  }, [dateTo]);

  const onClearFilters = () => {
    setDateFrom('');
    setDateTo('');

    onApplyFilters({});
  };

  

  return (
    <div className="w-[350px] md:w-[454px]  top-[6rem] h-fit bg-white py-6 px-9 rounded-[6px] shadow-xl relative">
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
    </div>
  );
};

export default CategoryFilterCard;
