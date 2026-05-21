import React from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';

const CityToggleSwitch = ({ isActive = false, onToggle }) => {

  const handleToggle = () => {
    onToggle(!isActive);
    
  };

  return (
    <label className="flex cursor-pointer select-none items-center">
      <div
        className="relative w-12 h-7 rounded-full bg-[#E5E7EB] transition"
        onClick={handleToggle}
      >
        <input type="checkbox" className="sr-only" checked={isActive} onChange={() => {}} />
        <div
          className={`absolute top-1 h-5 w-5 rounded-full shadow-md transition-transform duration-300 ${
            isActive ? 'translate-x-6 bg-[#7065F0]' : 'translate-x-1 bg-white'
          }`}
        />
      </div>
    </label>
  );
};

export default CityToggleSwitch;
