'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import ViedoCameraIcon from '@/public/citylogos/viedoCamera.svg';
import EditCityIcon from '@/public/citylogos/editCity.svg';
import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import MoneyIcon from '@/public/citylogos/tdesign_money.svg';
import TrainIcon from '@/public/citylogos/tabler_train-filled.svg';
import GraphIcon from '@/public/citylogos/mdi_graph-line.svg';
import BuildingIcon from '@/public/citylogos/mdi_building.svg';
import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { deleteCity } from '@/redux/store/features/city/citySlices';
import dummyBgImage from '@/public/dummy_bg_image.png';
import { toast } from 'sonner';
import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
import { getPropertyById } from '@/redux/store/features/admin-property/propertySlice';
import * as FaIcons from 'react-icons/fa';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const page = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const router = useRouter();
  const [showVideo, setShowVideo] = useState(false);
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    dispatch(getPropertyById(id));
  }, [id]);

  const { singleProperty } = useSelector((state) => state.properties);


  useEffect(() => {
    setCurrentImageIndex(0);
  }, [singleProperty]);

  const handleShare = () => {
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}${pathname}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullUrl);
      toast.success('Property details link copied!');
    }
    const message = `Check out this property:\n${fullUrl}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(
      whatsappUrl,
      'ShareOnWhatsApp',
      `width=600,height=400,toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes`
    );
  };

  const nextImage = () => {
    if (singleProperty?.image_urls?.length > 0) {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % singleProperty.image_urls.length);
    }
  };

  const prevImage = () => {
    if (singleProperty?.image_urls?.length > 0) {
      setCurrentImageIndex(
        (prevIndex) =>
          (prevIndex - 1 + singleProperty.image_urls.length) % singleProperty.image_urls.length
      );
    }
  };

  const currentImage = singleProperty?.image_urls?.[currentImageIndex] || null;

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mt-4 flex w-full pl-9 items-center gap-2">
        <span
          className="font-medium text-[16px] md:text-[20px] text-[#8E8E8E] cursor-pointer"
          onClick={() => router.push('/admin/admin-property-list')}
        >
          Property List
        </span>
        <div className="flex gap-2 items-center">
          <Image src={strackTraceIcon} alt="arrowIcon" className="w-3 h-3" />
          <span className="text-[#000929] text-[16px] md:text-[20px] font-medium">
            Property Detail
          </span>
        </div>
      </div>

      {/* Main Card */}
      <div className="w-[95%] mx-auto mt-3 bg-white rounded-[34px] p-[34px] border border-[#D3CFFA]">
        {/* Image/Video */}
        <div className="w-full h-[180px] md:h-[260px] lg:h-[456px] rounded-[19px] overflow-hidden relative">
          {showVideo && singleProperty?.video_url ? (
            <>
              <video
                src={singleProperty.video_url}
                controls
                autoPlay
                className="w-full h-full object-cover rounded-[19px]"
              />
              <button
                onClick={() => setShowVideo(false)}
                className="absolute top-4 left-4 px-3 py-1
                         cursor-pointer bg-white text-[#FF3B30] text-sm rounded-md shadow-md border border-[#FF3B30] hover:bg-[#ffeaea]"
              >
                Close Video
              </button>
            </>
          ) : (
            <>
              <Image src={currentImage || dummyBgImage} alt="City" fill className="object-cover" />

              {/* Navigation Arrows - Only show if multiple images exist */}
              {singleProperty?.image_urls?.length > 1 && (
                <>
                  {/* Left Arrow */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 
                             bg-black/50 hover:bg-black/70 text-white p-2 rounded-full 
                             transition-all duration-200 cursor-pointer"
                  >
                    {/* <Image 
                               src={ArrowLeft} 
                               alt="Previous" 
                               width={20} 
                               height={20} 
                               className="w-5 h-5"
                             /> */}
                    <ArrowLeft className="w-5 h-5" />
                  </button>

                  {/* Right Arrow */}
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 
                             bg-black/50 hover:bg-black/70 text-white p-2 rounded-full 
                             transition-all duration-200 cursor-pointer"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Image Counter */}
              {singleProperty?.image_urls?.length > 1 && (
                <div
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 
                           bg-black/70 text-white px-3 py-1 rounded-full text-sm"
                >
                  {currentImageIndex + 1} / {singleProperty.image_urls.length}
                </div>
              )}
            </>
          )}

          <div className="absolute top-4 right-4 flex gap-3">
            <button
              className="flex justify-center 
                     items-center bg-[#F1F0FE] border border-[#D3CFFA] w-[36px]
                      h-[38px] rounded-lg shadow-md cursor-pointer"
            >
              <Image
                src={ViedoCameraIcon}
                alt="viedoIcon"
                className="w-[26px] h-[25px]"
                onClick={() => {
                  if (singleProperty?.video_url === null) {
                    toast.warning('Video not available!');
                  }
                  setShowVideo(!showVideo);
                }}
              />
            </button>
            {/* <button
              className="flex justify-center items-center bg-[#F1F0FE] border
                      border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
            >
              <Image
                src={EditCityIcon}
                alt="edit"
                className="w-[17px] h-[18px]"
                onClick={() => router.push(`/admin/add-city?city_id=${id}`)}
              />
            </button> */}
            <button
              className="flex justify-center items-center bg-[#F1F0FE] border 
                     border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md  cursor-pointer"
              onClick={handleShare}
            >
              <Image src={shareIcon} alt="edit" className="w-[18px] h-[18px]" />
            </button>
            <button
              className="flex justify-center items-center bg-[#FCE6E6] border
                      border-[#FF3B30] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
              onClick={() => handleDeleteClick()}
            >
              <Image src={deleteIcon} alt="edit" className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>

        {/* Title & Category */}
        <div className="mt-7">
          <span className="px-2 py-[6px] rounded-[10px] bg-[#F1F0FE] text-[#7065F0] text-[14px] font-medium">
            {singleProperty?.category}
          </span>
          <h2 className="text-[#1E1E1E] text-[20px] font-medium mt-2">{singleProperty?.name}</h2>
          <p className="text-[#7065F0] text-sm mt-1">{singleProperty?.property_type}</p>
        </div>

        {/* Property Info Grid */}
        {/* <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-[#555]">
          <p>
            <b>Price:</b> ₹{singleProperty?.price?.toLocaleString()}
          </p>
          <p>
            <b>Size:</b> {singleProperty?.square_foot} sq.ft
          </p>
          <p>
            <b>Floors:</b> {singleProperty?.floor}
          </p>
          {singleProperty?.bedrooms !== null && <p>
            <b>Bedrooms:</b> {singleProperty?.bedrooms}
          </p>}
          <p>
            <b>Bathrooms:</b> {singleProperty?.bathrooms}
          </p>
          <p>
            <b>Max Rooms:</b> {singleProperty?.max_rooms}
          </p>
          <p>
            <b>Facing:</b> {singleProperty?.facing}
          </p>
        </div> */}

        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-[#555]">
          {singleProperty?.price && (
            <p>
              <b>Price:</b> ₹{singleProperty?.price?.toLocaleString()}
            </p>
          )}
          {singleProperty?.square_foot && (
            <p>
              <b>Size:</b> {singleProperty?.square_foot} sq.ft
            </p>
          )}
          {singleProperty?.floors && (
            <p>
              <b>Floors:</b> {singleProperty?.floors}
            </p>
          )}
          {singleProperty?.bedrooms && (
            <p>
              <b>Bedrooms:</b> {singleProperty?.bedrooms}
            </p>
          )}
          {singleProperty?.bathrooms && (
            <p>
              <b>Bathrooms:</b> {singleProperty?.bathrooms}
            </p>
          )}
          {singleProperty?.max_rooms && (
            <p>
              <b>Max Rooms:</b> {singleProperty?.max_rooms}
            </p>
          )}
          {singleProperty?.property_facing && (
            <p>
              <b>Facing:</b> {singleProperty?.property_facing}
            </p>
          )}
        </div>

        {/* Address */}
        <div className="mt-7">
          <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2">Property Address</h3>
          <p className="text-[#818181] text-[14px]">
            {singleProperty?.property_address || 'Address not available'}
          </p>
        </div>

        {/* Features */}
        <div className="mt-6">
          <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2">Additional Features</h3>
          <ul className="space-y-2">
            {singleProperty?.additional_features?.length > 0 ? (
              singleProperty.additional_features.map((feature, idx) => {
                const Icon = feature.icon?.name ? FaIcons[feature.icon.name] : BuildingIcon;
                return (
                  <li key={idx} className="flex items-center gap-3 text-[#818181] text-sm">
                    {Icon ? (
                      <Icon className="w-5 h-5 text-[#7065F0]" />
                    ) : (
                      <Image src={BuildingIcon} alt="feature" className="w-5 h-5" />
                    )}
                    {feature.text}
                  </li>
                );
              })
            ) : (
              <p className="text-[#aaa] text-sm">No additional features listed.</p>
            )}
          </ul>
        </div>

        {/* Listing Date */}
        <div className="mt-7">
          <h3 className="text-[#3C3C3C] font-medium text-[15px] mb-2">Listing Date</h3>
          <p className="text-[#818181] text-sm">
            {singleProperty?.created_at
              ? new Date(singleProperty.created_at).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })
              : '-'}
          </p>
        </div>
      </div>

      {/* Delete Modal */}
      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteCity(id));
          setIsModalOpen(false);
          router.push('/admin/admin-property-list');
        }}
        entityType="Property"
        entity="property"
      />
    </div>
  );
};

export default page;
