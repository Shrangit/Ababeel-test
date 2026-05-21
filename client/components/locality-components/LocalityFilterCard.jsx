// 'use client';
// import React, { useEffect, useState } from 'react';
// import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
// import Image from 'next/image';

// const LocalityFilterCard = ({ onClose, radioItem, localityTypes, onApplyFilters }) => {
//   const [status, setStatus] = useState(null);
//   const [orderBy, setOrderBy] = useState('');
//   const [dateFrom, setDateFrom] = useState('');
//   const [dateTo, setDateTo] = useState('');
//   const [selectedTypes, setSelectedTypes] = useState(['All']);

//   useEffect(() => {
//     const debounceTimeout = setTimeout(() => {
//       onApplyFilters({
//         isActive: status,
//         dateFrom,
//         dateTo,
//         orderBy,
//         propertyTypes: selectedTypes.includes('All') ? [] : selectedTypes,
//       });
//     }, 1000);

//     return () => clearTimeout(debounceTimeout);
//   }, [status, dateFrom, dateTo, orderBy, selectedTypes]);

//   const onClearFilters = () => {
//     setStatus(null);
//     setOrderBy(null);
//     setDateFrom('');
//     setDateTo('');
//     setSelectedTypes(['All']);
//     onApplyFilters({});
//   };

//   return (
//     <div className="w-[350px] md:w-[454px] h-fit bg-white py-6 px-9 rounded-[6px] shadow-xl">
//       {/* Close Icon */}
//       <div className="flex justify-end -mt-[8px] -mr-1 gap-[20px] items-center">
//         <div
//           className="items-center h-[18px] underline text-[14px] text-[#3C3C3C] -tracking-[1%] cursor-pointer"
//           onClick={() => {
//             onClearFilters();
//           }}
//         >
//           Clear Filter
//         </div>
//         <Image src={crossIcon} alt="crossIcon" onClick={onClose} className="cursor-pointer" />
//       </div>

//       <h2 className="text-[32px] font-semibold mb-[14px]">Apply Filter</h2>

//       {/* Sort By */}
//       <div>
//         <p className="text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">Sort by</p>

//         <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
//           {radioItem.map((option) => (
//             <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
//               <span className="text-[#000929] text-[14px]">{option}</span>

//               <input
//                 type="radio"
//                 name="sort"
//                 value={option}
//                 checked={orderBy === option}
//                 onChange={() => setOrderBy(option)}
//               />
//             </label>
//           ))}
//         </div>
//       </div>

//       {/* Locality type */}
//       <div className="mb-4">
//         <h3 className="text-[#2A2A2A] text-[20px] font-medium mb-2">Locality Type</h3>
//         <div className="flex flex-wrap gap-[15px]">
//           {localityTypes.map((type) => {
//             const isChecked = selectedTypes.includes(type);
//             return (
//               <label
//                 key={type}
//                 className="flex flex-col items-center gap-2 text-sm font-medium text-[#2A2A2A] cursor-pointer"
//               >
//                 {type}
//                 <div
//                   onClick={() => {
//                     if (type === 'All') {
//                       setSelectedTypes(['All']);
//                     } else {
//                       const newTypes = isChecked
//                         ? selectedTypes.filter((t) => t !== type)
//                         : [...selectedTypes.filter((t) => t !== 'All'), type];
//                       setSelectedTypes(newTypes);
//                     }
//                   }}
//                   className={`w-[18px] h-[18px] rounded-[4px] border-1 flex items-center justify-center ${
//                     isChecked ? 'bg-[#7065F0] border-[#7065F0]' : 'border-[#B4B4B4]'
//                   }`}
//                 >
//                   {isChecked && <span className="text-white text-[12px] leading-none">✓</span>}
//                 </div>
//               </label>
//             );
//           })}
//         </div>
//       </div>

//       {/* switch */}
//       <div className="mb-4">
//         <p className="text-[20px] font-medium text-[#3C3C3C] leading-[150%]">Switch</p>
//         <div className="mt-2 flex">
//           <label className="flex flex-col items-center gap-2 mr-6">
//             <span className="bg-green-200 text-[14px] rounded-[6px] text-[#008767] px-4 py-[0.8px]">
//               Enable
//             </span>
//             <input
//               type="radio"
//               name="status"
//               checked={status === 1}
//               onChange={() => setStatus(1)}
//             />
//           </label>
//           <label className="flex flex-col items-center gap-2 ml-4">
//             <span className="bg-red-200 text-[14px] rounded-[6px] text-[#DF0404] px-4 py-[0.8px]">
//               Disable
//             </span>
//             <input
//               type="radio"
//               name="status"
//               checked={status === 0}
//               onChange={() => setStatus(0)}
//             />
//           </label>
//         </div>
//       </div>

//       {/* sort date */}
//       <div className="flex flex-col w-full mb-[3px]">
//         <h2
//           className="text-[#3C3C3C] text-[20px] font-weight-five leading-[150%]
//          h-[30px]"
//         >
//           Short by Date
//         </h2>

//         <div className="flex gap-1 w-full">
//           <div className="flex flex-col bg-[#F4F5F5] w-1/2 pl-[14px] ">
//             <label className="text-[12px] text-[#848794] -tracking-[1%] pt-[6.46px]">From</label>
//             <input
//               type="date"
//               value={dateFrom}
//               onChange={(e) => setDateFrom(e.target.value)}
//               className="pb-[12.65px] pr-[18px]"
//             />
//           </div>
//           <div className="flex flex-col w-1/2 bg-[#F4F5F5] pl-[14px]">
//             <label className="text-[12px] text-[#848794] -tracking-[1%] pt-[6.46px]">To</label>
//             <input
//               type="date"
//               value={dateTo}
//               onChange={(e) => setDateTo(e.target.value)}
//               className="pb-[12.65px] pr-[18px]"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LocalityFilterCard;


'use client';
import React, { useEffect, useState } from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';

const LocalityFilterCard = ({ onClose, radioItem, localityTypes, onApplyFilters }) => {
  const [status, setStatus] = useState(null);
  const [orderBy, setOrderBy] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedTypes, setSelectedTypes] = useState(['All']);

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      onApplyFilters({
        isActive: status,
        dateFrom,
        dateTo,
        orderBy,
        propertyTypes: selectedTypes.includes('All') ? [] : selectedTypes,
      });
    }, 1000);

    return () => clearTimeout(debounceTimeout);
  }, [status, dateFrom, dateTo, orderBy, selectedTypes]);

  const onClearFilters = () => {
    setStatus(null);
    setOrderBy(null);
    setDateFrom('');
    setDateTo('');
    setSelectedTypes(['All']);
    onApplyFilters({});
  };

  return (
    <div className="w-full max-w-[350px] md:max-w-[454px] h-fit bg-white py-4 px-6 sm:py-6 sm:px-9 rounded-[6px] shadow-xl">
      {/* Close Icon */}
      <div className="flex justify-end -mt-2 sm:-mt-[8px] -mr-1 gap-2 sm:gap-[20px] items-center">
        <div
          className="items-center h-[18px] underline text-[14px] text-[#3C3C3C] -tracking-[1%] cursor-pointer"
          onClick={() => {
            onClearFilters();
          }}
        >
          Clear Filter
        </div>
        <Image src={crossIcon} alt="crossIcon" onClick={onClose} className="cursor-pointer" />
      </div>

      <h2 className="text-2xl sm:text-[32px] font-semibold mb-2 sm:mb-[14px]">Apply Filter</h2>

      {/* Sort By */}
      <div>
        <p className="text-lg sm:text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">Sort by</p>

        <div className="flex gap-4 sm:gap-[40px] flex-wrap mt-1 sm:mt-[4px] mb-2 sm:mb-[16px] text-[#333A54]">
          {radioItem.map((option) => (
            <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
              <span className="text-[#000929] text-[14px]">{option}</span>

              <input
                type="radio"
                name="sort"
                value={option}
                checked={orderBy === option}
                onChange={() => setOrderBy(option)}
              />
            </label>
          ))}
        </div>
      </div>

      {/* Locality type */}
      <div className="mb-4">
        <h3 className="text-[#2A2A2A] text-lg sm:text-[20px] font-medium mb-2">Locality Type</h3>
        <div className="flex flex-wrap gap-2 sm:gap-[15px]">
          {localityTypes.map((type) => {
            const isChecked = selectedTypes.includes(type);
            return (
              <label
                key={type}
                className="flex flex-col items-center gap-2 text-sm font-medium text-[#2A2A2A] cursor-pointer"
              >
                {type}
                <div
                  onClick={() => {
                    if (type === 'All') {
                      setSelectedTypes(['All']);
                    } else {
                      const newTypes = isChecked
                        ? selectedTypes.filter((t) => t !== type)
                        : [...selectedTypes.filter((t) => t !== 'All'), type];
                      setSelectedTypes(newTypes);
                    }
                  }}
                  className={`w-[18px] h-[18px] rounded-[4px] border-1 flex items-center justify-center ${
                    isChecked ? 'bg-[#7065F0] border-[#7065F0]' : 'border-[#B4B4B4]'
                  }`}
                >
                  {isChecked && <span className="text-white text-[12px] leading-none">✓</span>}
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* switch */}
      <div className="mb-4">
        <p className="text-lg sm:text-[20px] font-medium text-[#3C3C3C] leading-[150%]">Switch</p>
        <div className="mt-2 flex">
          <label className="flex flex-col items-center gap-2 mr-4 sm:mr-6">
            <span className="bg-green-200 text-[14px] rounded-[6px] text-[#008767] px-4 py-[0.8px]">
              Enable
            </span>
            <input
              type="radio"
              name="status"
              checked={status === 1}
              onChange={() => setStatus(1)}
            />
          </label>
          <label className="flex flex-col items-center gap-2 ml-2 sm:ml-4">
            <span className="bg-red-200 text-[14px] rounded-[6px] text-[#DF0404] px-4 py-[0.8px]">
              Disable
            </span>
            <input
              type="radio"
              name="status"
              checked={status === 0}
              onChange={() => setStatus(0)}
            />
          </label>
        </div>
      </div>

      {/* sort date */}
      <div className="flex flex-col w-full mb-[3px]">
        <h2
          className="text-[#3C3C3C] text-lg sm:text-[20px] font-weight-five leading-[150%]
         h-[30px]"
        >
          Short by Date
        </h2>

        <div className="flex gap-1 w-full">
          <div className="flex flex-col bg-[#F4F5F5] w-1/2 pl-2 sm:pl-[14px] ">
            <label className="text-[12px] text-[#848794] -tracking-[1%] pt-[6.46px]">From</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="pb-[12.65px] pr-2 sm:pr-[18px]"
            />
          </div>
          <div className="flex flex-col w-1/2 bg-[#F4F5F5] pl-2 sm:pl-[14px]">
            <label className="text-[12px] text-[#848794] -tracking-[1%] pt-[6.46px]">To</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="pb-[12.65px] pr-2 sm:pr-[18px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalityFilterCard;