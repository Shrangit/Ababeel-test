'use client';
import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import SearchIcon from '@/public/citylogos/search_icon.svg';
import crossIcon from '@/public/citylogos/crossIcon.svg';

const SiteDropdown = ({ siteList = [], onChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState('Select Site');
  const [recentSearches, setRecentSearches] = useState([]);

  const filteredSites = siteList.filter(site =>
    site.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSiteSelect = (site) => {
    setSelectedSite(site);
    setIsOpen(false);
    setSearchTerm('');
    onChange?.(site);
    if (!recentSearches.includes(site)) {
      setRecentSearches([site, ...recentSearches].slice(0, 5));
    }
  };

  const handleDeleteRecent = (siteToRemove) => {
    setRecentSearches(recentSearches.filter(site => site !== siteToRemove));
  };

  return (
    <div className="relative w-full">
      <label className="text-sm text-[#818181] font-medium mb-1 block">Site Name</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
      >
        {selectedSite}
        <span
          className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
            isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
          }`}
        >
          <ChevronDown size={20} />
        </span>
      </button>

      {isOpen && (
        <div className="absolute z-20 mt-2 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-72 overflow-y-auto">
          {/* Search input inside dropdown */}
          <div className="relative px-4 py-2 border-b">
            <input
              type="text"
              placeholder="Search Site"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border-0 pl-[28px] pr-2 py-1 text-sm border-gray-200 rounded-md focus:outline-none"
            />
            <Image src={SearchIcon} alt="Search" className="absolute left-5 top-[13px]" />
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="px-4 pt-2 pb-1 text-[12px] text-[#818181] font-medium">
              Recent Searches
            </div>
          )}
          {recentSearches.map((site, index) => (
            <div key={index} className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer">
              <span onClick={() => handleSiteSelect(site)}>{site}</span>
              <Image
                src={crossIcon}
                alt="Remove"
                className="w-4 h-4 cursor-pointer"
                onClick={() => handleDeleteRecent(site)}
              />
            </div>
          ))}

          {/* Filtered Sites */}
          {filteredSites.length > 0 ? (
            filteredSites.map((site, index) => (
              <div
                key={index}
                onClick={() => handleSiteSelect(site)}
                className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-t"
              >
                {site}
              </div>
            ))
          ) : (
            <div className="px-4 py-2 text-sm text-gray-400">No sites found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SiteDropdown;
