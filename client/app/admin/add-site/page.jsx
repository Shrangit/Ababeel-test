

// 'use client';
// import React, { useEffect, useState } from 'react';
// import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
// import Image from 'next/image';
// import viedoIcon from '@/public/citylogos/ViedoIcon.svg';
// import viedoUploadIcon from '@/public/citylogos/viedoUploadIcon.svg';
// import { ChevronDown, X } from 'lucide-react';
// import SiteInformation from '@/components/site-components/SiteInformation';
// import {
//   getSingleSiteDetail,
//   resetSiteState,
//   uploadSiteAssets,
// } from '@/redux/store/features/sites/siteSlice';
// import { useDispatch, useSelector } from 'react-redux';
// import { toast } from 'sonner';
// import LocalityNameDropdown from '@/components/site-components/LocalityNameDropDown';
// import { getLocalityIdNameList } from '@/redux/store/features/locality/localitySlice';
// import { useSearchParams } from 'next/navigation';

// const Page = () => {
//   const [imageUrls, setImageUrls] = useState([]); // MULTIPLE IMAGES: Changed to array
//   const [viedoUrl, setVideoUrl] = useState(null);
//   const [videoFile, setVideoFile] = useState();
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedSite, setSelectedSite] = useState('Select Site Status');
//   const [showPreview, setShowPreview] = useState(false);
//   const [siteId, setSiteId] = useState('');
//   const [formData, setFormData] = useState({
//     siteName: '',
//     category: '',
//     description: '',
//     features: [],
//   });
//   const [localityName, setLocalityName] = useState('');
//   const [loadingAssetUpload, setLoadingAssetUpload] = useState(false);
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();

//   const Sites = ['Completed', 'Ongoing', 'Upcoming'];

//   const { localityIdNameList } = useSelector((state) => state.locality);
//   const { singleSite } = useSelector((state) => state.site);

//   // MULTIPLE IMAGES: Initialize with existing images when editing
//   useEffect(() => {
//     if (singleSite) {
//       // Set the dropdown values
//       setSelectedSite(singleSite.status);
//       setLocalityName({
//         locality_id: singleSite.locality_id,
//         name: singleSite.locality_name,
//       });

//       // MULTIPLE IMAGES: Set image URLs array and video URL
//       if (singleSite.image_urls && Array.isArray(singleSite.image_urls)) {
//         setImageUrls(singleSite.image_urls);
//       } else if (singleSite.image_url) {
//         setImageUrls([singleSite.image_url]); // Convert single image to array
//       }
//       if (singleSite.video_url) setVideoUrl(singleSite.video_url);
//     }
//   }, [singleSite]);

//   useEffect(() => {
//     dispatch(getLocalityIdNameList());
//   }, []);

//   useEffect(() => {
//     const siteId = searchParams.get('site_id');

//     if (siteId) {
//       setSiteId(siteId);
//       dispatch(getSingleSiteDetail(siteId));
//     } else {
//       dispatch(resetSiteState());
//     }
//   }, [searchParams, dispatch]);

//   // MULTIPLE IMAGES: Handle multiple image upload
//   const handleImageUpload = async (e) => {
//     const files = e.target.files;
//     if (!files || files.length === 0) return;
    
//     setLoadingAssetUpload(true);
    
//     try {
//       const uploadPromises = Array.from(files).map(async (file) => {
//         const form = new FormData();
//         form.append('image', file);
        
//         const result = await dispatch(uploadSiteAssets(form));
//         if (uploadSiteAssets.fulfilled.match(result)) {
//           return result.payload.imageUrl;
//         } else {
//           throw new Error('Image upload failed');
//         }
//       });
      
//       const newImageUrls = await Promise.all(uploadPromises);
//       setImageUrls(prev => [...prev, ...newImageUrls]);
//       toast.success('Images uploaded successfully');
//     } catch (error) {
//       toast.error('Some images failed to upload');
//     } finally {
//       setLoadingAssetUpload(false);
//     }
//   };

//   // MULTIPLE IMAGES: Remove individual image
//   const removeImage = (index) => {
//     setImageUrls(prev => prev.filter((_, i) => i !== index));
//     toast.success('Image removed');
//   };

//   const handleVideoUpload = async () => {
//     if (!videoFile) return toast.error('No video selected');

//     const data = new FormData();
//     data.append('video', videoFile);

//     const result = await dispatch(uploadSiteAssets(data));
//     if (uploadSiteAssets.fulfilled.match(result)) {
//       setVideoUrl(result.payload.videoUrl);
//       setVideoFile('');
//       toast.success('Video uploaded successfully');
//     } else {
//       toast.error('Video upload failed');
//     }
//   };

//   // Check if form has enough data to show preview
//   const isFormComplete = () => {
//     return (
//       formData.siteName && formData.category && formData.description && formData.features.length > 0
//     );
//   };

//   return (
//     <div className="py-8 pl-8 pr-4 w-full overflow-x-hidden">
//       <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px] ">
//         <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
//           {siteId ? 'Edit Site' : 'Add Site'}
//         </h1>

//         <div className="min-h-screen pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]">
//           <div className="flex justify-between items-center mb-3">
//             <span className="text-[#000929] font-medium text-[16px]">
//               {siteId ? 'Edit site photos' : 'Add site photos'}
//             </span>
//           </div>

//           <div className={`grid grid-cols-1 gap-6 mt-3 ${showPreview ? 'lg:grid-cols-3' : ''}`}>
//             {/* Left Side - Upload Image and Video */}
//             <div className={`space-y-6 ${showPreview ? 'lg:col-span-2' : ''}`}>
//               {/* MULTIPLE IMAGES: Updated image upload section */}
//               <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer">
//                 <input
//                   type="file"
//                   accept="image/png, image/jpeg, image/gif"
//                   className="hidden"
//                   id="imageUpload"
//                   onChange={handleImageUpload}
//                   multiple // MULTIPLE IMAGES: Allow multiple file selection
//                 />
//                 <label htmlFor="imageUpload" className="cursor-pointer w-full">
//                   <div className="w-full flex justify-center pb-[21px]">
//                     <Image src={ImageUploadIcon} alt="ImageUploadIcon" />
//                   </div>
//                   <p className="text-2xl font-medium pb-[8px]">
//                     Drop your images here, or <span className="text-[#7065F0]">click to browse</span>
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
//                   </p>
//                 </label>
//               </div>

//               {/* MULTIPLE IMAGES: Image previews section */}
//               {imageUrls.length > 0 && (
//                 <div className="mt-4">
//                   <h3 className="text-[#000929] font-medium text-[16px] mb-2">
//                     {siteId ? 'Current Images' : 'Uploaded Images'}
//                   </h3>
//                   <div className="flex flex-wrap gap-4">
//                     {imageUrls.map((url, index) => (
//                       <div key={index} className="relative group">
//                         <img
//                           src={url}
//                           alt={`Site image ${index + 1}`}
//                           className="w-24 h-24 object-cover rounded-md border"
//                         />
//                         <button
//                           onClick={() => removeImage(index)}
//                           className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
//                         >
//                           <X size={16} />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {/* Upload Video */}
//               <div className="mt-11">
//                 <label className="text-[#000929] text-[16px] font-medium pb-[6px] mb-2">
//                   Add Video (Mp4)
//                 </label>
//                 <div className="flex gap-2 w-full">
//                   <div className="relative w-[70%]">
//                     <input
//                       type="file"
//                       accept="video/mp4"
//                       onChange={(e) => setVideoFile(e.target.files[0])}
//                       className="border pl-10 border-gray-300 rounded-md px-4 py-[10px] text-sm w-full"
//                     />
//                     <span className="absolute left-3.5 bottom-[16px]">
//                       <Image src={viedoIcon} alt="ViedoIcon" />
//                     </span>
//                     <span className="absolute right-0 rounded-tr-md rounded-br-md overflow-hidden h-full">
//                       <Image src={viedoUploadIcon} alt="viedoUploadIcon" height={40} width={40} />
//                     </span>
//                   </div>
//                   <button
//                     className=" text-[#7065F0] px-8 py-2 cursor-pointer
//                    rounded-md text-sm border border-[#7065F0] bg-[#F1F0FE] ml-3"
//                     onClick={handleVideoUpload}
//                     disabled={loadingAssetUpload}
//                   >
//                     Upload
//                   </button>
//                 </div>

//                 {/* Video Preview */}
//                 {viedoUrl && (
//                   <div className="mt-4">
//                     <h3 className="text-[#000929] font-medium text-[16px] mb-2">Video Preview</h3>
//                     <div className="relative">
//                       <video 
//                         src={viedoUrl} 
//                         controls 
//                         className="w-full max-w-md rounded-md border"
//                       />
//                       <button
//                         onClick={() => setVideoUrl(null)}
//                         className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
//                       >
//                         <X size={16} />
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           <div className="w-full mt-5">
//             <h1 className="text-xl font-semibold text-[#00093C] md:mb-3 md:mt-1 mt-6 mb-4">
//               Link Site
//             </h1>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Site Name Field */}
//               <div className="flex flex-col">
//                 <LocalityNameDropdown
//                   siteId={siteId}
//                   singleSite={singleSite}
//                   localityList={localityIdNameList}
//                   onChange={setLocalityName}
//                 />
//               </div>

//               {/* Site status */}
//               <div>
//                 <label className="text-sm text-[#818181] font-medium mb-1 block">Site Status</label>
//                 <div className="relative w-full">
//                   <button
//                     type="button"
//                     onClick={() => setIsOpen(!isOpen)}
//                     className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white"
//                   >
//                     {selectedSite}
//                     <span
//                       className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
//                         isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
//                       }`}
//                     >
//                       <ChevronDown size={20} className="cursor-pointer" />
//                     </span>
//                   </button>
//                   {isOpen && (
//                     <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto">
//                       {Sites.map((site, index) => (
//                         <li
//                           key={index}
//                           onClick={() => {
//                             setSelectedSite(site);
//                             setIsOpen(false);
//                           }}
//                           className={`px-4 py-2 text-sm hover:bg-gray-100 border-b cursor-pointer ${
//                             selectedSite === site ? 'bg-gray-100' : ''
//                           }`}
//                         >
//                           {site}
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               </div>
//             </div>
//             {/* site information */}
//             <SiteInformation
//               siteId={siteId}
//               singleSite={singleSite}
//               onFormDataChange={setFormData}
//               imageUrls={imageUrls} // MULTIPLE IMAGES: Pass array instead of single URL
//               videoUrl={viedoUrl}
//               localityName={localityName}
//               selectedSite={selectedSite}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Page;

'use client';
import React, { useEffect, useState } from 'react';
import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
import Image from 'next/image';
import viedoIcon from '@/public/citylogos/ViedoIcon.svg';
import viedoUploadIcon from '@/public/citylogos/viedoUploadIcon.svg';
import { ChevronDown, X } from 'lucide-react';
import SiteInformation from '@/components/site-components/SiteInformation';
import {
  getSingleSiteDetail,
  resetSiteState,
  uploadSiteAssets,
} from '@/redux/store/features/sites/siteSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import LocalityNameDropdown from '@/components/site-components/LocalityNameDropDown';
import { getLocalityIdNameList } from '@/redux/store/features/locality/localitySlice';
import { useSearchParams } from 'next/navigation';

const Page = () => {
  const [imageUrls, setImageUrls] = useState([]);
  const [viedoUrl, setVideoUrl] = useState(null);
  const [videoFile, setVideoFile] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState('Select Site Status');
  const [showPreview, setShowPreview] = useState(false);
  const [siteId, setSiteId] = useState('');
  const [formData, setFormData] = useState({
    siteName: '',
    category: '',
    description: '',
    features: [],
  });
  const [localityName, setLocalityName] = useState('');
  const [loadingAssetUpload, setLoadingAssetUpload] = useState(false);
  const dispatch = useDispatch();
  const searchParams = useSearchParams();

  const Sites = ['Completed', 'Ongoing', 'Upcoming'];

  const { localityIdNameList } = useSelector((state) => state.locality);
  const { singleSite } = useSelector((state) => state.site);

  // Save form data to localStorage whenever it changes
  useEffect(() => {
    if (!siteId) { // Only save for new sites, not when editing
      const formState = {
        imageUrls,
        viedoUrl,
        selectedSite,
        localityName,
        formData
      };
      localStorage.setItem('siteFormData', JSON.stringify(formState));
    }
  }, [imageUrls, viedoUrl, selectedSite, localityName, formData, siteId]);

  // Load form data from localStorage on component mount
  useEffect(() => {
    const savedFormData = localStorage.getItem('siteFormData');
    if (savedFormData && !siteId) { // Only load for new sites
      const formState = JSON.parse(savedFormData);
      setImageUrls(formState.imageUrls || []);
      setVideoUrl(formState.viedoUrl || null);
      setSelectedSite(formState.selectedSite || 'Select Site Status');
      setLocalityName(formState.localityName || '');
      setFormData(formState.formData || {
        siteName: '',
        category: '',
        description: '',
        features: [],
      });
    }
  }, [siteId]);

  // Clear saved form data when component unmounts or when successfully submitted
  useEffect(() => {
    return () => {
      // Only clear if we're not in the middle of creating a site
      const isSubmitting = localStorage.getItem('isSubmitting');
      if (!isSubmitting) {
        localStorage.removeItem('siteFormData');
      }
    };
  }, []);

  // Initialize with existing data when editing
  useEffect(() => {
    if (singleSite) {
      // Clear any saved form data when editing
      localStorage.removeItem('siteFormData');
      
      // Set the dropdown values
      setSelectedSite(singleSite.status);
      setLocalityName({
        locality_id: singleSite.locality_id,
        name: singleSite.locality_name,
      });

      // Set image URLs array and video URL
      if (singleSite.image_urls && Array.isArray(singleSite.image_urls)) {
        setImageUrls(singleSite.image_urls);
      } else if (singleSite.image_url) {
        setImageUrls([singleSite.image_url]);
      }
      if (singleSite.video_url) setVideoUrl(singleSite.video_url);
    }
  }, [singleSite]);

  useEffect(() => {
    dispatch(getLocalityIdNameList());
  }, []);

  useEffect(() => {
    const siteId = searchParams.get('site_id');

    if (siteId) {
      setSiteId(siteId);
      dispatch(getSingleSiteDetail(siteId));
    } else {
      dispatch(resetSiteState());
    }
  }, [searchParams, dispatch]);

  // Handle multiple image upload
  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setLoadingAssetUpload(true);
    
    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const form = new FormData();
        form.append('image', file);
        
        const result = await dispatch(uploadSiteAssets(form));
        if (uploadSiteAssets.fulfilled.match(result)) {
          return result.payload.imageUrl;
        } else {
          throw new Error('Image upload failed');
        }
      });
      
      const newImageUrls = await Promise.all(uploadPromises);
      setImageUrls(prev => [...prev, ...newImageUrls]);
      toast.success('Images uploaded successfully');
    } catch (error) {
      toast.error('Some images failed to upload');
    } finally {
      setLoadingAssetUpload(false);
    }
  };

  // Remove individual image
  const removeImage = (index) => {
    setImageUrls(prev => prev.filter((_, i) => i !== index));
    toast.success('Image removed');
  };

  const handleVideoUpload = async () => {
    if (!videoFile) return toast.error('No video selected');

    const data = new FormData();
    data.append('video', videoFile);

    const result = await dispatch(uploadSiteAssets(data));
    if (uploadSiteAssets.fulfilled.match(result)) {
      setVideoUrl(result.payload.videoUrl);
      setVideoFile('');
      toast.success('Video uploaded successfully');
    } else {
      toast.error('Video upload failed');
    }
  };

  // Function to clear form data (call this when form is successfully submitted)
  const clearFormData = () => {
    localStorage.removeItem('siteFormData');
    setImageUrls([]);
    setVideoUrl(null);
    setSelectedSite('Select Site Status');
    setLocalityName('');
    setFormData({
      siteName: '',
      category: '',
      description: '',
      features: [],
    });
  };

  // Check if form has enough data to show preview
  const isFormComplete = () => {
    return (
      formData.siteName && formData.category && formData.description && formData.features.length > 0
    );
  };

  return (
    <div className="py-8 pl-8 pr-4 w-full overflow-x-hidden">
      <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px] ">
        <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
          {siteId ? 'Edit Site' : 'Add Site'}
        </h1>

        <div className="min-h-screen pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[#000929] font-medium text-[16px]">
              {siteId ? 'Edit site photos' : 'Add site photos'}
            </span>
          </div>

          <div className={`grid grid-cols-1 gap-6 mt-3 ${showPreview ? 'lg:grid-cols-3' : ''}`}>
            {/* Left Side - Upload Image and Video */}
            <div className={`space-y-6 ${showPreview ? 'lg:col-span-2' : ''}`}>
              {/* Image upload section */}
              <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer">
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/gif"
                  className="hidden"
                  id="imageUpload"
                  onChange={handleImageUpload}
                  multiple
                />
                <label htmlFor="imageUpload" className="cursor-pointer w-full">
                  <div className="w-full flex justify-center pb-[21px]">
                    <Image src={ImageUploadIcon} alt="ImageUploadIcon" />
                  </div>
                  <p className="text-2xl font-medium pb-[8px]">
                    Drop your images here, or <span className="text-[#7065F0]">click to browse</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
                  </p>
                </label>
              </div>

              {/* Image previews section */}
              {imageUrls.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-[#000929] font-medium text-[16px] mb-2">
                    {siteId ? 'Current Images' : 'Uploaded Images'}
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {imageUrls.map((url, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={url}
                          alt={`Site image ${index + 1}`}
                          className="w-24 h-24 object-cover rounded-md border"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Upload Video */}
              <div className="mt-11">
                <label className="text-[#000929] text-[16px] font-medium pb-[6px] mb-2">
                  Add Video (Mp4)
                </label>
                <div className="flex gap-2 w-full">
                  <div className="relative w-[70%]">
                    <input
                      type="file"
                      accept="video/mp4"
                      onChange={(e) => setVideoFile(e.target.files[0])}
                      className="border pl-10 border-gray-300 rounded-md px-4 py-[10px] text-sm w-full"
                    />
                    <span className="absolute left-3.5 bottom-[16px]">
                      <Image src={viedoIcon} alt="ViedoIcon" />
                    </span>
                    <span className="absolute right-0 rounded-tr-md rounded-br-md overflow-hidden h-full">
                      <Image src={viedoUploadIcon} alt="viedoUploadIcon" height={40} width={40} />
                    </span>
                  </div>
                  <button
                    className=" text-[#7065F0] px-8 py-2 cursor-pointer
                   rounded-md text-sm border border-[#7065F0] bg-[#F1F0FE] ml-3"
                    onClick={handleVideoUpload}
                    disabled={loadingAssetUpload}
                  >
                    Upload
                  </button>
                </div>

                {/* Video Preview */}
                {viedoUrl && (
                  <div className="mt-4">
                    <h3 className="text-[#000929] font-medium text-[16px] mb-2">Video Preview</h3>
                    <div className="relative">
                      <video 
                        src={viedoUrl} 
                        controls 
                        className="w-full max-w-md rounded-md border"
                      />
                      <button
                        onClick={() => setVideoUrl(null)}
                        className="absolute -top-2 left-0 bg-red-500 text-white rounded-full p-1"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="w-full mt-5">
            <h1 className="text-xl font-semibold text-[#00093C] md:mb-3 md:mt-1 mt-6 mb-4">
              Link Site
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Site Name Field */}
              <div className="flex flex-col">
                <LocalityNameDropdown
                  siteId={siteId}
                  singleSite={singleSite}
                  localityList={localityIdNameList}
                  onChange={setLocalityName}
                  value={localityName}
                />
              </div>

              {/* Site status */}
              <div>
                <label className="text-sm text-[#818181] font-medium mb-1 block">Site Status</label>
                <div className="relative w-full">
                  <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white"
                  >
                    {selectedSite}
                    <span
                      className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
                        isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
                      }`}
                    >
                      <ChevronDown size={20} className="cursor-pointer" />
                    </span>
                  </button>
                  {isOpen && (
                    <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto">
                      {Sites.map((site, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            setSelectedSite(site);
                            setIsOpen(false);
                          }}
                          className={`px-4 py-2 text-sm hover:bg-gray-100 border-b cursor-pointer ${
                            selectedSite === site ? 'bg-gray-100' : ''
                          }`}
                        >
                          {site}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
            {/* site information */}
            <SiteInformation
              siteId={siteId}
              singleSite={singleSite}
              onFormDataChange={setFormData}
              imageUrls={imageUrls}
              videoUrl={viedoUrl}
              localityName={localityName}
              selectedSite={selectedSite}
              onFormSubmit={clearFormData} // Pass clear function to SiteInformation
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;