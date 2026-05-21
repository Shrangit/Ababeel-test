

// 'use client';
// import React, { useEffect, useState } from 'react';
// import { ChevronDown } from 'lucide-react';
// import Image from 'next/image';
// import SearchIcon from '@/public/citylogos/search_icon.svg';
// import crossIcon from '@/public/citylogos/crossIcon.svg';
// import { useDispatch, useSelector } from 'react-redux';
// import { getAllSiteNames } from '@/redux/store/features/sites/siteSlice';

// const SiteDropdown = ({ onChange, setSiteId }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedSite, setSelectedSite] = useState(null);
//   const [recentSearches, setRecentSearches] = useState([]);

//   const dispatch = useDispatch();
//   const { siteNames } = useSelector((state) => state.site);

//   useEffect(() => {
//     dispatch(getAllSiteNames());
//   }, [dispatch]);

//   const filteredSites = siteNames.filter(site =>
//     site.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleSiteSelect = (site) => {
//     setSelectedSite(site);
//     setIsOpen(false);
//     setSearchTerm('');
//     console.log("Selected site_id:", site.site_id); //  log site_id
//     setSiteId(site.site_id)
//     onChange?.(site.site_id);

//     // Update recent searches
//     if (!recentSearches.find((s) => s.site_id === site.site_id)) {
//       setRecentSearches([site, ...recentSearches].slice(0, 5));
//     }
//   };

//   const handleDeleteRecent = (siteToRemove) => {
//     setRecentSearches(recentSearches.filter(site => site.site_id !== siteToRemove.site_id));
//   };

//   return (
//     <div className="relative w-full">
//       <label className="text-sm text-[#818181] font-medium mb-1 block">Site Name</label>
//       <button
//         type="button"
//         onClick={() => setIsOpen(!isOpen)}
//         className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
//       >
//         {selectedSite?.name || 'Select Site'}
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
//           {/* Search bar */}
//           <div className="relative px-4 py-2 border-b">
//             <input
//               type="text"
//               placeholder="Search Site"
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
//               {recentSearches.map((site, index) => (
//                 <div key={index} className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer">
//                   <span onClick={() => handleSiteSelect(site)}>{site.name}</span>
//                   <Image
//                     src={crossIcon}
//                     alt="Remove"
//                     className="w-4 h-4 cursor-pointer"
//                     onClick={() => handleDeleteRecent(site)}
//                   />
//                 </div>
//               ))}
//               <hr />
//             </>
//           )}

//           {/* Filtered Results */}
//           {filteredSites.length > 0 ? (
//             filteredSites.map((site) => (
//               <div
//                 key={site.site_id}
//                 onClick={() => handleSiteSelect(site)}
//                 className="px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-b"
//               >
//                 {site.name}
//               </div>
//             ))
//           ) : (
//             <div className="px-4 py-2 text-sm text-gray-400">No sites found</div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SiteDropdown;


'use client';
import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import SearchIcon from '@/public/citylogos/search_icon.svg';
import crossIcon from '@/public/citylogos/crossIcon.svg';
import { useDispatch, useSelector } from 'react-redux';
import { getAllSiteNames } from '@/redux/store/features/sites/siteSlice';

const SiteDropdown = ({ onChange, setSiteId, selectedValue }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);

  const dispatch = useDispatch();
  const { siteNames } = useSelector((state) => state.site);

  useEffect(() => {
    dispatch(getAllSiteNames());
  }, [dispatch]);

  // Find and set the selected site when selectedValue changes (for edit mode)
  useEffect(() => {
    if (selectedValue && siteNames.length > 0) {
      const foundSite = siteNames.find(site => site.site_id === parseInt(selectedValue));
      if (foundSite) {
        setSelectedSite(foundSite);
      }
    } else {
      setSelectedSite(null);
    }
  }, [selectedValue, siteNames]);

  const filteredSites = siteNames.filter(site =>
    site.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSiteSelect = (site) => {
    setSelectedSite(site);
    setIsOpen(false);
    setSearchTerm('');
    console.log("Selected site_id:", site.site_id);
    setSiteId(site.site_id);
    onChange?.(site.site_id);

    // Update recent searches
    if (!recentSearches.find((s) => s.site_id === site.site_id)) {
      setRecentSearches([site, ...recentSearches].slice(0, 5));
    }
  };

  const handleDeleteRecent = (siteToRemove) => {
    setRecentSearches(recentSearches.filter(site => site.site_id !== siteToRemove.site_id));
  };

  return (
    <div className="relative w-full">
      <label className="text-sm text-[#818181] font-medium mb-1 block">Site Name</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
      >
        {selectedSite?.name || 'Select Site'}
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
          {/* Search bar */}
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
              {recentSearches.map((site, index) => (
                <div key={index} className="flex justify-between items-center px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer">
                  <span onClick={() => handleSiteSelect(site)}>{site.name}</span>
                  <Image
                    src={crossIcon}
                    alt="Remove"
                    className="w-4 h-4 cursor-pointer"
                    onClick={() => handleDeleteRecent(site)}
                  />
                </div>
              ))}
              <hr />
            </>
          )}

          {/* Filtered Results */}
          {filteredSites.length > 0 ? (
            filteredSites.map((site) => (
              <div
                key={site.site_id}
                onClick={() => handleSiteSelect(site)}
                className={`px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-b ${
                  selectedSite?.site_id === site.site_id ? 'bg-[#F1F0FE]' : ''
                }`}
              >
                {site.name}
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