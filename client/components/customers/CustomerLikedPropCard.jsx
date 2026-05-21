'use client';
import Image from 'next/image';
import React, { useState } from 'react';
// import editBtn from '@/public/images/edit_btn.svg';
import bedIcon from '@/public/customerCardIcon/bed_icon.svg';
import bathIcon from '@/public/customerCardIcon/bath_icon.svg';
import floorIcon from '@/public/customerCardIcon/floor_icon.svg';
import ftIcon from '@/public/customerCardIcon/ft_icon.svg';
import homeIcon from '@/public/customerCardIcon/home_icon.svg';
import arrow from '@/public/customerCardIcon/moredetailArrow.svg';
import { ChevronDown } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';

const CustomerLikedPropCard = () => {
  const router = useRouter();
  const { data } = useSelector((state) => state.customerDetails);

  const likedProperties = data?.liked_properties || [];
  const [showAll, setShowAll] = useState(false);

  // slice if not showing all
  const visibleProperties = showAll ? likedProperties : likedProperties.slice(0, 4);

  console.log(visibleProperties)

  return (
    <div className="mt-[32px] ">
      <div className="flex justify-between items-center mb-2 gap-2">
        <h2 className="text-[14px] md:text-[20px] text-[#000929] font-semibold whitespace-nowrap">
          Customer&apos;s Liked Properties{' '}
          <span className="text-[#AEAEAE] font-medium">({likedProperties.length})</span>
        </h2>

        {/* show See all only if more than 4 */}
        {likedProperties.length > 4 && (
          <button
            className="text-[#7065F0] text-[12px] md:text-sm whitespace-nowrap flex items-center gap-1 cursor-pointer"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'Show less' : 'See all'} <ChevronDown size={17} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[6px]">
        {visibleProperties.map((property, ind) => (
          <div
            key={ind}
            className="rounded-[5.6px] border border-gray-200 shadow-sm overflow-hidden bg-white"
          >
            {/* Property image with badge */}
            <div className="relative w-full h-[170px]">
              <img
                src={property?.s3_url}
                alt="propertyImage"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span
                className={`absolute top-2 left-2 text-xs font-semibold leading-[12px] px-[10px] py-[4px] rounded text-white ${
                  property.sale_status === 0 ? 'bg-[#FF3B30]' : 'bg-[#5CC184]'
                }`}
              >
                {property?.sale_status === 1 ? 'For Sale' : 'Sold'}
              </span>
              {/* <span className="absolute right-2 top-2">
                {property.sold ? '' : <Image src={editBtn} alt="editBtn" />}
              </span> */}
            </div>

            {/* Property info */}
            <div className="pl-2 mt-[20px] mb-[10px]">
              <div className="flex whitespace-nowrap items-center gap-2 h-[69px] mb-[10px]">
                <Image src={homeIcon} alt="homeIcon" className="w-12 h-12" />

                <div className="flex flex-col">
                  <h3 className="font-semibold text-[14px] text-[#000929]">{property.name}</h3>
                  <p className="text-[12px] text-[#888888]">{property.site_name}</p>
                </div>
              </div>

              <div className="relative flex flex-wrap w-full gap-[2.5px] text-[12px] text-[#444] pb-[20px] border-b border-b-[#EAEDF1]">
                <span className="flex  items-center border gap-[4px] border-[#EAEDF1] px-[5px] py-[3px] rounded-[4px]">
                  <Image src={bedIcon} alt="bedIcon" /> {property?.bedrooms} Beds
                </span>
                <span className="flex items-center border gap-[4px] border-[#EAEDF1] px-[5px] py-[3px] rounded-[4px]">
                  <Image src={bathIcon} alt="bathIcon" /> {property?.bathrooms} Bath
                </span>
                <span className="flex items-center border gap-[4px] border-[#EAEDF1] px-[5px] py-[3px] rounded-[4px]">
                  <Image src={ftIcon} alt="ftIcon" /> {property?.square_foot} fit
                </span>
                <span className="flex items-center border gap-[4px] border-[#EAEDF1] px-[5px] py-[3px] rounded-[4px]">
                  <Image src={floorIcon} alt="floorIcon" /> {property?.floor} Floor
                </span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span
                  className={`text-[15px] font-medium pl-2 ${
                    property.sold ? 'line-through text-gray-400' : 'text-[#000929]'
                  }`}
                >
                  ₹{property?.price || 'error'}
                </span>
                <button
                  className="text-[#7065F0] text-sm pr-3 cursor-pointer flex gap-2 items-center"
                  onClick={() => router.push(`/admin/admin-property-details/${property.property_id}`)}
                >
                  More Detail <Image src={arrow} alt="arrowIcon" className="w-[14px] h-[12px]" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerLikedPropCard;
