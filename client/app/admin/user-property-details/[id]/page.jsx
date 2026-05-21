// 'use client';
// import React, { useEffect, useState } from 'react';
// import Image from 'next/image';
// import ViedoCameraIcon from '@/public/citylogos/viedoCamera.svg';
// import EditCityIcon from '@/public/citylogos/editCity.svg';
// import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
// import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';

// import BuildingIcon from '@/public/citylogos/mdi_building.svg';
// import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams, usePathname, useRouter } from 'next/navigation';
// import { deleteCity } from '@/redux/store/features/city/citySlices';
// import dummyBgImage from '@/public/dummy_bg_image.png';
// import { toast } from 'sonner';
// import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
// import { getPropertyById } from '@/redux/store/features/admin-property/propertySlice';
// import * as FaIcons from 'react-icons/fa';
// import { getUserPropertyById } from '@/redux/store/features/user-property/userPropertySlice';

// const Page = () => {
//   const { id } = useParams();
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const [showVideo, setShowVideo] = useState(false);
//   const pathname = usePathname();
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   useEffect(() => {
//     dispatch(getUserPropertyById(id));
//   }, [id, dispatch]);

//   const { selectedProperty } = useSelector((state) => state.userProperty);

//   const handleShare = () => {
//     const baseUrl = window.location.origin;
//     const fullUrl = `${baseUrl}${pathname}`;
//     if (navigator.clipboard) {
//       navigator.clipboard.writeText(fullUrl);
//       toast.success('Property details link copied!');
//     }
//     const message = `Check out this property:\n${fullUrl}`;
//     const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
//     window.open(
//       whatsappUrl,
//       'ShareOnWhatsApp',
//       `width=600,height=400,toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes`
//     );
//   };

//   return (
//     <div>
//       {/* Breadcrumb */}
//       <div className="mt-4 flex w-full pl-9 items-center gap-2">
//         <span
//           className="font-medium text-[16px] md:text-[20px] text-[#8E8E8E] cursor-pointer"
//           onClick={() => router.push('/admin/user-property-list')}
//         >
//           User Property List
//         </span>
//         <div className="flex gap-2 items-center">
//           <Image src={strackTraceIcon} alt="arrowIcon" className="w-3 h-3" />
//           <span className="text-[#000929] text-[16px] md:text-[20px] font-medium">
//            User Property Detail
//           </span>
//         </div>
//       </div>

//       {/* Main Card */}
//       <div className="w-[95%] mx-auto mt-3 bg-white rounded-[34px] p-[34px] border border-[#D3CFFA]">
//         {/* Image/Video */}
//         <div className="w-full h-[180px] md:h-[260px] lg:h-[456px] rounded-[19px] overflow-hidden relative">
//           {showVideo && selectedProperty?.video_url ? (
//             <>
//               <video
//                 src={selectedProperty?.video_url}
//                 controls
//                 autoPlay
//                 className="w-full h-full object-cover rounded-[19px]"
//               />
//               <button
//                 onClick={() => setShowVideo(false)}
//                 className="absolute top-4 left-4 px-3 py-1
//                 bg-white text-[#FF3B30] text-sm rounded-md shadow-md border border-[#FF3B30]"
//               >
//                 Close Video
//               </button>
//             </>
//           ) : (
//             <Image
//               src={selectedProperty?.image_url || dummyBgImage}
//               alt="Property"
//               fill
//               className="object-center"
//             />
//           )}

//           {/* Action Buttons */}
//           <div className="absolute top-4 right-4 flex gap-3">
//             <button className="flex justify-center items-center bg-[#F1F0FE] border border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md">
//               <Image
//                 src={ViedoCameraIcon}
//                 alt="video"
//                 className="w-[26px] h-[25px]"
//                 onClick={() =>
//                   selectedProperty?.video_url
//                     ? setShowVideo(!showVideo)
//                     : toast.warning('Video not available!')
//                 }
//               />
//             </button>
//             {/* <button className="flex justify-center items-center bg-[#F1F0FE] border border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md">
//               <Image src={EditCityIcon} alt="edit" className="w-[17px] h-[18px]" />
//             </button> */}
//             <button
//               className="flex justify-center items-center bg-[#F1F0FE] border border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md"
//               onClick={handleShare}
//             >
//               <Image src={shareIcon} alt="share" className="w-[18px] h-[18px]" />
//             </button>
//             <button
//               className="flex justify-center items-center bg-[#FCE6E6] border border-[#FF3B30] w-[36px] h-[38px] rounded-lg shadow-md"
//               onClick={() => setIsModalOpen(true)}
//             >
//               <Image src={deleteIcon} alt="delete" className="w-[20px] h-[20px]" />
//             </button>
//           </div>
//         </div>

//         {/* Title & Category */}
//         <div className="mt-7">
//           <span className="px-2 py-[6px] rounded-[10px] bg-[#F1F0FE] text-[#7065F0] text-[14px] font-medium">
//             {selectedProperty?.property_category || 'Apartment'}
//           </span>
//           <h2 className="text-[#1E1E1E] text-[20px] font-medium mt-2">
//             {selectedProperty?.property_name || 'Sunshine Residency'}
//           </h2>
//           <p className="text-[#7065F0] text-sm mt-1">
//             {selectedProperty?.property_type || 'Flat'}
//           </p>
//         </div>

//         {/* Property Info Grid */}
//         <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-[#555]">
//           <p>
//             <b>Price:</b> ₹{selectedProperty?.price?.toLocaleString() || '8,500,000'}
//           </p>
//           <p>
//             <b>Size:</b> {selectedProperty?.square_foot || '1200'} sq.ft
//           </p>
//           <p>
//             <b>Floors:</b> {selectedProperty?.floor || '2'}
//           </p>
//           <p>
//             <b>Bedrooms:</b> {selectedProperty?.bedrooms || '4'}
//           </p>
//           <p>
//             <b>Bathrooms:</b> {selectedProperty?.bathrooms || '2'}
//           </p>
//           <p>
//             <b>Max Rooms:</b> {selectedProperty?.max_rooms || '5'}
//           </p>
//           <p>
//             <b>Facing:</b> {selectedProperty?.facing ? selectedProperty.facing.charAt(0).toUpperCase() + selectedProperty.facing.slice(1) : 'North'}
//           </p>
//         </div>

//       {/* Address */}
//         <div className="mt-7">
//           <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2">Property Address</h3>
//           <p className="text-[#818181] text-[14px]">
//             {selectedProperty?.property_address || 'Address not available'}
//           </p>
//         </div>

//         {/* Features */}
//         <div className="mt-6">
//           <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2">Additional Features</h3>
//           <ul className="space-y-2">
//             {selectedProperty?.additional_features?.length > 0 ? (
//               selectedProperty.additional_features.map((feature, idx) => {
//                 const Icon = feature.icon?.name ? FaIcons[feature.icon.name] : BuildingIcon;
//                 return (
//                   <li key={idx} className="flex items-center gap-3 text-[#818181] text-sm">
//                     {Icon ? (
//                       <Icon className="w-5 h-5 text-[#7065F0]" />
//                     ) : (
//                       <Image src={BuildingIcon} alt="feature" className="w-5 h-5" />
//                     )}
//                     {feature.text || 'Feature description'}
//                   </li>
//                 );
//               })
//             ) : (
//               <p className="text-[#aaa] text-sm">No additional features listed.</p>
//             )}
//           </ul>
//         </div>

//         {/* Listing Date */}
//         <div className="mt-7">
//           <h3 className="text-[#3C3C3C] font-medium text-[15px] mb-2">Listing Date</h3>
//           <p className="text-[#818181] text-sm">
//             {selectedProperty?.created_at
//               ? new Date(selectedProperty.created_at).toLocaleDateString('en-GB', {
//                   day: '2-digit',
//                   month: 'short',
//                   year: 'numeric',
//                 })
//               : '29 Jul 2025'}
//           </p>
//         </div>

//         {/* Approval Status */}
//         <div className="mt-7">
//           <h3 className="text-[#3C3C3C] font-medium text-[15px] mb-2">Approval Status</h3>
//           <p className="text-[#818181] text-sm">
//             {selectedProperty?.is_approved ? 'Approved' : 'Pending Approval'}
//           </p>
//         </div>
//       </div>

//       {/* Delete Modal */}
//       <DeleteConfirmationModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onConfirm={() => {
//           // This should be updated to use the correct delete action for properties
//           dispatch(deleteCity(id));
//           setIsModalOpen(false);
//           router.push('/admin/admin-property-list');
//         }}
//         entityType="Property"
//         entity="property"
//       />
//     </div>
//   );
// };

// export default Page;

'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import ViedoCameraIcon from '@/public/citylogos/viedoCamera.svg';
import EditCityIcon from '@/public/citylogos/editCity.svg';
import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import BuildingIcon from '@/public/citylogos/mdi_building.svg';
import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { deleteCity } from '@/redux/store/features/city/citySlices';
import dummyBgImage from '@/public/dummy_bg_image.png';
import { toast } from 'sonner';
import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
import * as FaIcons from 'react-icons/fa';
import { getUserPropertyById } from '@/redux/store/features/user-property/userPropertySlice';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Page = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const router = useRouter();
  const [showVideo, setShowVideo] = useState(false);
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    dispatch(getUserPropertyById(id));
  }, [id, dispatch]);

  const { selectedProperty } = useSelector((state) => state.userProperty);

  // Reset image index when property changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedProperty]);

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

  // Image navigation functions
  const nextImage = () => {
    if (selectedProperty?.image_urls?.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % selectedProperty.image_urls.length
      );
    }
  };

  const prevImage = () => {
    if (selectedProperty?.image_urls?.length > 0) {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex - 1 + selectedProperty.image_urls.length) % selectedProperty.image_urls.length
      );
    }
  };

  const currentImage = selectedProperty?.image_urls?.[currentImageIndex] || null;

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mt-4 flex w-full pl-9 items-center gap-2">
        <span
          className="font-medium text-[16px] md:text-[20px] text-[#8E8E8E] cursor-pointer"
          onClick={() => router.push('/admin/user-property-list')}
        >
          User Property List
        </span>
        <div className="flex gap-2 items-center">
          <Image src={strackTraceIcon} alt="arrowIcon" className="w-3 h-3" />
          <span className="text-[#000929] text-[16px] md:text-[20px] font-medium">
            User Property Detail
          </span>
        </div>
      </div>

      {/* Main Card */}
      <div className="w-[95%] mx-auto mt-3 bg-white rounded-[34px] p-[34px] border border-[#D3CFFA]">
        {/* Image/Video */}
        <div className="w-full h-[180px] md:h-[260px] lg:h-[456px] rounded-[19px] overflow-hidden relative">
          {showVideo && selectedProperty?.video_url ? (
            <>
              <video
                src={selectedProperty?.video_url}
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
                alt="Property" 
                fill 
                className="object-cover" 
              />

              {/* Navigation Arrows - Only show if multiple images exist */}
              {selectedProperty?.image_urls?.length > 1 && (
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

              {/* Image Counter */}
              {selectedProperty?.image_urls?.length > 1 && (
                <div
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 
                           bg-black/70 text-white px-3 py-1 rounded-full text-sm"
                >
                  {currentImageIndex + 1} / {selectedProperty.image_urls.length}
                </div>
              )}
            </>
          )}

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-3">
            <button className="flex justify-center items-center bg-[#F1F0FE] border border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer">
              <Image
                src={ViedoCameraIcon}
                alt="video"
                className="w-[26px] h-[25px]"
                onClick={() =>
                  selectedProperty?.video_url
                    ? setShowVideo(!showVideo)
                    : toast.warning('Video not available!')
                }
              />
            </button>
            <button
              className="flex justify-center items-center bg-[#F1F0FE] border border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
              onClick={handleShare}
            >
              <Image src={shareIcon} alt="share" className="w-[18px] h-[18px]" />
            </button>
            <button
              className="flex justify-center items-center bg-[#FCE6E6] border border-[#FF3B30] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              <Image src={deleteIcon} alt="delete" className="w-[20px] h-[20px]" />
            </button>
          </div>
        </div>

        {/* Title & Category */}
        <div className="mt-7">
          <span className="px-2 py-[6px] rounded-[10px] bg-[#F1F0FE] text-[#7065F0] text-[14px] font-medium">
            {selectedProperty?.category || selectedProperty?.property_category || 'Apartment'}
          </span>
          <h2 className="text-[#1E1E1E] text-[20px] font-medium mt-2">
            {selectedProperty?.property_name || 'Property Name'}
          </h2>
          <p className="text-[#7065F0] text-sm mt-1">
            {selectedProperty?.property_type || 'Property Type'}
          </p>
        </div>

        {/* Property Info Grid */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-[#555]">
          <p>
            <b>Price:</b> ₹{selectedProperty?.price?.toLocaleString() || 'N/A'}
          </p>
          <p>
            <b>Size:</b> {selectedProperty?.square_foot || 'N/A'} sq.ft
          </p>
          <p>
            <b>Floors:</b> {selectedProperty?.floor || 'N/A'}
          </p>
          <p>
            <b>Bedrooms:</b> {selectedProperty?.bedrooms || 'N/A'}
          </p>
          <p>
            <b>Bathrooms:</b> {selectedProperty?.bathrooms || 'N/A'}
          </p>
          <p>
            <b>Max Rooms:</b> {selectedProperty?.max_rooms || 'N/A'}
          </p>
          <p>
            <b>Facing:</b> {selectedProperty?.facing ? selectedProperty.facing.charAt(0).toUpperCase() + selectedProperty.facing.slice(1) : 'N/A'}
          </p>
        </div>

        {/* Address */}
        <div className="mt-7">
          <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2">Property Address</h3>
          <p className="text-[#818181] text-[14px]">
            {selectedProperty?.property_address || 'Address not available'}
          </p>
        </div>

        {/* Features */}
        <div className="mt-6">
          <h3 className="text-[#3C3C3C] text-[15px] font-medium mb-2">Additional Features</h3>
          <ul className="space-y-2">
            {selectedProperty?.additional_features?.length > 0 ? (
              selectedProperty.additional_features.map((feature, idx) => {
                const Icon = feature.icon?.name ? FaIcons[feature.icon.name] : BuildingIcon;
                return (
                  <li key={idx} className="flex items-center gap-3 text-[#818181] text-sm">
                    {Icon ? (
                      <Icon className="w-5 h-5 text-[#7065F0]" />
                    ) : (
                      <Image src={BuildingIcon} alt="feature" className="w-5 h-5" />
                    )}
                    {feature.text || 'Feature description'}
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
            {selectedProperty?.created_at
              ? new Date(selectedProperty.created_at).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })
              : 'N/A'}
          </p>
        </div>

        {/* Approval Status */}
        <div className="mt-7">
          <h3 className="text-[#3C3C3C] font-medium text-[15px] mb-2">Approval Status</h3>
          <p className="text-[#818181] text-sm">
            {selectedProperty?.is_approved ? 'Approved' : 'Pending Approval'}
          </p>
        </div>
      </div>

      {/* Delete Modal */}
      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          // This should be updated to use the correct delete action for user properties
          // dispatch(deleteUserProperty(id));
          setIsModalOpen(false);
          router.push('/admin/user-property-list');
        }}
        entityType="User Property"
        entity="user property"
      />
    </div>
  );
};

export default Page;