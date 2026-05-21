// 'use client';
// import React, { useEffect, useState } from 'react';
// import Image from 'next/image';

// import ViedoCameraIcon from '@/public/citylogos/viedoCamera.svg';
// import EditCityIcon from '@/public/citylogos/editCity.svg';
// import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
// import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';

// import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
// import { useParams, usePathname, useRouter } from 'next/navigation';
// import { useDispatch, useSelector } from 'react-redux';
// import { deleteSite, getSingleSiteDetail } from '@/redux/store/features/sites/siteSlice';
// import dummyBgImage from '@/public/dummy_bg_image.png';
// import { toast } from 'sonner';
// import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
// import * as FaIcons from 'react-icons/fa';

// const page = () => {
//   const router = useRouter();
//   const { id } = useParams();
//   const dispatch = useDispatch();
//   const [showVideo, setShowVideo] = useState(false);
//   const pathname = usePathname();
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const { singleSite } = useSelector((state) => state.site);

//   console.log(singleSite);

//   useEffect(() => {
//     dispatch(getSingleSiteDetail(id));
//   }, [id]);

//   const handleShare = () => {
//     const baseUrl = window.location.origin;
//     const fullUrl = `${baseUrl}${pathname}`;

//     if (navigator.clipboard) {
//       navigator.clipboard.writeText(fullUrl);
//       toast.success('Site deatils link copied! Share it with anyone');
//     } else {
//       toast.error('Failed to copy the URL');
//     }

//     // WhatsApp-friendly clickable message
//     const message = `Check out this Site details:\n${fullUrl}`; // Full URL must be on its own line

//     const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

//     const popupWidth = 600;
//     const popupHeight = 400;
//     const left = window.innerWidth / 2 - popupWidth / 2;
//     const top = window.innerHeight / 1 - popupHeight / 1;

//     window.open(
//       whatsappUrl,
//       'ShareOnWhatsApp',
//       `width=${popupWidth},height=${popupHeight},top=${top},left=${left},toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes`
//     );
//   };

//   const handleDeleteClick = () => {
//     setIsModalOpen(true);
//   };

//   return (
//     <div>
//       <div className="mt-4 flex w-full pl-9 items-center gap-2">
//         <span
//           className="font-medium text-[16px] md:text-[20px] text-[#8E8E8E] cursor-pointer"
//           onClick={() => router.push('/admin/site-list')}
//         >
//           Site List
//         </span>
//         <div className="flex gap-2 items-center justify-center">
//           <span>
//             <Image src={strackTraceIcon} alt="arrowIcon" className="w-3 h-3 md:w-full md:h-full" />
//           </span>
//           <span className="text-[#000929] text-[16px] md:text-[20px] font-medium cursor-pointer">
//             Site Detail
//           </span>
//         </div>
//       </div>

//       <div className="w-[95%] mx-auto mt-3 bg-[#FFFFFF] rounded-[34px] p-[34px] flex flex-col border-[0.5px] border-[#D3CFFA]">
//         <div>
//           {/* Image Section */}
//           <div className="w-full h-[300px] md:h-[456px] rounded-[20px] overflow-hidden relative">
//             {showVideo && singleSite?.video_url ? (
//               <>
//                 <video
//                   src={singleSite?.video_url}
//                   controls
//                   autoPlay
//                   className="w-full h-full object-cover rounded-[19px]"
//                 />
//                 <button
//                   onClick={() => setShowVideo(false)}
//                   className="absolute top-4 left-4 px-3 py-1
//                   cursor-pointer bg-white text-[#FF3B30] text-sm rounded-md shadow-md border border-[#FF3B30] hover:bg-[#ffeaea]"
//                 >
//                   Close Video
//                 </button>
//               </>
//             ) : (
//               <Image
//                 src={singleSite?.image_url || dummyBgImage}
//                 alt="City"
//                 fill
//                 className="object-center"
//               />
//             )}
//             <div className="absolute top-4 right-4 flex gap-3">
//               <button
//                 className="flex justify-center items-center bg-[#F1F0FE] border
//                border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
//                 onClick={() => {
//                   if (singleSite?.video_url === null) {
//                     toast.warning('Viedo not available!');
//                   }
//                   setShowVideo(!showVideo);
//                 }}
//               >
//                 <Image src={ViedoCameraIcon} alt="viedoIcon" className="w-[26px] h-[25px]" />
//               </button>
//               <button
//                 className="flex justify-center items-center bg-[#F1F0FE] border
//                border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
//                onClick={() => router.push(`/admin/add-site?site_id=${id}`)}
//               >
//                 <Image src={EditCityIcon} alt="edit" className="w-[17px] h-[18px]" />
//               </button>
//               <button
//                 className="flex justify-center items-center bg-[#F1F0FE] border
//                border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
//                 onClick={handleShare}
//               >
//                 <Image src={shareIcon} alt="edit" className="w-[18px] h-[18px]" />
//               </button>
//               <button
//                 className="flex justify-center items-center bg-[#FCE6E6] border
//                border-[#FF3B30] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
//                 onClick={() => handleDeleteClick()}
//               >
//                 <Image src={deleteIcon} alt="edit" className="w-[20px] h-[20px]" />
//               </button>
//             </div>
//           </div>

//           {/* City Tier & Name */}
//           <div className="mt-7">
//             <span className="px-2 py-[6px] rounded-[10px] bg-[#F1F0FE] text-[#7065F0] text-[14px] font-medium">
//               {singleSite?.category}
//             </span>
//             <h2 className="text-[#1E1E1E] text-[20px] font-medium mt-2">{singleSite?.name}</h2>
//           </div>

//           {/* Description */}
//           <div className="mt-7">
//             <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2.5">Site Description</h3>
//             <p className="text-[#818181] text-[14px] font-normal leading-[20px] tracking-[0.14px] text-justify">
//               {singleSite?.description}
//             </p>
//           </div>

//           {/* zip code & link city & locality*/}
//           <div className="flex flex-col mt-[28px] gap-6">
//             {/* link locality */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-[#3C3C3C] text-[15px] font-medium -tracking-[1%]">
//                 Link Locality
//               </h3>
//               <span className="text-[#818181] text-[14px] tracking-[1%]">
//                 {singleSite?.locality_name}
//               </span>
//             </div>

//             {/* zip code */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-[#3C3C3C] text-[15px] font-medium -tracking-[1%]">
//                 Locality Zipcode
//               </h3>
//               <span className="text-[#818181] text-[14px] tracking-[1%]">226003</span>
//             </div>

//             {/* link city */}
//             <div className="flex flex-col gap-2">
//               <h3 className="text-[#3C3C3C] text-[15px]  font-medium -tracking-[1%]">Link City</h3>
//               <span className="text-[#818181] text-[14px] tracking-[1%]">Lucknow</span>
//             </div>

//             {/* Link Engineer */}
//             {singleSite?.team_members && singleSite.team_members.length > 0 && (
//               <div className="flex flex-col gap-2">
//                 <h3 className="text-[14px] font-medium not-italic tracking-[0.14px] text-[#3C3C3C]">
//                   Link Engineer
//                 </h3>

//                 <div className="flex flex-col gap-1.5">
//                   {[...new Set(singleSite.team_members.map((m) => m.specialization))].map(
//                     (role) => {
//                       const members = singleSite.team_members
//                         .filter((m) => m.specialization === role)
//                         .map((m) => m.member_name);

//                       return (
//                         <div
//                           key={role}
//                           className="text-[14px] font-medium not-italic tracking-wide text-[#2F2A65]"
//                         >
//                           <span className="text-[#7065F0]">{role} - </span>
//                           {members.join(', ')}
//                         </div>
//                       );
//                     }
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Features List */}

//           <div className="mt-6">
//             <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2">City Features</h3>
//             <ul className="space-y-2">
//               {singleSite?.additional_features?.map((feature, index) => {
//                 const IconComponent = FaIcons[feature?.icon?.name]; // dynamically resolve icon
//                 return (
//                   <li
//                     key={index}
//                     className="flex items-center gap-3 text-[#818181] text-sm leading-5 text-justify"
//                   >
//                     {IconComponent ? (
//                       <IconComponent className="w-5 h-5 text-[#7065F0]" />
//                     ) : (
//                       <span className="w-5 h-5 inline-block bg-gray-300 rounded" />
//                     )}
//                     {feature?.text}
//                   </li>
//                 );
//               })}
//             </ul>
//           </div>

//           {/* Listing Date */}
//           <div className="mt-7">
//             <h3 className="text-[#3C3C3C] font-medium text-[15px] mb-3 leading-[1]">
//               Listing Date
//             </h3>
//             <p className="text-[#818181] text-sm leading-[20px]">
//               {new Date(singleSite?.created_at).toLocaleString('en-GB', {
//                 day: '2-digit',
//                 month: 'short',
//                 year: 'numeric',
//               })}
//             </p>
//           </div>
//         </div>
//       </div>

//       <DeleteConfirmationModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onConfirm={() => {
//           dispatch(deleteSite(id));
//           setIsModalOpen(false);
//           router.push('/admin/site-list');
//         }}
//         entityType="Site"
//         entity="site"
//       />
//     </div>
//   );
// };

// export default page;

'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';

import ViedoCameraIcon from '@/public/citylogos/viedoCamera.svg';
import EditCityIcon from '@/public/citylogos/editCity.svg';
import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';

import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { deleteSite, getSingleSiteDetail } from '@/redux/store/features/sites/siteSlice';
import dummyBgImage from '@/public/dummy_bg_image.png';
import { toast } from 'sonner';
import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
import * as FaIcons from 'react-icons/fa';

const page = () => {
  const router = useRouter();
  const { id } = useParams();
  const dispatch = useDispatch();
  const [showVideo, setShowVideo] = useState(false);
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0); // MULTIPLE IMAGES: Added image index state

  const { singleSite } = useSelector((state) => state.site);


  useEffect(() => {
    dispatch(getSingleSiteDetail(id));
  }, [id]);

  // MULTIPLE IMAGES: Reset image index when site changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [singleSite]);

  const handleShare = () => {
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}${pathname}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullUrl);
      toast.success('Site deatils link copied! Share it with anyone');
    } else {
      toast.error('Failed to copy the URL');
    }

    // WhatsApp-friendly clickable message
    const message = `Check out this Site details:\n${fullUrl}`; // Full URL must be on its own line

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

  // MULTIPLE IMAGES: Navigation functions
  const nextImage = () => {
    if (singleSite?.image_urls?.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % singleSite.image_urls.length
      );
    }
  };

  const prevImage = () => {
    if (singleSite?.image_urls?.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex - 1 + singleSite.image_urls.length) % singleSite.image_urls.length
      );
    }
  };

  // MULTIPLE IMAGES: Get current image from array
  const currentImage = singleSite?.image_urls?.[currentImageIndex] || singleSite?.image_url || null;

  return (
    <div>
      <div className="mt-4 flex w-full pl-9 items-center gap-2">
        <span
          className="font-medium text-[16px] md:text-[20px] text-[#8E8E8E] cursor-pointer"
          onClick={() => router.push('/admin/site-list')}
        >
          Site List
        </span>
        <div className="flex gap-2 items-center justify-center">
          <span>
            <Image src={strackTraceIcon} alt="arrowIcon" className="w-3 h-3 md:w-full md:h-full" />
          </span>
          <span className="text-[#000929] text-[16px] md:text-[20px] font-medium cursor-pointer">
            Site Detail
          </span>
        </div>
      </div>

      <div className="w-[95%] mx-auto mt-3 bg-[#FFFFFF] rounded-[34px] p-[34px] flex flex-col border-[0.5px] border-[#D3CFFA]">
        <div>
          {/* Image Section */}
          <div className="w-full h-[300px] md:h-[456px] rounded-[20px] overflow-hidden relative">
            {showVideo && singleSite?.video_url ? (
              <>
                <video
                  src={singleSite?.video_url}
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
                  alt="Site"
                  fill
                  className="object-cover"
                />
                
                {/* MULTIPLE IMAGES: Navigation Arrows - Only show if multiple images exist */}
                {singleSite?.image_urls?.length > 1 && (
                  <>
                    {/* Left Arrow */}
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 
                      bg-black/50 hover:bg-black/70 text-white p-2 rounded-full 
                      transition-all duration-200 cursor-pointer"
                    >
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
                
                {/* MULTIPLE IMAGES: Image Counter */}
                {singleSite?.image_urls?.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 
                    bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {singleSite.image_urls.length}
                  </div>
                )}
              </>
            )}
            <div className="absolute top-4 right-4 flex gap-3">
              <button
                className="flex justify-center items-center bg-[#F1F0FE] border
               border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
                onClick={() => {
                  if (singleSite?.video_url === null) {
                    toast.warning('Viedo not available!');
                  }
                  setShowVideo(!showVideo);
                }}
              >
                <Image src={ViedoCameraIcon} alt="viedoIcon" className="w-[26px] h-[25px]" />
              </button>
              <button
                className="flex justify-center items-center bg-[#F1F0FE] border
               border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
               onClick={() => router.push(`/admin/add-site?site_id=${id}`)}
              >
                <Image src={EditCityIcon} alt="edit" className="w-[17px] h-[18px]" />
              </button>
              <button
                className="flex justify-center items-center bg-[#F1F0FE] border
               border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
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

          {/* Site Tier & Name */}
          <div className="mt-7">
            <span className="px-2 py-[6px] rounded-[10px] bg-[#F1F0FE] text-[#7065F0] text-[14px] font-medium">
              {singleSite?.category}
            </span>
            <h2 className="text-[#1E1E1E] text-[20px] font-medium mt-2">{singleSite?.name}</h2>
          </div>

          {/* Description */}
          <div className="mt-7">
            <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2.5">Site Description</h3>
            <p className="text-[#818181] text-[14px] font-normal leading-[20px] tracking-[0.14px] text-justify">
              {singleSite?.description}
            </p>
          </div>

          {/* Price Range */}
          <div className="flex flex-col mt-6 gap-2">
            <h3 className="text-[#3C3C3C] text-[15px] font-medium -tracking-[1%]">Price Range</h3>
            <span className="text-[#818181] text-[14px] tracking-[1%]">
              ₹{singleSite?.min_price || '0'} - ₹{singleSite?.max_price || '0'}
            </span>
          </div>

          {/* zip code & link city & locality*/}
          <div className="flex flex-col mt-[28px] gap-6">
            {/* link locality */}
            <div className="flex flex-col gap-2">
              <h3 className="text-[#3C3C3C] text-[15px] font-medium -tracking-[1%]">
                Link Locality
              </h3>
              <span className="text-[#818181] text-[14px] tracking-[1%]">
                {singleSite?.locality_name}
              </span>
            </div>

            {/* zip code */}
            <div className="flex flex-col gap-2">
              <h3 className="text-[#3C3C3C] text-[15px] font-medium -tracking-[1%]">
                Locality Zipcode
              </h3>
              <span className="text-[#818181] text-[14px] tracking-[1%]">226003</span>
            </div>

            {/* link city */}
            <div className="flex flex-col gap-2">
              <h3 className="text-[#3C3C3C] text-[15px]  font-medium -tracking-[1%]">Link City</h3>
              <span className="text-[#818181] text-[14px] tracking-[1%]">Lucknow</span>
            </div>

            {/* Link Engineer */}
            {singleSite?.team_members && singleSite.team_members.length > 0 && (
              <div className="flex flex-col gap-2">
                <h3 className="text-[14px] font-medium not-italic tracking-[0.14px] text-[#3C3C3C]">
                  Link Engineer
                </h3>

                <div className="flex flex-col gap-1.5">
                  {[...new Set(singleSite.team_members.map((m) => m.specialization))].map(
                    (role) => {
                      const members = singleSite.team_members
                        .filter((m) => m.specialization === role)
                        .map((m) => m.member_name);

                      return (
                        <div
                          key={role}
                          className="text-[14px] font-medium not-italic tracking-wide text-[#2F2A65]"
                        >
                          <span className="text-[#7065F0]">{role} - </span>
                          {members.join(', ')}
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Features List */}
          <div className="mt-6">
            <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2">Site Features</h3>
            <ul className="space-y-2">
              {singleSite?.additional_features?.map((feature, index) => {
                const IconComponent = FaIcons[feature?.icon?.name]; // dynamically resolve icon
                return (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-[#818181] text-sm leading-5 text-justify"
                  >
                    {IconComponent ? (
                      <IconComponent className="w-5 h-5 text-[#7065F0]" />
                    ) : (
                      <span className="w-5 h-5 inline-block bg-gray-300 rounded" />
                    )}
                    {feature?.text}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Listing Date */}
          <div className="mt-7">
            <h3 className="text-[#3C3C3C] font-medium text-[15px] mb-3 leading-[1]">
              Listing Date
            </h3>
            <p className="text-[#818181] text-sm leading-[20px]">
              {new Date(singleSite?.created_at).toLocaleString('en-GB', {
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
          dispatch(deleteSite(id));
          setIsModalOpen(false);
          router.push('/admin/site-list');
        }}
        entityType="Site"
        entity="site"
      />
    </div>
  );
};

export default page;