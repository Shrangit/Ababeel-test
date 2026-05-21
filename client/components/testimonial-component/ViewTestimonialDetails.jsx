'use client';
import React from 'react';
import Image from 'next/image';
import crossIcon from '@/public/logos/queryIcon/cross_icon.svg';
import StarRatingDisplay from './StarRatingDisplay';
import defaultProfile from '@/public/default-profile.png';

const ViewTestimonialDetails = ({ isOpen, onClose, testimonial }) => {
  if (!isOpen || !testimonial) return null;

  const {
    image_url,
    customer_name,
    property_name,
    rating,
    created_at,
    description = '',
  } = testimonial;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="relative bg-white rounded-2xl shadow-2xl w-[90%] max-w-lg px-6 py-7 animate-fadeIn">
        {/* Close Icon */}
        <Image
          src={crossIcon}
          alt="close"
          width={22}
          height={22}
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer hover:scale-110 transition"
        />

        {/* Profile Section */}
        <div className="flex flex-col items-center">
          <div className="w-[90px] h-[90px] rounded-full overflow-hidden mb-3">
            {image_url ? (
              <Image
                src={image_url}
                alt="cityImage"
                width={100}
                height={100}
                className="rounded-full object-cover aspect-square"
              />
            ) : (
              <Image
                src={defaultProfile}
                alt="cityImage"
                width={100}
                height={100}
                className="rounded-full object-cover aspect-square"
              />
            )}
          </div>
          <p className="text-xl font-semibold text-[#111827]">{customer_name}</p>
          <p className="text-sm text-gray-500">{property_name}</p>
        </div>

        {/* Divider */}
        <hr className="my-5 border-gray-200" />

        {/* Rating */}
        <div className="mb-3">
          <h4 className="text-sm font-semibold text-[#374151] mb-1">Rating</h4>
          <StarRatingDisplay rating={rating} />
        </div>

        {/* Date */}
        <div className="mb-3 text-sm text-gray-600">
          <span className="font-medium text-gray-700">Date:</span>{' '}
          {new Date(created_at).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </div>

        {/* Description */}
        {description && (
          <div className="text-sm text-gray-600 w-full">
            <h4 className="font-medium text-gray-700 mb-1">Feedback</h4>
            <div className="max-h-40 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
              <p className="text-gray-500 whitespace-pre-line break-words">{description}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewTestimonialDetails;
