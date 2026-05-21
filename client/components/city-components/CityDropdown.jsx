

// 'use client';
// import React, { useEffect, useState } from 'react';
// import Image from 'next/image';
// import { ChevronDown } from 'lucide-react';
// import SearchIcon from '@/public/citylogos/search_icon.svg';
// import crossIcon from '@/public/citylogos/crossIcon.svg';
// import { clearCityState } from '@/redux/store/features/city/citySlices';
// import { useDispatch } from 'react-redux';

// const CityDropdown = ({ cityList, onChange, singleCity, cityId }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedCity, setSelectedCity] = useState('Choose a city');
//   const [recentSearches, setRecentSearches] = useState([]);

//   const dispatch = useDispatch();

//   //  filter cities by `city_name`
//   const filteredCities = cityList.filter((city) =>
//     city.city_name.toLowerCase().includes(searchTerm.toLowerCase())
//   );


//   //  handle city selection
//   const handleCitySelect = (cityObj) => {
//     const cityName = cityObj.city_name;
//     setSelectedCity(cityName);
//     setIsOpen(false);
//     setSearchTerm('');
//     onChange?.(cityObj); //  pass whole object if needed
//     if (!recentSearches.find((c) => c.city_name === cityName)) {
//       setRecentSearches([cityObj, ...recentSearches].slice(0, 5));
//     }
//   };

//   const handleDeleteRecent = (cityToRemove) => {
//     setRecentSearches(
//       recentSearches.filter((city) => city.city_name !== cityToRemove.city_name)
//     );
//   };

//   useEffect(() => {
//     if (cityId && singleCity) {
//       setSelectedCity(singleCity?.city_name || '');
//     } else {
//       dispatch(clearCityState());
//     }
//   }, [singleCity, cityId, dispatch]);

//   return (
//     <div className="relative w-full">
//       <label className="text-sm text-[#818181] font-medium mb-1 block">City Name</label>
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
//           {recentSearches.map((city, index) => (
//             <div
//               key={index}
//               className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer"
//             >
//               <span onClick={() => handleCitySelect(city)}>{city.city_name}</span>
//               <Image
//                 src={crossIcon}
//                 alt="Remove"
//                 className="w-4 h-4 cursor-pointer"
//                 onClick={() => handleDeleteRecent(city)}
//               />
//             </div>
//           ))}

//           {/* Filtered Cities */}
//           {filteredCities.map((city, index) => (
//             <div
//               key={index}
//               onClick={() => handleCitySelect(city)}
//               className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-t"
//             >
//               {city.city_name}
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

const CityDropdown = ({ cityList, onChange, singleCity, cityId, readOnly }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Choose a city');
  const [recentSearches, setRecentSearches] = useState([]);

  const dispatch = useDispatch();

  //  filter cities by `city_name` or `name`
  const filteredCities = cityList.filter((city) => {
    const cityName = city.city_name || city.name || '';
    return cityName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  //  handle city selection
  const handleCitySelect = (cityObj) => {
    const cityName = cityObj.city_name || cityObj.name || '';
    setSelectedCity(cityName);
    setIsOpen(false);
    setSearchTerm('');
    
    // Pass the city object to parent
    onChange?.(cityObj);
    
    if (!recentSearches.find((c) => {
      const cName = c.city_name || c.name || '';
      return cName === cityName;
    })) {
      setRecentSearches([cityObj, ...recentSearches].slice(0, 5));
    }
  };

  const handleDeleteRecent = (cityToRemove) => {
    const cityName = cityToRemove.city_name || cityToRemove.name || '';
    setRecentSearches(
      recentSearches.filter((city) => {
        const cName = city.city_name || city.name || '';
        return cName !== cityName;
      })
    );
  };

  useEffect(() => {
    if (cityId && singleCity) {
      // Use name from singleCity API response
      const cityName = singleCity?.name || singleCity?.city_name || '';
      setSelectedCity(cityName);
    } else {
      dispatch(clearCityState());
    }
  }, [singleCity, cityId, dispatch]);

  return (
    <div className="relative w-full">
      <label className="text-sm text-[#818181] font-medium mb-1 block">City Name</label>
      <button
        type="button"
        onClick={() => !readOnly && setIsOpen(!isOpen)}
        className={`w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none relative ${
          readOnly ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
        }`}
        disabled={readOnly}
      >
        {selectedCity}
        {!readOnly && (
          <span
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
              isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
            }`}
          >
            <ChevronDown size={20} />
          </span>
        )}
      </button>

      {isOpen && !readOnly && (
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
          {recentSearches.map((city, index) => {
            const cityName = city.city_name || city.name || '';
            return (
              <div
                key={index}
                className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer"
              >
                <span onClick={() => handleCitySelect(city)}>{cityName}</span>
                <Image
                  src={crossIcon}
                  alt="Remove"
                  className="w-4 h-4 cursor-pointer"
                  onClick={() => handleDeleteRecent(city)}
                />
              </div>
            );
          })}

          {/* Filtered Cities */}
          {filteredCities.map((city, index) => {
            const cityName = city.city_name || city.name || '';
            return (
              <div
                key={index}
                onClick={() => handleCitySelect(city)}
                className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-t"
              >
                {cityName}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CityDropdown;