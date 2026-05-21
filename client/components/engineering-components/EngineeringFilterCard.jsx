'use client';
import React, { useEffect, useState } from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';

const EngineeringFilterCard = ({ onClose, radioItem, Specialization, onApplyFilters }) => {
  const [status, setStatus] = useState(null);
  const [orderBy, setOrderBy] = useState('Newest');
  const [specialization, setSpecialization] = useState('All');

  // Apply filters whenever any filter state changes
  useEffect(() => {
    const filters = {
      status: status === 1 ? 'Active' : status === 0 ? 'Inactive' : 'All',
      specialization,
      orderBy,
    };
    onApplyFilters(filters);
  }, [status, specialization, orderBy]);

  const onClearFilters = () => {
    setStatus(null);
    setOrderBy('Newest');
    setSpecialization('All');
    // No need to call onApplyFilters here as the useEffect will trigger
  };

  return (
    <div className="w-[350px] md:w-[454px] h-fit bg-white py-6 px-9 rounded-[6px] shadow-xl">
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
      
      {/* Sort By */}
      <div>
        <p className="text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">Sort by</p>
        <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
          {radioItem?.map((option) => (
            <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
              <span className="text-[#000929] text-[14px]">{option}</span>
              <input
                type="radio"
                name="sort"
                value={option}
                checked={orderBy === option}
                onChange={() => setOrderBy(option)}
                className="cursor-pointer"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Specialization */}
      <div>
        <p className="text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">
          Specialization
        </p>
        <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
          {Specialization?.map((option) => (
            <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
              <span className="text-[#000929] text-[14px]">{option}</span>
              <input
                type="radio"
                name="specialization"
                value={option}
                checked={specialization === option}
                onChange={() => setSpecialization(option)}
                className="cursor-pointer"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Status Switch */}
      <div className="mb-4">
        <p className="text-[20px] font-medium text-[#3C3C3C] leading-[150%]">Switch</p>
        <div className="mt-2 flex">
          <label className="flex flex-col items-center gap-2 mr-6 cursor-pointer">
            <span className="bg-green-200 text-[14px] rounded-[6px] text-[#008767] px-4 py-[0.8px]">
              Active
            </span>
            <input
              type="radio"
              name="status"
              checked={status === 1}
              onChange={() => setStatus(1)}
              className="cursor-pointer"
            />
          </label>
          <label className="flex flex-col items-center gap-2 ml-4 cursor-pointer">
            <span className="bg-red-200 text-[14px] rounded-[6px] text-[#DF0404] px-4 py-[0.8px]">
              Inactive
            </span>
            <input
              type="radio"
              name="status"
              checked={status === 0}
              onChange={() => setStatus(0)}
              className="cursor-pointer"
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default EngineeringFilterCard; 