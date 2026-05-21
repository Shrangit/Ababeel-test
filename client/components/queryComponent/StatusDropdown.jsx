// import { useState } from 'react';
// import { ChevronDown } from 'lucide-react';
// import axiosClient from '@/lib/utils/axiosClient';
// import { toast } from 'sonner';

// const StatusDropdown = ({ currentStatus, id, onUpdate }) => {
//   const [showDropdown, setShowDropdown] = useState(false);

//   const handleStatusChange = async (newStatus) => {
//     try {
//       const response = await axiosClient.post('/query/update-status', {
//         id,
//         status: newStatus,
//       });

//       if (response.data.success) {
//         onUpdate(newStatus); 
//         setShowDropdown(false);
//         toast.success(response?.data?.message)
//       } else {
//         toast.error(response.data.message);
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(error.message)
//     }
//   };

//   return (
//     <div className="relative inline-block">
//       <span
//         onClick={() => setShowDropdown(!showDropdown)}
//         className={`flex items-center gap-x-[8px] px-2.5 py-1 rounded-[6px] text-[14px] font-medium w-fit cursor-pointer
//           ${currentStatus === 0 ? 'text-[#DF0404] bg-red-200' : 'text-green-600 bg-green-200'}`}
//       >
//         {currentStatus === 0 ? 'Close' : 'Open'}
//         <ChevronDown className={`w-4 h-4 ${currentStatus === 0 ? "text-[#DF0404]" : "text-green-600"}`} />
//       </span>

//       {showDropdown && (
//         <div className="absolute z-10 mt-2 w-[78px] bg-white border border-gray-200 rounded-[6px] shadow-md">
//           <div
//             className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//             onClick={() => handleStatusChange(1)}
//           >
//             Open
//           </div>
//           <div
//             className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//             onClick={() => handleStatusChange(0)}
//           >
//             Close
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };


// export default StatusDropdown

import { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronDown } from 'lucide-react';
import axiosClient from '@/lib/utils/axiosClient';
import { toast } from 'sonner';

const StatusDropdown = ({ currentStatus, id, onUpdate }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [placement, setPlacement] = useState('bottom'); // 'bottom' | 'top'
  const triggerRef = useRef(null);
  const dropdownRef = useRef(null);

  const computePlacement = useCallback(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    // estimate dropdown height (fallback) or read actual if rendered
    const dropdownEl = dropdownRef.current;
    const estimatedDropdownHeight = dropdownEl
      ? dropdownEl.getBoundingClientRect().height
      : 160; // fallback

    // prefer bottom if enough space, otherwise top when more space above
    if (spaceBelow < estimatedDropdownHeight && spaceAbove > spaceBelow) {
      setPlacement('top');
    } else {
      setPlacement('bottom');
    }
  }, []);

  useEffect(() => {
    if (showDropdown) {
      // compute once when opening
      computePlacement();

      // recompute on scroll/resize because available space may change
      const onScrollResize = () => {
        computePlacement();
      };
      window.addEventListener('scroll', onScrollResize, true); // capture to detect scroll in ancestors
      window.addEventListener('resize', onScrollResize);

      return () => {
        window.removeEventListener('scroll', onScrollResize, true);
        window.removeEventListener('resize', onScrollResize);
      };
    }
  }, [showDropdown, computePlacement]);

  // close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(e.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [showDropdown]);

  const handleStatusChange = async (newStatus) => {
    try {
      const response = await axiosClient.post('/query/update-status', {
        id,
        status: newStatus,
      });

      if (response.data.success) {
        onUpdate(newStatus);
        setShowDropdown(false);
        toast.success(response?.data?.message);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="relative inline-block">
      <span
        ref={triggerRef}
        onClick={() => setShowDropdown((s) => !s)}
        className={`flex items-center gap-x-[8px] px-2.5 py-1 rounded-[6px] text-[14px] font-medium w-fit cursor-pointer
          ${currentStatus === 0 ? 'text-[#DF0404] bg-red-200' : 'text-green-600 bg-green-200'}`}
      >
        {currentStatus === 0 ? 'Close' : 'Open'}
        <ChevronDown className={`w-4 h-4 ${currentStatus === 0 ? 'text-[#DF0404]' : 'text-green-600'}`} />
      </span>

      {showDropdown && (
        <div
          ref={dropdownRef}
          // position above or below the trigger using Tailwind utility classes
          className={`absolute z-50 w-[78px] bg-white border border-gray-200 rounded-[6px] shadow-md
            ${placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'}`}
        >
          <div
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            onClick={() => handleStatusChange(1)}
          >
            Open
          </div>
          <div
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            onClick={() => handleStatusChange(0)}
          >
            Close
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusDropdown;
