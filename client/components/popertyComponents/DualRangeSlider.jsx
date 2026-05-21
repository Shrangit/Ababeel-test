// 'use client';
// import React, { useState } from 'react';

// const DualRangeSlider = ({setMinValue, setMaxValue, minValue, maxValue}) => {
//   const min = 0;
//   const max = 100000;
//   const step = 1000;

//   const handleMinChange = (e) => {
//     const value = Math.min(Number(e.target.value), maxValue - step);
//     setMinValue(value);
//   };

//   const handleMaxChange = (e) => {
//     const value = Math.max(Number(e.target.value), minValue + step);
//     setMaxValue(value);
//   };

//   return (
//     <div className="w-full md:w-full lg:w-[212px] mx-auto">
//       <label className="text-[16px] text-[#000929] font-medium">Custom Price Range :</label>

//       {/* Slider Track */}
//       <div className="relative h-[30px] flex items-center">
//         {/* Base Track */}
//         <div className="absolute w-full h-[6px] bg-[#E0E0E0] rounded" />
        
//         {/* Highlighted Range */}
//         <div
//           className="absolute h-[6px] bg-[#7757F4] rounded"
//           style={{
//             left: `${(minValue / max) * 100}%`,
//             width: `${((maxValue - minValue) / max) * 100}%`,
//           }}
//         />

//         {/* Min Thumb */}
//         <input
//           type="range"
//           min={min}
//           max={max}
//           step={step}
//           value={minValue}
//           onChange={handleMinChange}
//           className="range-thumb w-full absolute pointer-events-none appearance-none bg-transparent"
//           style={{ zIndex: minValue > max - 1000 ? 10 : 20 }}
//         />

//         {/* Max Thumb */}
//         <input
//           type="range"
//           min={min}
//           max={max}
//           step={step}
//           value={maxValue}
//           onChange={handleMaxChange}
//           className="range-thumb w-full absolute pointer-events-none appearance-none bg-transparent"
//           style={{ zIndex: minValue > max - 1000 ? 20 : 10 }}
//         />
//       </div>

//       {/* Display Values */}
//       <div className="flex items-center mt-2 space-x-2">
//         <input
//           type="text"
//           value={`₹ ${minValue}`}
//           className="w-full border border-[#CBCBCB] rounded-[5px] px-2 py-1 text-[14px] text-[#5D7186]"
//           readOnly
//         />
//         <span className="text-sm text-[#687D92]">to</span>
//         <input
//           type="text"
//           value={`₹ ${maxValue}`}
//           className="w-full border border-[#CBCBCB] rounded-[5px] px-2 py-1 text-[14px] text-[#5D7186]"
//           readOnly
//         />
//       </div>

//       {/* Slider styling */}
//       <style jsx>{`
//         .range-thumb::-webkit-slider-thumb {
//           appearance: none;
//           pointer-events: auto;
//           height: 18px;
//           width: 18px;
//           border-radius: 50%;
//           background-color: #7757F4;
//           cursor: pointer;
//           margin-top: -8.1px;
//         }
//         .range-thumb::-moz-range-thumb {
//           pointer-events: auto;
//           height: 14px;
//           width: 14px;
//           border-radius: 50%;
//           background-color: #7757F4;
//           cursor: pointer;
//         }
//         .range-thumb::-webkit-slider-runnable-track {
//           height: 1px;
//         }
//         .range-thumb::-moz-range-track {
//           height: 1px;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default DualRangeSlider;

'use client';
import React from 'react';

const DualRangeSlider = ({ setMinValue, setMaxValue, minValue, maxValue, minLimit = 0, maxLimit = 100000 }) => {
  // ensure numeric
  const min = Number(minLimit) || 0;
  const max = Number(maxLimit) || 100000;

  // compute step: choose a sensible step based on range
  const range = Math.max(max - min, 1);
  let step = 1000;
  if (range <= 1000) step = 10;
  else if (range <= 10000) step = 100;
  else if (range <= 100000) step = 1000;
  else step = Math.round(range / 100); // fallback

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxValue - step);
    setMinValue(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minValue + step);
    setMaxValue(value);
  };

  // percentage helpers for highlighted track
  const toPercent = (value) => ((value - min) / (max - min)) * 100;

  return (
    <div className="w-full md:w-full lg:w-[212px] mx-auto">
      <label className="text-[16px] text-[#000929] font-medium">Custom Price Range :</label>

      {/* Slider Track */}
      <div className="relative h-[30px] flex items-center mt-3">
        {/* Base Track */}
        <div className="absolute w-full h-[6px] bg-[#E0E0E0] rounded" />

        {/* Highlighted Range */}
        <div
          className="absolute h-[6px] bg-[#7757F4] rounded"
          style={{
            left: `${toPercent(minValue > min ? minValue : min)}%`,
            width: `${toPercent(maxValue) - toPercent(minValue > min ? minValue : min)}%`,
          }}
        />

        {/* Min Thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minValue}
          onChange={handleMinChange}
          className="range-thumb w-full absolute appearance-none bg-transparent"
          style={{ zIndex: minValue > max - step ? 10 : 20 }}
        />

        {/* Max Thumb */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxValue}
          onChange={handleMaxChange}
          className="range-thumb w-full absolute appearance-none bg-transparent"
          style={{ zIndex: minValue > max - step ? 20 : 10 }}
        />
      </div>

      {/* Display Values */}
      <div className="flex items-center mt-2 space-x-2">
        <input
          type="text"
          value={`₹ ${minValue}`}
          className="w-full border border-[#CBCBCB] rounded-[5px] px-2 py-1 text-[14px] text-[#5D7186]"
          readOnly
        />
        <span className="text-sm text-[#687D92]">to</span>
        <input
          type="text"
          value={`₹ ${maxValue}`}
          className="w-full border border-[#CBCBCB] rounded-[5px] px-2 py-1 text-[14px] text-[#5D7186]"
          readOnly
        />
      </div>

      {/* Slider styling */}
      <style jsx>{`
        .range-thumb::-webkit-slider-thumb {
          appearance: none;
          pointer-events: auto;
          height: 18px;
          width: 18px;
          border-radius: 50%;
          background-color: #7757F4;
          cursor: pointer;
          margin-top: -8.1px;
        }
        .range-thumb::-moz-range-thumb {
          pointer-events: auto;
          height: 14px;
          width: 14px;
          border-radius: 50%;
          background-color: #7757F4;
          cursor: pointer;
        }
        .range-thumb::-webkit-slider-runnable-track {
          height: 1px;
        }
        .range-thumb::-moz-range-track {
          height: 1px;
        }
      `}</style>
    </div>
  );
};

export default DualRangeSlider;
