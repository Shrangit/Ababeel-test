'use client';
import React, { useEffect, useState } from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';
import { toast } from 'sonner';

const CustomerFilterCard = ({ onClose, radioItem, onApplyFilters }) => {
  const [status, setStatus] = useState(null);
  const [orderBy, setOrderBy] = useState('Newest');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      onApplyFilters({
        isActive: status,
        dateFrom,
        dateTo,
        orderBy,
      });
    }, 1000);

    return () => clearTimeout(debounceTimeout);
  }, [status, orderBy, dateFrom, dateTo]);

  const onClearFilters = () => {
    setStatus(null);
    setOrderBy('Newest');
    setDateFrom('');
    setDateTo('');
    onApplyFilters({});
  };

  const handleDateFromChange = (e) => {
    const newDateFrom = e.target.value;
    setDateFrom(newDateFrom);
    
    // If dateTo exists and is before the new dateFrom, clear it
    if (dateTo && newDateFrom > dateTo) {
      setDateTo('');
      toast.warning('To date has been reset because it was before the new From date');
    }
  };

  const handleDateToChange = (e) => {
    const newDateTo = e.target.value;
    
    if (!dateFrom) {
      toast.error('Please select From date first');
      return;
    }
    
    if (newDateTo < dateFrom) {
      toast.error('To date cannot be before From date');
      return;
    }
    
    setDateTo(newDateTo);
  };

  return (
    <div className="w-[350px] md:w-[454px] h-fit bg-white p-6 rounded-2xl shadow-xl">
      {/* Close Icon */}
      <div className="flex justify-end -mt-[8px] -mr-1 gap-[20px] items-center">
        {(status !== null || orderBy !== null || dateFrom || dateTo) && (
          <div
            className="items-center h-[18px] underline text-[14px] text-[#3C3C3C] -tracking-[1%] cursor-pointer"
            onClick={onClearFilters}
          >
            Clear Filter
          </div>
        )}
        <Image 
          src={crossIcon} 
          alt="crossIcon" 
          onClick={onClose} 
          className="cursor-pointer" 
          width={24}
          height={24}
        />
      </div>

      <h2 className="text-[32px] font-semibold mb-[14px]">Apply Filter</h2>

      {/* Sort By */}
      <div>
        <p className="text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">Sort by</p>
        <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
          {radioItem.map((option) => (
            <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
              <span className="text-[#000929] text-[14px]">{option}</span>
              <input
                type="radio"
                name="sort"
                value={option}
                checked={orderBy === option}
                onChange={() => setOrderBy(option)}
                className="mt-1"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Status */}
      <div className="mb-6">
        <p className="text-[20px] font-weight-five text-[#3C3C3C] leading-[150%]">Status</p>
        <div className="mt-2 flex">
          <label className="flex flex-col items-center gap-2">
            <span className="bg-green-200 text-[14px] rounded-[6px] text-[#008767] px-4 py-[0.8px]">
              Enable
            </span>
            <input
              type="radio"
              name="status"
              checked={status === 1}
              onChange={() => setStatus(1)}
              className="mt-1"
            />
          </label>
          <label className="flex flex-col items-center gap-2 ml-4">
            <span className="bg-red-200 text-[14px] rounded-[6px] text-[#DF0404] px-4 py-[0.8px]">
              Disable
            </span>
            <input
              type="radio"
              name="status"
              checked={status === 0}
              onChange={() => setStatus(0)}
              className="mt-1"
            />
          </label>
        </div>
      </div>

      {/* Date Range */}
      <div className="flex flex-col w-full mb-[3px]">
        <h2 className="text-[#3C3C3C] text-[20px] font-weight-five leading-[150%] h-[30px]">
          Short by Date
        </h2>

        <div className="flex gap-1 w-full pr-[22px]">
          <div className="flex flex-col bg-[#F4F5F5] w-1/2 pl-[14px] pr-[18px] rounded-tl-md rounded-bl-md">
            <label className="text-[12px] text-[#848794] -tracking-[1%] pt-[6.46px]">From</label>
            <input
              type="date"
              className="pb-[12.65px] focus:outline-none focus:ring-0 bg-transparent"
              value={dateFrom}
              onChange={handleDateFromChange}
              max={dateTo || undefined}
            />
          </div>
          <div className="flex flex-col w-1/2 bg-[#F4F5F5] pl-[14px] pr-[18px] rounded-tr-md rounded-br-md">
            <label className="text-[12px] text-[#848794] -tracking-[1%] pt-[6.46px]">To</label>
            <input
              type="date"
              className="pb-[12.65px] focus:outline-none focus:ring-0 bg-transparent"
              value={dateTo}
              onChange={handleDateToChange}
              min={dateFrom || undefined}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerFilterCard;