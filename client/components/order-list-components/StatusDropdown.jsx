'use client';
import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const statusOptions = [
  { label: 'Paid', value: 'paid', color: 'text-green-700 bg-green-100' },
  { label: 'Unpaid', value: 'unpaid', color: 'text-red-600 bg-red-100' },
  { label: 'Done', value: 'done', color: 'text-orange-600 bg-orange-100' },
];

const StatusDropdown = ({ initial = 'unpaid', onChange }) => {
  const [selected, setSelected] = useState(
    statusOptions.find((opt) => opt.value === initial) || statusOptions[0]
  );
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleSelect = (option) => {
    setSelected(option);
    setOpen(false);
    if (onChange) onChange(option.value); // send lowercase text (paid/unpaid/done)
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative inline-block w-fit text-sm">
      {/* Selected Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-between gap-1 px-3 py-1.5 rounded-md font-medium ${selected.color}`}
      >
        {selected.label}
        <ChevronDown size={16} />
      </button>

      {/* Dropdown Options (plain black/white) */}
      {open && (
        <div className="absolute left-0 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg z-20">
          {statusOptions.map((opt) => (
            <div
              key={opt.value}
              onClick={() => handleSelect(opt)}
              className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-black"
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StatusDropdown;
