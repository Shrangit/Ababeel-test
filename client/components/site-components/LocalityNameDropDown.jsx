// // 'use client';
// // import React, { useState } from 'react';
// // import Image from 'next/image';
// // import { ChevronDown } from 'lucide-react';
// // import SearchIcon from '@/public/citylogos/search_icon.svg';
// // import crossIcon from '@/public/citylogos/crossIcon.svg';

// // const LocalityNameDropdown = ({ localityList, onChange }) => {
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [selectedCity, setSelectedCity] = useState('Choose a locality');
// //   const [recentSearches, setRecentSearches] = useState([]);

// //   console.log('localityList', localityList);

// //   const filteredCities = localityList.filter(city =>
// //     city.toLowerCase().includes(searchTerm.toLowerCase())
// //   );

// //   const handleCitySelect = (city) => {
// //     setSelectedCity(city);
// //     setIsOpen(false);
// //     setSearchTerm('');
// //     onChange?.(city);
// //     if (!recentSearches.includes(city)) {
// //       setRecentSearches([city, ...recentSearches].slice(0, 5));
// //     }
// //   };

// //   const handleDeleteRecent = (cityToRemove) => {
// //     setRecentSearches(recentSearches.filter(city => city !== cityToRemove));
// //   };

// //   return (
// //     <div className="relative w-full">
// //       <label className="text-sm text-[#818181] font-medium mb-1 block">Locality Name</label>
// //       <button
// //         type="button"
// //         onClick={() => setIsOpen(!isOpen)}
// //         className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white relative"
// //       >
// //         {selectedCity}
// //         <span
// //           className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
// //             isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
// //           }`}
// //         >
// //           <ChevronDown size={20} />
// //         </span>
// //       </button>

// //       {isOpen && (
// //         <div className="absolute z-20 mt-2 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-72 overflow-y-auto">
// //           {/* Search input inside dropdown */}
// //           <div className="relative px-4 py-2 border-b">
// //             <input
// //               type="text"
// //               placeholder="Search City"
// //               value={searchTerm}
// //               onChange={(e) => setSearchTerm(e.target.value)}
// //               className="w-full border-0 pl-[28px] pr-2 py-1 text-sm border-gray-200 rounded-md focus:outline-none"
// //             />
// //             <Image src={SearchIcon} alt="Search" className="absolute left-5 top-[13px]" />
// //           </div>

// //           {/* Recent Searches */}
// //           {recentSearches.length > 0 && (
// //             <div className="px-4 pt-2 pb-1 text-[12px] text-[#818181] font-medium">
// //               Recent Searches
// //             </div>
// //           )}
// //           {recentSearches.map((city, index) => (
// //             <div key={index} className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer">
// //               <span onClick={() => handleCitySelect(city)}>{city}</span>
// //               <Image
// //                 src={crossIcon}
// //                 alt="Remove"
// //                 className="w-4 h-4 cursor-pointer"
// //                 onClick={() => handleDeleteRecent(city)}
// //               />
// //             </div>
// //           ))}

// //           {/* Filtered Cities */}
// //           {filteredCities.map((city, index) => (
// //             <div
// //               key={index}
// //               onClick={() => handleCitySelect(city)}
// //               className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-t"
// //             >
// //               {city}
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default LocalityNameDropdown;

// 'use client';
// import React, { useEffect, useState } from 'react';
// import Image from 'next/image';
// import { ChevronDown } from 'lucide-react';
// import SearchIcon from '@/public/citylogos/search_icon.svg';
// import crossIcon from '@/public/citylogos/crossIcon.svg';

// const LocalityNameDropdown = ({ localityList, onChange, singleSite, siteId }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedCity, setSelectedCity] = useState(null); // store object
//   const [recentSearches, setRecentSearches] = useState([]);

//   // Filter based on name
//   const filteredCities = localityList.filter((city) =>
//     city.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   console.log('single site in dropdown -> ', singleSite.locality_name);

//   useEffect(() => {
//     setSelectedCity(singleSite?.locality_name || '');
//   }, [singleSite, siteId]);

//   const handleCitySelect = (cityObj) => {
//     setSelectedCity(cityObj);
//     setIsOpen(false);
//     setSearchTerm('');
//     onChange?.(cityObj); // 👈 send whole object back

//     // Keep recent searches unique
//     if (!recentSearches.find((c) => c.locality_id === cityObj.locality_id)) {
//       setRecentSearches([cityObj, ...recentSearches].slice(0, 5));
//     }
//   };

//   const handleDeleteRecent = (cityToRemove) => {
//     setRecentSearches(recentSearches.filter((c) => c.locality_id !== cityToRemove.locality_id));
//   };

//   return (
//     <div className="relative w-full">
//       <label className="text-sm text-[#818181] font-medium mb-1 block">Locality Name</label>
//       <button
//         type="button"
//         onClick={() => setIsOpen(!isOpen)}
//         className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white relative"
//       >
//         {selectedCity ? selectedCity.name : 'Choose a locality'}
//         <span
//           className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
//             isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
//           }`}
//         >
//           <ChevronDown size={20} />
//         </span>
//       </button>

//       {isOpen && (
//         <div className="absolute z-20 mt-2 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-72 overflow-y-auto">
//           {/* Search input inside dropdown */}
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
//             <div className="px-4 pt-2 pb-1 text-[12px] text-[#818181] font-medium">
//               Recent Searches
//             </div>
//           )}
//           {recentSearches.map((city) => (
//             <div
//               key={city.locality_id}
//               className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer"
//             >
//               <span onClick={() => handleCitySelect(city)}>{city.name}</span>
//               <Image
//                 src={crossIcon}
//                 alt="Remove"
//                 className="w-4 h-4 cursor-pointer"
//                 onClick={() => handleDeleteRecent(city)}
//               />
//             </div>
//           ))}

//           {/* Filtered Cities */}
//           {filteredCities.map((city) => (
//             <div
//               key={city.locality_id}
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

// export default LocalityNameDropdown;

'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import SearchIcon from '@/public/citylogos/search_icon.svg';
import crossIcon from '@/public/citylogos/crossIcon.svg';

const LocalityNameDropdown = ({ localityList, onChange, singleSite, siteId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);

  // Filter based on name
  const filteredCities = localityList.filter((city) =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    // Find the locality object that matches the singleSite's locality_name
    if (singleSite?.locality_name && localityList.length > 0) {
      const matchedLocality = localityList.find(
        loc => loc.name === singleSite.locality_name
      );
      setSelectedCity(matchedLocality || null);
    } else {
      setSelectedCity(null);
    }
  }, [singleSite, localityList, siteId]);

  const handleCitySelect = (cityObj) => {
    setSelectedCity(cityObj);
    setIsOpen(false);
    setSearchTerm('');
    onChange?.(cityObj);

    // Keep recent searches unique
    if (!recentSearches.find((c) => c.locality_id === cityObj.locality_id)) {
      setRecentSearches([cityObj, ...recentSearches].slice(0, 5));
    }
  };

  const handleDeleteRecent = (cityToRemove) => {
    setRecentSearches(recentSearches.filter((c) => c.locality_id !== cityToRemove.locality_id));
  };

  const getDisplayName = () => {
    if (!selectedCity) return 'Choose a locality';
    return typeof selectedCity === 'string' ? selectedCity : selectedCity.name;
  };

  return (
    <div className="relative w-full">
      <label className="text-sm text-[#818181] font-medium mb-1 block">Locality Name</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white relative"
      >
        {getDisplayName()}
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
              placeholder="Search locality"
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
          {recentSearches.map((city) => (
            <div
              key={city.locality_id}
              className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer"
            >
              <span onClick={() => handleCitySelect(city)}>{city.name}</span>
              <Image
                src={crossIcon}
                alt="Remove"
                className="w-4 h-4 cursor-pointer"
                onClick={() => handleDeleteRecent(city)}
              />
            </div>
          ))}

          {/* Filtered Cities */}
          {filteredCities.map((city) => (
            <div
              key={city.locality_id}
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

export default LocalityNameDropdown;