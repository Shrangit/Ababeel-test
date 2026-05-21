'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import SearchIcon from '@/public/citylogos/search_icon.svg';
import crossIcon from '@/public/citylogos/crossIcon.svg';

const LocalityDropdown = ({ 
  localityList = [], 
  onChange, 
  setSelectedLocality, 
  selectedLocality,
  setSelectedLocalityId,
  disabled = false
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  const filteredLocalities = localityList.filter((locality) =>
    locality?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLocalitySelect = (locality) => {
    // console.log("inside handlelocalityselect",locality)
    setSelectedLocality(locality.name);
    setSelectedLocalityId(locality.locality_id); // Store the locality ID
    setIsOpen(false);
    setSearchTerm('');
    onChange?.(locality);

    // Save to recents (avoid duplicates)
    if (!recentSearches.find((l) => l.locality_id === locality.locality_id)) {
      setRecentSearches([locality, ...recentSearches].slice(0, 5));
    }
  };

  const handleDeleteRecent = (localityIdToRemove) => {
    setRecentSearches(recentSearches.filter((l) => l.locality_id !== localityIdToRemove));
  };

  // Clear selections when disabled (when no city is selected)
  useEffect(() => {
    if (disabled) {
      setSelectedLocality('Choose a Locality');
      setSelectedLocalityId(null);
      setRecentSearches([]);
    }
  }, [disabled, setSelectedLocality, setSelectedLocalityId]);

  return (
    <div className="relative w-full z-31">
      {/* Label */}
      <label className="text-sm text-[#818181] font-medium mb-1 block">Locality Name</label>

      {/* Dropdown button */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white relative ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
        disabled={disabled}
      >
        {selectedLocality}
        <span
          className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
            isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
          } ${disabled ? 'opacity-50' : ''}`}
        >
          <ChevronDown size={20} />
        </span>
      </button>

      {/* Dropdown menu */}
      {isOpen && !disabled && (
        <div className="absolute z-20 mt-2 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-72 overflow-y-auto">
          {/* Search input */}
          <div className="relative px-4 py-2 border-b">
            <input
              type="text"
              placeholder="Search Locality"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border-0 pl-[28px] pr-2 py-1 text-sm border-gray-200 rounded-md focus:outline-none"
            />
            <Image src={SearchIcon} alt="Search" className="absolute left-5 top-[13px]" />
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <>
              <div className="px-4 pt-2 pb-1 text-[12px] text-[#818181] font-medium">
                Recent Searches
              </div>
              {recentSearches.map((locality) => (
                <div
                  key={locality.locality_id}
                  className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer"
                >
                  <span onClick={() => handleLocalitySelect(locality)}>{locality.name}</span>
                  <Image
                    src={crossIcon}
                    alt="Remove"
                    className="w-4 h-4 cursor-pointer"
                    onClick={() => handleDeleteRecent(locality.locality_id)}
                  />
                </div>
              ))}
            </>
          )}

          {/* Filtered Localities */}
          {filteredLocalities.length > 0 ? (
            filteredLocalities.map((locality) => (
              <div
                key={locality.locality_id}
                onClick={() => handleLocalitySelect(locality)}
                className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-t"
              >
                {locality.name}
              </div>
            ))
          ) : (
            <div className="px-4 py-2 text-sm text-gray-500 italic">
              {localityList.length === 0 ? 'No localities available' : 'No matching localities found'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LocalityDropdown;