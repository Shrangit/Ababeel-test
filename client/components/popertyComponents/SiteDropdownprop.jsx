'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import SearchIcon from '@/public/citylogos/search_icon.svg';
import crossIcon from '@/public/citylogos/crossIcon.svg';

const SiteDropdownprop = ({ 
  siteList = [], 
  onChange, 
  setSelectedSite, 
  selectedSite,
  setSelectedSiteId,
  disabled = false
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  const filteredSites = siteList.filter((site) =>
    site?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSiteSelect = (site) => {
    setSelectedSite(site.name);
    setSelectedSiteId(site.site_id); // Store the site ID
    setIsOpen(false);
    setSearchTerm('');
    onChange?.(site);

    // Save to recents (avoid duplicates)
    if (!recentSearches.find((s) => s.site_id === site.site_id)) {
      setRecentSearches([site, ...recentSearches].slice(0, 5));
    }
  };

  const handleDeleteRecent = (siteIdToRemove) => {
    setRecentSearches(recentSearches.filter((s) => s.site_id !== siteIdToRemove));
  };

  // Clear selections when disabled (when no locality is selected)
  useEffect(() => {
    if (disabled) {
      setSelectedSite('Choose a Site');
      setSelectedSiteId(null);
      setRecentSearches([]);
    }
  }, [disabled, setSelectedSite, setSelectedSiteId]);

  return (
    <div className="relative w-full z-22">
      {/* Label */}
      <label className="text-sm text-[#818181] font-medium mb-1 block">Site Name</label>

      {/* Dropdown button */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white relative ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
        disabled={disabled}
      >
        {selectedSite}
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
              placeholder="Search Site"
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
              {recentSearches.map((site) => (
                <div
                  key={site.site_id}
                  className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer"
                >
                  <span onClick={() => handleSiteSelect(site)}>{site.name}</span>
                  <Image
                    src={crossIcon}
                    alt="Remove"
                    className="w-4 h-4 cursor-pointer"
                    onClick={() => handleDeleteRecent(site.site_id)}
                  />
                </div>
              ))}
            </>
          )}

          {/* Filtered Sites */}
          {filteredSites.length > 0 ? (
            filteredSites.map((site) => (
              <div
                key={site.site_id}
                onClick={() => handleSiteSelect(site)}
                className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-t"
              >
                {site.name}
              </div>
            ))
          ) : (
            <div className="px-4 py-2 text-sm text-gray-500 italic">
              {siteList.length === 0 ? 'No sites available' : 'No matching sites found'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SiteDropdownprop;