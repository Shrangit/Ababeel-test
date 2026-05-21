'use client';
import React, { useState, useRef, useEffect } from 'react';
import SearchIcon from '@/public/citylogos/search_icon.svg';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import SiteDropdown from './SiteDropdown';

const FlatLinkSite = ({setSiteId, setSiteStatus}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState('Select Site Status');
  const [dropUp, setDropUp] = useState(false);
  const dropdownRef = useRef(null);

  const Sites = ['Completed', 'Ongoing', 'Upcoming'];

  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const dropdownHeight = 150; 
      setDropUp(spaceBelow < dropdownHeight);
    }
  }, [isOpen]);

  // console.log('selected status flat -> ', selectedSite)

  return (
    <div className="mt-5 mb-5">
      <h1 className="text-[16px] font-medium leading-none tracking-[-0.16px] text-[#000929] md:mb-3 md:mt-1 mt-6 mb-4">Link Site</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Site Name Field */}
        {/* <div className="flex flex-col">
          <label className="text-sm text-[#818181] mb-1">Site Name</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <Image src={SearchIcon} alt="SearchIcon" />
            </span>
            <select
              className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-4 text-sm text-gray-800 appearance-none"
              defaultValue=""
            >
              <option value="" disabled>
                Select Site Name
              </option>
              <option value="delhi">Kursi road</option>
              <option value="mumbai">Aliganj</option>
              <option value="bangalore">Latush Road</option>
            </select>
          </div>
        </div> */}

         <SiteDropdown setSiteId={setSiteId}/> 

        {/* Site status */}
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Site Status</label>
          <div className="relative w-full" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white"
            >
              {selectedSite}
              <span
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
                  isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
                }`}
              >
                <ChevronDown size={20} className='cursor-pointer'/>
              </span>
            </button>

            {isOpen && (
              <ul
                className={`absolute z-10 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto ${
                  dropUp ? 'bottom-full mb-1' : 'mt-1'
                }`}
              >
                {Sites.map((site, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedSite(site);
                      setSiteStatus(site)
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2 text-sm hover:bg-gray-100 border-b cursor-pointer ${
                      selectedSite === site ? 'bg-gray-100' : ''
                    }`}
                  >
                    {site}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlatLinkSite;
