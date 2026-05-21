// 'use client';
// import React, { useState } from 'react';
// import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
// import Image from 'next/image';
// import { Search, ChevronDown, X } from 'lucide-react';

// const TextReviewListFilterCard = ({ onClose, onApplyFilters }) => {
//   const [status, setStatus] = useState('');

//   const StatusRadioItem = ['Approved', 'Not Approved'];

//   onApplyFilters(status)

//   const onClearFilters = () => {
//     setStatus('');
//   };

//   return (
//     <div className="w-[350px] md:w-[454px] top-[2rem] h-fit bg-white py-6 px-9 rounded-[6px] shadow-xl relative">
//       {/* Header */}
//       <div className="flex justify-end -mt-[8px] -mr-1 gap-[20px] items-center">
//         <div
//           className="items-center h-[18px] underline text-[14px] text-[#3C3C3C] -tracking-[1%] cursor-pointer"
//           onClick={onClearFilters}
//         >
//           Clear Filter
//         </div>
//         <Image src={crossIcon} alt="crossIcon" onClick={onClose} className="cursor-pointer" />
//       </div>

//       <h2 className="text-[32px] font-semibold mb-[14px]">Apply Filter</h2>

//       {/* Status */}
//       <div>
//         <p className="text-[20px] font-weight-five leading-[150%] text-[#3C3C3C]">Status</p>

//         <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
//           {StatusRadioItem?.map((option) => (
//             <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
//               <span
//                 className={`text-[14px] font-[400] px-2 py-1 rounded-[5px] ${
//                   {
//                     'Approved': 'text-[#008767] bg-[#008767]/10',
//                     'Not Approved': 'text-[#DF0404] bg-[#DF0404]/10',
//                   }[option] || 'text-[#A5A5A5]'
//                 }`}
//               >
//                 {option}
//               </span>

//               <input
//                 type="radio"
//                 name="status"
//                 value={option}
//                 checked={status === option}
//                 onChange={() => setStatus(option)}
//                 className="accent-[#7065F0]"
//               />
//             </label>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TextReviewListFilterCard;

'use client';
import React, { useState, useEffect } from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';

const TextReviewListFilterCard = ({ onClose, onApplyFilters }) => {
  const [status, setStatus] = useState('');
  const StatusRadioItem = ['Approved', 'Not Approved'];

  //  Auto apply filter whenever status changes
  useEffect(() => {
    let is_approved = null;
    if (status === 'Approved') is_approved = 1;
    if (status === 'Not Approved') is_approved = 0;

    // Show instant optimistic feedback
    onApplyFilters({ is_approved });
  }, [status]);

  const onClearFilters = () => {
    setStatus('');
    onApplyFilters({ is_approved: null }); // Reset all filters
  };

  return (
    <div className="w-[350px] md:w-[454px] top-[2rem] h-fit bg-white py-6 px-9 rounded-[6px] shadow-xl relative">
      {/* Header */}
      <div className="flex justify-end -mt-[8px] -mr-1 gap-[20px] items-center">
        <div
          className="items-center h-[18px] underline text-[14px] text-[#3C3C3C] -tracking-[1%] cursor-pointer"
          onClick={onClearFilters}
        >
          Clear Filter
        </div>
        <Image src={crossIcon} alt="crossIcon" onClick={onClose} className="cursor-pointer" />
      </div>

      <h2 className="text-[32px] font-semibold mb-[14px]">Apply Filter</h2>

      {/* Status */}
      <div>
        <p className="text-[20px] font-medium leading-[150%] text-[#3C3C3C]">Status</p>

        <div className="flex gap-[40px] flex-wrap mt-[4px] mb-[16px] text-[#333A54]">
          {StatusRadioItem?.map((option) => (
            <label key={option} className="flex flex-col items-center gap-1 cursor-pointer">
              <span
                className={`text-[14px] font-[400] px-2 py-1 rounded-[5px] ${
                  {
                    Approved: 'text-[#008767] bg-[#008767]/10',
                    'Not Approved': 'text-[#DF0404] bg-[#DF0404]/10',
                  }[option]
                }`}
              >
                {option}
              </span>

              <input
                type="radio"
                name="status"
                value={option}
                checked={status === option}
                onChange={() => setStatus(option)}
                className="accent-[#7065F0]"
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TextReviewListFilterCard;
