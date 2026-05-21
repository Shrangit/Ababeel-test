'use client';

import React, { useEffect, useState } from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';

const CunstructionItemListFilterCard = ({ onClose, onApplyFilters, radioItem ,ConstructionItem}) => {
  const [status, setStatus] = useState(null);
  const [orderBy, setOrderBy] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedTypes, setSelectedTypes] = useState(['All']);
  const [selectedEngineer, setSelectedEngineer] = useState('');

  // Debounced filter application
  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      onApplyFilters({
        dateFrom,
        dateTo,
        construction_item: orderBy
      });
    }, 1000);

    return () => clearTimeout(debounceTimeout);
  }, [status, orderBy, dateFrom, dateTo, selectedTypes, selectedEngineer]);

  const onClearFilters = () => {
    
    setOrderBy('');
    setDateFrom('');
    setDateTo('');
    
    
    onApplyFilters({});
  };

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

      <div>
        <p className="text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">
          Price
        </p>

        <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
          {radioItem?.map((option) => (
            <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
              <span
                className={`text-[14px] font-[400] ${orderBy === option ? 'text-[#333A54]' : 'text-[#A5A5A5]'}`}
              >
                {option}
              </span>

              <input
                type="radio"
                name="sort"
                value={option}
                checked={orderBy === option}
                onChange={() => setOrderBy(option)}
                className="accent-[#7065F0]" 
              />
            </label>
          ))}
        </div>
      </div>


      {/*  */}
      <div>
        <p className="text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">
         Select Construction Item
        </p>

        <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
          {ConstructionItem?.map((option) => (
            <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
              <span
                className={`text-[14px] font-[400] ${orderBy === option ? 'text-[#333A54]' : 'text-[#A5A5A5]'}`}
              >
                {option}
              </span>

              <input
                type="radio"
                name="sort"
                value={option}
                checked={orderBy === option}
                onChange={() => setOrderBy(option)}
                className="accent-[#7065F0]" // Optional: to change the radio button color too
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CunstructionItemListFilterCard;
