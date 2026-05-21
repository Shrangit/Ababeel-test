'use client';
import React, { useEffect, useState } from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { fetchTestimonials } from '@/redux/store/features/testimonial/testimonialSlice';
import { toast } from 'sonner';

const TestimonialFilterCard = ({ onClose, stars, onApplyFilters }) => {
  const [status, setStatus] = useState(null);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedTypes, setSelectedTypes] = useState(['All']);
  const dispatch = useDispatch();

  console.log(selectedTypes, status, dateFrom, dateTo);

  useEffect(() => {
    const payload = {
      ...(status !== null && { is_approved: status }),
      ...(dateFrom && { from: dateFrom }),
      ...(dateTo && { to: dateTo }),
      ...(!selectedTypes.includes('All') && {
        rating: selectedTypes.map((item) => item[0]),
      }),
    };

    console.log('payload -> ', payload);

    onApplyFilters(payload);
  }, [status, dateTo, selectedTypes]);

  const onClearFilters = () => {
    setStatus('');
    setDateFrom('');
    setDateTo('');
    setSelectedTypes(['All']);
    // onApplyFilters({});
    dispatch(fetchTestimonials());
  };

  return (
    <div className="w-[350px] md:w-[454px] h-fit bg-white py-6 px-9 rounded-[6px] shadow-xl">
      {/* Close Icon */}
      <div className="flex justify-end -mt-[8px] -mr-1 gap-[20px] items-center">
        <div
          className="items-center h-[18px] underline text-[14px] text-[#3C3C3C] -tracking-[1%] cursor-pointer"
          onClick={() => {
            onClearFilters();
          }}
        >
          Clear Filter
        </div>
        <Image src={crossIcon} alt="crossIcon" onClick={onClose} className="cursor-pointer" />
      </div>

      <h2 className="text-[32px] font-semibold mb-[14px]">Apply Filter</h2>
      {/* City type */}
      <div className="mb-6">
        <h3 className="text-[#2A2A2A] text-[20px] font-medium mb-2">Stars</h3>
        <div className="flex flex-wrap gap-[35px]">
          {stars?.map((type) => {
            const isChecked = selectedTypes.includes(type);
            return (
              <label
                key={type}
                className="flex flex-col items-center gap-2 text-sm font-medium text-[#2A2A2A] cursor-pointer"
              >
                {type}
                <div
                  onClick={() => {
                    if (type === 'All') {
                      setSelectedTypes(['All']);
                    } else {
                      const newTypes = isChecked
                        ? selectedTypes.filter((t) => t !== type)
                        : [...selectedTypes.filter((t) => t !== 'All'), type];
                      setSelectedTypes(newTypes);
                    }
                  }}
                  className={`w-[18px] h-[18px] rounded-[4px] border-1 flex items-center justify-center ${
                    isChecked ? 'bg-[#7065F0] border-[#7065F0]' : 'border-[#B4B4B4]'
                  }`}
                >
                  {isChecked && <span className="text-white text-[12px] leading-none">✓</span>}
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* switch */}
      <div className="mb-4">
        <p className="text-[20px] font-medium text-[#3C3C3C] leading-[150%]">Status</p>
        <div className="mt-2 flex">
          <label className="flex flex-col items-center gap-2 mr-6">
            <span className="bg-green-200 text-[14px] rounded-[6px] text-[#008767] px-4 py-[0.8px]">
              Approved
            </span>
            <input
              type="radio"
              name="status"
              checked={status === 1}
              onChange={() => setStatus(1)}
            />
          </label>
          <label className="flex flex-col items-center gap-2 ml-4">
            <span className="bg-red-200 text-[14px] rounded-[6px] text-[#DF0404] px-4 py-[0.8px]">
              Draft
            </span>
            <input
              type="radio"
              name="status"
              checked={status === 0}
              onChange={() => setStatus(0)}
            />
          </label>
        </div>
      </div>

      {/* sort date */}
      <div className="flex flex-col w-full mb-[3px]">
        <h2
          className="text-[#3C3C3C] text-[20px] font-weight-five leading-[150%]
         h-[30px]"
        >
          Sort by Date
        </h2>

        <div className="flex gap-1 w-full">
          <div className="flex flex-col bg-[#F4F5F5] w-1/2 pl-[14px] ">
            <label className="text-[12px] text-[#848794] -tracking-[1%] pt-[6.46px]">From</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="pb-[12.65px] pr-[18px]"
            />
          </div>
          <div className="flex flex-col w-1/2 bg-[#F4F5F5] pl-[14px]">
            <label className="text-[12px] text-[#848794] -tracking-[1%] pt-[6.46px]">To</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => {
                if (!dateFrom) {
                  toast.warning('Please select From date first');
                  return;
                }
                setDateTo(e.target.value);
              }}
              // onClick={() => {
              //   if (!dateFrom) {
              //     toast.warning('Please select From date first');
              //   }
              // }}
              className="pb-[12.65px] pr-[18px] bg-transparent outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialFilterCard;
