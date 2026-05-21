import React from 'react';

const SharpStar = ({ className, fill }) => (
  <svg
    className={className}
    fill={fill || 'none'}
    stroke="currentColor"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 17.25l-5.126 3.026 1.374-5.888L3.75 9.724l6.032-.509L12 3.75l2.218 5.465 6.032.509-4.498 4.664 1.374 5.888L12 17.25z"
    />
  </svg>
);

const StarRatingDisplay = ({ rating }) => {
  return (
    <div className="flex space-x-[2px]">
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFull = rating >= starIndex;
        const isHalf = rating >= starIndex - 0.5 && rating < starIndex;

        return (
          <div key={starIndex} className="relative w-6 h-6">
            {/* Base - empty star */}
            <SharpStar className="text-gray-300 w-full h-full" fill="currentColor" />

            {/* Half star with left side clipping */}
            {isHalf && (
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: 'inset(0 50% 0 0)' }}
              >
                <SharpStar className="text-yellow-400 w-full h-full" fill="currentColor" />
              </div>
            )}

            {/* Full star */}
            {isFull && (
              <div className="absolute inset-0">
                <SharpStar className="text-yellow-400 w-full h-full" fill="currentColor" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StarRatingDisplay;
