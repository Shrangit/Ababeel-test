'use client';

import React, { useEffect, useState } from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';
import { Search, ChevronDown, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoryTitles } from '@/redux/store/features/category/categorySlice';

const OrderListName = [
  'Legal Service',
  'Painting',
  'Housing',
  'Sanitary',
  'Flooring',
  'Outdoor',
  'Kitchen',
];

const OrderListFilterCard = ({ onClose, onApplyFilters, radioItem, StatusRedioItem }) => {
  const [amountStatus, setAmountStatus] = useState(''); // for status radio (Paid/Unpaid/Done)
  const [expireStatus, setExpireStatus] = useState(''); // NEW state for expire radios
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedTypes, setSelectedTypes] = useState(['All']);
  const [selectedEngineer, setSelectedEngineer] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isOderListOpen, setIsOderListOpen] = useState(false);
  const [disabledCategories, setDisabledCategories] = useState([
    'Legal Service',
    'Painting',
    'Housing',
  ]);

  const {categoryTitles} = useSelector((state) =>state.category);


  const dispatch = useDispatch();

  const filteredCategories = categoryTitles.filter((name) =>
    name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    dispatch(fetchCategoryTitles());
  }, []);


  // Debounced filter application
  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      onApplyFilters({
        // isActive: status,
        amount_status: amountStatus,
        expire: expireStatus,
        link_category: searchQuery,
        from_date: dateFrom,
        to_date: dateTo,
      });
    }, 1000);

    return () => clearTimeout(debounceTimeout);
  }, [amountStatus, expireStatus, dateFrom, dateTo, searchQuery]);

  const onClearFilters = () => {
    // setStatus(null);
    setAmountStatus('');
    setExpireStatus('');
    setDateFrom('');
    setDateTo('');
    // setSelectedTypes(['All']);
    // setSelectedEngineer('');
    setSearchQuery('');
    // setDisabledCategories(['Legal Service', 'Painting', 'Housing']);
    // onApplyFilters({});
  };

  return (
    <div className="w-[350px] md:w-[454px] top-[2rem] h-fit bg-white py-6 px-9 rounded-[6px] shadow-xl relative">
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

      {/* Status */}
      <div>
        <p className="text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">Status</p>

        <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
          {StatusRedioItem?.map((option) => (
            <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
              <span
                className={`text-[14px] font-[400] px-2 py-1 rounded-[5px] ${
                  {
                    Paid: 'text-[#008767] bg-[#008767]/10',
                    Unpaid: 'text-[#DF0404] bg-[#DF0404]/10',
                    Done: 'text-[#FFAB24] bg-[#FFAB24]/10',
                  }[option] || 'text-[#A5A5A5]'
                }`}
              >
                {option}
              </span>

              <input
                type="radio"
                name="status"
                value={option}
                checked={amountStatus === option}
                onChange={() => setAmountStatus(option)}
                className="accent-[#7065F0]"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Expire */}
      <div>
        <p className="text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">Expire</p>

        <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
          {radioItem?.map((option) => {
            // Convert option to the corresponding integer value for comparison
            let optionValue;
            if (option === 'More than 10 days') {
              optionValue = 11;
            } else {
              optionValue = parseInt(option);
            }

            return (
              <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
                <span
                  className={`text-[14px] font-[400] ${
                    expireStatus === optionValue ? 'text-[#333A54]' : 'text-[#A5A5A5]'
                  }`}
                >
                  {option}
                </span>

                <input
                  type="radio"
                  name="expire"
                  value={option}
                  checked={expireStatus === optionValue}
                  onChange={() => {
                    setExpireStatus(optionValue);
                  }}
                  className="accent-[#7065F0]"
                />
              </label>
            );
          })}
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
                setIsOderListOpen(true);
              }}
              onClick={() => setIsOderListOpen(true)}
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
          <button type="button" onClick={() => setIsOderListOpen((prev) => !prev)}>
            <ChevronDown className="text-gray-400" size={18} />
          </button>
        </div>

        {isOderListOpen && (
          <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto scrollbar-hide">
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
                    setIsOderListOpen(false);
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

      {/* Sort by Date */}
      <div className="flex flex-col w-full mb-[16px]">
        <h2 className="text-[#3C3C3C] text-[20px] font-medium leading-[150%] h-[30px]">
          Order Date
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

export default OrderListFilterCard;
