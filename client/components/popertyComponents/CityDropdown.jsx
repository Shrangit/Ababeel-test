// // 'use client';
// // import React, { useState } from 'react';
// // import { ChevronDown, Search, X } from 'lucide-react';

// // const CityDropdown = ({ cities }) => {
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [recent, setRecent] = useState([]);
// //   const [selectedCity, setSelectedCity] = useState(null);

// //   const handleSelect = (city) => {
// //     setSelectedCity(city);
// //     setIsOpen(false);

// //     // Add to recent searches (unique)
// //     if (!recent.find((c) => c.city_id === city.city_id)) {
// //       setRecent([city, ...recent].slice(0, 5)); // max 5 recent
// //     }
// //   };

// //   const handleRemoveRecent = (city_id) => {
// //     setRecent(recent.filter((c) => c.city_id !== city_id));
// //   };

// //   const filteredCities = cities.filter((c) =>
// //     c.name.toLowerCase().includes(searchTerm.toLowerCase())
// //   );

// //   return (
// //     <div className="w-full">
// //       {/* Label */}
// //       <label className="block text-[16px] text-[#000929] font-medium mb-1">Select City</label>

// //       {/* Dropdown button */}
// //       <div
// //         className="relative w-full border border-[#E0E0E0] rounded-[5.6px] h-[40px] flex items-center px-3 cursor-pointer"
// //         onClick={() => setIsOpen(!isOpen)}
// //       >
// //         <span className="text-[14px] text-[#666]">
// //           {selectedCity ? selectedCity.name : 'Choose a City'}
// //         </span>
// //         <ChevronDown className="absolute right-3 h-4 w-4 text-[#666]" />
// //       </div>

// //       {/* Dropdown Menu */}
// //       {isOpen && (
// //         <div className="absolute z-10 mt-2 w-[250px] bg-white border border-[#E0E0E0] rounded-lg shadow-lg p-2">
// //           {/* Search */}
// //           <div className="flex items-center border border-[#E0E0E0] rounded px-2 mb-2">
// //             <Search className="h-4 w-4 text-[#666]" />
// //             <input
// //               type="text"
// //               placeholder="Search City"
// //               className="w-full px-2 py-1 text-sm focus:outline-none"
// //               value={searchTerm}
// //               onChange={(e) => setSearchTerm(e.target.value)}
// //             />
// //           </div>

// //           {/* Recent Searches */}
// //           {recent.length > 0 && (
// //             <div className="mb-2">
// //               <p className="text-xs text-[#8E8E8E] mb-1">Recent Searches</p>
// //               {recent.map((city) => (
// //                 <div
// //                   key={city.city_id}
// //                   className="flex items-center justify-between px-2 py-1 hover:bg-gray-100 cursor-pointer rounded"
// //                   onClick={() => handleSelect(city)}
// //                 >
// //                   <span className="text-sm">{city.name}</span>
// //                   <X
// //                     className="h-4 w-4 text-gray-400 hover:text-black"
// //                     onClick={(e) => {
// //                       e.stopPropagation();
// //                       handleRemoveRecent(city.city_id);
// //                     }}
// //                   />
// //                 </div>
// //               ))}
// //             </div>
// //           )}

// //           {/* Filtered Cities */}
// //           <div className="max-h-[150px] overflow-y-auto">
// //             {filteredCities.map((city) => (
// //               <div
// //                 key={city.city_id}
// //                 className="px-2 py-1 hover:bg-gray-100 cursor-pointer rounded"
// //                 onClick={() => handleSelect(city)}
// //               >
// //                 {city.name}
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default CityDropdown;

// 'use client';
// import React, { useEffect, useState } from 'react';
// import Image from 'next/image';
// import { ChevronDown } from 'lucide-react';
// import SearchIcon from '@/public/citylogos/search_icon.svg';
// import crossIcon from '@/public/citylogos/crossIcon.svg';
// import { clearCityState } from '@/redux/store/features/city/citySlices';
// import { useDispatch } from 'react-redux';

// const CityDropdown = ({ cityList = [], onChange, setSelectedCity, selectedCity}) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isOpen, setIsOpen] = useState(false);
  
//   const [recentSearches, setRecentSearches] = useState([]);

//   const dispatch = useDispatch();


//   const filteredCities = cityList.filter((city) =>
//     city?.name?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleCitySelect = (city) => {
//     setSelectedCity(city.name);
//     setIsOpen(false);
//     setSearchTerm('');
//     onChange?.(city);

//     // Save to recents (avoid duplicates)
//     if (!recentSearches.find((c) => c.city_id === city.city_id)) {
//       setRecentSearches([city, ...recentSearches].slice(0, 5));
//     }
//   };

//   const handleDeleteRecent = (cityIdToRemove) => {
//     setRecentSearches(recentSearches.filter((c) => c.city_id !== cityIdToRemove));
//   };



//   return (
//     <div className="relative w-full z-50">
//       {/* Label */}
//       <label className="text-sm text-[#818181] font-medium mb-1 block">City Name</label>

//       {/* Dropdown button */}
//       <button
//         type="button"
//         onClick={() => setIsOpen(!isOpen)}
//         className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white relative"
//       >
//         {selectedCity}
//         <span
//           className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
//             isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
//           }`}
//         >
//           <ChevronDown size={20} />
//         </span>
//       </button>

//       {/* Dropdown menu */}
//       {isOpen && (
//         <div className="absolute z-20 mt-2 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-72 overflow-y-auto">
//           {/* Search input */}
//           <div className="relative px-4 py-2 border-b">
//             <input
//               type="text"
//               placeholder="Search City"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full border-0 pl-[28px] pr-2 py-1 text-sm border-gray-200 rounded-md focus:outline-none"
//             />
//             <Image src={SearchIcon} alt="Search" className="absolute left-5 top-[13px]" />
//           </div>

//           {/* Recent Searches */}
//           {recentSearches.length > 0 && (
//             <>
//               <div className="px-4 pt-2 pb-1 text-[12px] text-[#818181] font-medium">
//                 Recent Searches
//               </div>
//               {recentSearches.map((city) => (
//                 <div
//                   key={city.city_id}
//                   className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer"
//                 >
//                   <span onClick={() => handleCitySelect(city)}>{city.name}</span>
//                   <Image
//                     src={crossIcon}
//                     alt="Remove"
//                     className="w-4 h-4 cursor-pointer"
//                     onClick={() => handleDeleteRecent(city.city_id)}
//                   />
//                 </div>
//               ))}
//             </>
//           )}

//           {/* Filtered Cities */}
//           {filteredCities.map((city) => (
//             <div
//               key={city.city_id}
//               onClick={() => handleCitySelect(city)}
//               className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-t"
//             >
//               {city.name}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default CityDropdown;

'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import SearchIcon from '@/public/citylogos/search_icon.svg';
import crossIcon from '@/public/citylogos/crossIcon.svg';
import { clearCityState } from '@/redux/store/features/city/citySlices';
import { useDispatch } from 'react-redux';

const CityDropdown = ({ cityList = [], onChange, setSelectedCity, selectedCity, setSelectedCityId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const dispatch = useDispatch();

  const filteredCities = cityList.filter((city) =>
    city?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCitySelect = (city) => {
    setSelectedCity(city.name);
    setSelectedCityId(city.city_id); // Store the city ID
    setIsOpen(false);
    setSearchTerm('');
    onChange?.(city);

    // Save to recents (avoid duplicates)
    if (!recentSearches.find((c) => c.city_id === city.city_id)) {
      setRecentSearches([city, ...recentSearches].slice(0, 5));
    }
  };

  const handleDeleteRecent = (cityIdToRemove) => {
    setRecentSearches(recentSearches.filter((c) => c.city_id !== cityIdToRemove));
  };

  return (
    <div className="relative w-full z-32">
      {/* Label */}
      <label className="text-sm text-[#818181] font-medium mb-1 block">City Name</label>

      {/* Dropdown button */}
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

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute z-20 mt-2 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-72 overflow-y-auto">
          {/* Search input */}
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
            <>
              <div className="px-4 pt-2 pb-1 text-[12px] text-[#818181] font-medium">
                Recent Searches
              </div>
              {recentSearches.map((city) => (
                <div
                  key={city.city_id}
                  className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer"
                >
                  <span onClick={() => handleCitySelect(city)}>{city.name}</span>
                  <Image
                    src={crossIcon}
                    alt="Remove"
                    className="w-4 h-4 cursor-pointer"
                    onClick={() => handleDeleteRecent(city.city_id)}
                  />
                </div>
              ))}
            </>
          )}

          {/* Filtered Cities */}
          {filteredCities.map((city) => (
            <div
              key={city.city_id}
              onClick={() => handleCitySelect(city)}
              className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-t"
            >
              {city.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CityDropdown;