'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import ViedoCameraIcon from '@/public/citylogos/viedoCamera.svg';
import EditCityIcon from '@/public/citylogos/editCity.svg';
import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import BuildingIcon from '@/public/citylogos/mdi_building.svg';
import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
// import LeftArrowIcon from '@/public/citylogos/left-arrow.svg';
// help me import left arrow and right arrow from lucid react
import {ArrowLeft, ArrowRight} from 'lucide-react';
// Add left arrow icon
// import RightArrowIcon from '@/public/citylogos/right-arrow.svg'; // Add right arrow icon
import { useDispatch, useSelector } from 'react-redux';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { deleteCity, getCityDetail } from '@/redux/store/features/city/citySlices';
import dummyBgImage from '@/public/dummy_bg_image.png';
import { toast } from 'sonner';
import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
import * as FaIcons from 'react-icons/fa';

const page = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const router = useRouter();
  const [showVideo, setShowVideo] = useState(false);
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    dispatch(getCityDetail(id));
  }, [id]);

  const { singleCity } = useSelector((state) => state.city);

  // Reset image index when city changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [singleCity]);

  const handleShare = () => {
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}${pathname}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullUrl);
      toast.success('City details link copied! Share it with anyone');
    } else {
      toast.error('Failed to copy the URL');
    }

    const message = `Check out this city details:\n${fullUrl}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

    const popupWidth = 600;
    const popupHeight = 400;
    const left = window.innerWidth / 2 - popupWidth / 2;
    const top = window.innerHeight / 1 - popupHeight / 1;

    window.open(
      whatsappUrl,
      'ShareOnWhatsApp',
      `width=${popupWidth},height=${popupHeight},top=${top},left=${left},toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes`
    );
  };

  const handleDeleteClick = () => {
    setIsModalOpen(true);
  };

  const nextImage = () => {
    if (singleCity?.image_urls?.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % singleCity.image_urls.length
      );
    }
  };

  const prevImage = () => {
    if (singleCity?.image_urls?.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex - 1 + singleCity.image_urls.length) % singleCity.image_urls.length
      );
    }
  };

  const currentImage = singleCity?.image_urls?.[currentImageIndex] || null;

  return (
    <div>
      <div className="mt-4 flex w-full pl-9 items-center gap-2">
        <span
          className="font-medium text-[16px] md:text-[20px] text-[#8E8E8E] cursor-pointer"
          onClick={() => router.push('/admin/city-list')}
        >
          City List
        </span>
        <div className="flex gap-2 items-center justify-center">
          <span>
            <Image src={strackTraceIcon} alt="arrowIcon" className="w-3 h-3 md:w-full md:h-full" />
          </span>
          <span className="text-[#000929] text-[16px] md:text-[20px] font-medium cursor-pointer">
            City Detail
          </span>
        </div>
      </div>

      <div className="w-[95%] mx-auto mt-3 bg-[#FFFFFF] rounded-[34px] p-[34px] flex flex-col border-[0.5px] border-[#D3CFFA]">
        <div>
          {/* Image Section */}
          <div className="w-full h-[180px] md:h-[260px] lg:h-[456px] rounded-[19px] overflow-hidden relative">
            {showVideo && singleCity?.video_url ? (
              <>
                <video
                  src={singleCity.video_url}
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
                <Image
                  src={currentImage || dummyBgImage}
                  alt="City"
                  fill
                  className="object-cover"
                />
                
                {/* Navigation Arrows - Only show if multiple images exist */}
                {singleCity?.image_urls?.length > 1 && (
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
                {singleCity?.image_urls?.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 
                    bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {singleCity.image_urls.length}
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
                    if (singleCity?.video_url === null) {
                      toast.warning('Video not available!');
                    }
                    setShowVideo(!showVideo);
                  }}
                />
              </button>
              <button
                className="flex justify-center items-center bg-[#F1F0FE] border
               border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
              >
                <Image src={EditCityIcon} alt="edit" className="w-[17px] h-[18px]" 
                  onClick={() => router.push(`/admin/add-city?city_id=${id}`)}
                />
              </button>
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

          {/* City Tier & Name */}
          <div className="mt-7">
            <span className="px-2 py-[6px] rounded-[10px] bg-[#F1F0FE] text-[#7065F0] text-[14px] font-medium">
              {singleCity?.category || 'Tier not get'}
            </span>
            <h2 className="text-[#1E1E1E] text-[20px] font-medium mt-2">
              {singleCity?.name || 'Name not get'}
            </h2>
          </div>

          {/* Description */}
          <div className="mt-7">
            <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2.5">City Description</h3>
            <p className="text-[#818181] text-[14px] font-normal leading-[20px] tracking-[0.14px] text-justify">
              {singleCity?.description || 'description not get'}
            </p>
          </div>

          {/* Features List */}
          <div className="mt-6">
            <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2">Additional Features</h3>
            <ul className="space-y-2">
              {singleCity?.features?.length > 0 ? (
                singleCity.features.map((feature, idx) => {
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
            <h3 className="text-[#3C3C3C] font-medium text-[15px] mb-3 leading-[1]">
              Listing Date
            </h3>
            <p className="text-[#818181] text-sm leading-[20px]">
              {new Date(singleCity?.created_at).toLocaleString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteCity(id));
          setIsModalOpen(false);
          router.push('/admin/city-list');
        }}
        entityType="City"
        entity="city"
      />
    </div>
  );
};

export default page;