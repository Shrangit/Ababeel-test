'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import SearchIcon from '@/public/citylogos/search_icon.svg';
import crossIcon from '@/public/citylogos/crossIcon.svg';

const LocalityCityDropdown = ({
  cityList,
  setFormData,
  formData,
  setSelectedCityId,
  singleLocality,
}) => {
  let newCityList = [];
  let city_map = new Map();

  cityList?.map((list) => {
    const { name, city_id } = list;
    newCityList.push(name);
    city_map.set(name, city_id);
  });

  console.log(newCityList);
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Select city name');
  const [recentSearches, setRecentSearches] = useState([]);

  // useEffect(() => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     city_name: singleLocality?.city_name || '',
  //   }));
  // }, [singleLocality]);

  useEffect(() => {
    if (singleLocality) {
      setSelectedCity(singleLocality?.city_name || '');
    }
  }, [singleLocality]);

  const filteredCities = newCityList?.filter((city) =>
    city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setIsOpen(false);

    console.log('first->', city_map);

    let id = city_map.get(city);

    setSelectedCityId(id);

    setFormData({
      ...formData,
      city_name: city,
    });


    if (!recentSearches.includes(city)) {
      setRecentSearches([city, ...recentSearches].slice(0, 5));
    }
  };

  const handleDeleteRecent = (cityToRemove) => {
    setRecentSearches(recentSearches.filter((city) => city !== cityToRemove));
  };

  return (
    <div className="relative w-full z-0">
      <label className="text-sm text-[#818181] font-medium mb-1 block">City Name</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white relative"
      >
        {selectedCity}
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
              placeholder="Search City"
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
          {recentSearches.map((city, index) => (
            <div
              key={index}
              className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer"
            >
              <span onClick={() => handleCitySelect(city)}>{city}</span>
              <Image
                src={crossIcon}
                alt="Remove"
                className="w-4 h-4 cursor-pointer"
                onClick={() => handleDeleteRecent(city)}
              />
            </div>
          ))}

          {/* Filtered cities */}
          {filteredCities.map((city, index) => (
            <div
              key={index}
              onClick={() => handleCitySelect(city)}
              className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-t"
            >
              {city}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocalityCityDropdown;
