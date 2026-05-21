'use client';
import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const TestimonialStatusDropdown = ({ status, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const buttonRef = useRef(null);

  const statusOptions = ['Draft', 'Approved'];

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const dropdownHeight = 80;
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;

      if (spaceBelow < dropdownHeight && spaceAbove > dropdownHeight) {
        setOpenUpward(true);
      } else {
        setOpenUpward(false);
      }
    }
  }, [isOpen]);

  const handleSelect = (value) => {
    onChange(value);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          'flex items-center gap-1 px-4 py-1.5 rounded-[6px] text-sm font-medium z-10 relative',
          status === 'Draft'
            ? 'bg-red-100 text-red-600'
            : 'bg-green-100 text-green-600'
        )}
      >
        {status}
        <ChevronDown size={16} />
      </button>

      {isOpen && (
        <div
          className={clsx(
            'absolute z-20 w-full bg-white border border-gray-200 rounded shadow-md',
            openUpward ? 'bottom-full mb-1' : 'top-full mt-1'
          )}
        >
          {statusOptions.map((option) => (
            <div
              key={option}
              onClick={() => handleSelect(option)}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TestimonialStatusDropdown;
