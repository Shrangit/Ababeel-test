'use client';
import Image from 'next/image';
import React from 'react';
import propertyImage from '@/public/images/propertyImg.svg';
import editBtn from '@/public/images/edit_btn.svg';
import bedIcon from '@/public/customerCardIcon/bed_icon.svg';
import bathIcon from '@/public/customerCardIcon/bath_icon.svg';
import floorIcon from '@/public/customerCardIcon/floor_icon.svg';
import ftIcon from '@/public/customerCardIcon/ft_icon.svg';
import cardarrowIcon from '@/public/propertyIcons/cardarrow.svg';
import homeIcon from '@/public/customerCardIcon/home_icon.svg';
import { useRouter } from 'next/navigation';

const PropertiesCard = ({ properties, pagination }) => {
  const router = useRouter();

  // Format price to Indian Rupee format
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Function to get the first image URL from assets
  // inside PropertiesCard component

  // Function to get the first image URL from assets or image_urls
  const getImageUrl = (property) => {
    // 1) If API returns image_urls (array of strings)
    if (
      property.image_urls &&
      Array.isArray(property.image_urls) &&
      property.image_urls.length > 0
    ) {
      return property.image_urls[0]; // string URL
    }

    // 2) If `assets` is an array of strings (direct URLs)
    if (property.assets && Array.isArray(property.assets) && property.assets.length > 0) {
      if (typeof property.assets[0] === 'string') {
        return property.assets[0];
      }
      // 3) If assets is array of objects, try to find an image asset
      const imageAsset = property.assets.find((a) => a.type === 'image' || a.s3_url || a.url);
      if (imageAsset) {
        // prefer s3_url or url otherwise fallback to first object's s3_url/ url
        return (
          imageAsset.s3_url ||
          imageAsset.url ||
          (typeof imageAsset === 'string' ? imageAsset : null)
        );
      }
    }

    // 4) fallback to imported svg placeholder
    return propertyImage;
  };

  console.log('properties in view all property', properties);

  // Navigate based on source
  const handleNavigate = (property) => {
    if (property.source === 'admin') {
      router.push(`/admin/admin-property-details/${property.property_id}`);
    } else if (property.source === 'user') {
      router.push(`/admin/user-property-details/${property.property_id}`);
    }
  };

  if(properties.length === 0){
    return <h1 className='text-center h-screen w-full flex items-center justify-center
    text-2xl text-[#4E4E4E]
    '>No Properties Found</h1>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[8px]">
      {properties?.map((property, ind) => {
        const imageUrl = getImageUrl(property);

        // Determine sale status text and styling
        const status = property.sale_status === 0 ? 'Sold' : 'For Sale';
        const statusClass = property.sale_status === 1 ? 'bg-[#6BD6A6]' : 'bg-[#FF6161]';

        // Build details array based on available data
        const details = [];
        if (property.bedrooms) details.push({ icon: bedIcon, label: `${property.bedrooms} Beds` });
        if (property.bathrooms)
          details.push({ icon: bathIcon, label: `${property.bathrooms} Bath` });
        if (property.square_foot)
          details.push({ icon: ftIcon, label: `${property.square_foot} ft` });
        if (property.floor) details.push({ icon: floorIcon, label: `${property.floor} Floor` });

        return (
          <div
            key={ind}
            className="flex flex-col rounded-[8px] overflow-hidden border border-[#E0E0E0] shadow-sm h-full"
          >
            {/* Image and Badge */}
            <div className="relative">
              <Image
                src={imageUrl}
                alt="property"
                width={300}
                height={200}
                className="w-full h-[180px] object-cover"
              />
              <div
                className={`absolute top-2 left-2 text-white text-[12px] px-2 py-1 rounded-[4px] ${statusClass}`}
              >
                {status}
              </div>
              {/* {property.sale_status === 1 && (
                <Image src={editBtn} alt="edit" className="absolute top-2 right-2" />
              )} */}
            </div>

            {/* Card Content - This section will grow to fill available space */}
            <div className="flex flex-col flex-grow pl-[10px] pt-4">
              <div className="flex items-center mb-3 gap-[8px]">
                <Image src={homeIcon} alt="homeIcon" className="hidden md:block" />
                <div className="flex flex-col justify-center mt-1">
                  <h3 className="text-[#1A1A1A] text-[14px] font-semibold mt-1">
                    {property.property_name || property.name}
                  </h3>
                  <p className="text-[#777C90] text-[12px] mb-2">
                    {property.property_address || 'Address not available'}
                  </p>
                </div>
              </div>

              {/* Detail Tags */}
              {details.length > 0 && (
                <div className="flex flex-wrap gap-1 text-[12px] text-[#8E8E8E] mb-3">
                  {details.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-[3px] bg-[#F3F4F6] px-2 py-1 rounded-[4px] border border-[#E0E0E0]"
                    >
                      <Image src={item.icon} alt="icon" width={12} height={12} />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Price and Link - This section will stick to the bottom */}
            <div className="w-full h-[55px] text-[14px] border-t border-[#E0E0E0] mt-auto">
              <div className="flex h-full items-center justify-between pl-2">
                <div
                  className={
                    property.sale_status === 0
                      ? 'line-through text-[#A4A4A4]'
                      : 'text-[#1A1A1A] font-medium'
                  }
                >
                  {formatPrice(property.price)}
                </div>
                <div
                  className="text-[#7757F4] cursor-pointer font-medium text-[13px] hover:underline flex items-center gap-1 mr-2"
                  onClick={() => handleNavigate(property)}
                >
                  More Detail
                  <Image src={cardarrowIcon} alt="cardarrowIcon" className="ml-1" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PropertiesCard;
