// 'use client';
// import React, { useState } from 'react';
// import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
// import Image from 'next/image';
// import viedoIcon from '@/public/citylogos/ViedoIcon.svg';
// import viedoUploadIcon from '@/public/citylogos/viedoUploadIcon.svg';
// import MoneyIcon from '@/public/citylogos/tdesign_money.svg';
// import TrainIcon from '@/public/citylogos/tabler_train-filled.svg';
// import FlatLinkSite from './FlatLinkSite';
// import FlatInformation from './FlatInformation';
// import { uploadPropertyAssets } from '@/redux/store/features/admin-property/propertySlice';
// import { toast } from 'sonner';
// import { useDispatch } from 'react-redux';

// const FlatTab = ({ category, setSiteId, siteId }) => {
//   const [image, setImage] = useState(null);
//   const [video, setVideo] = useState(null);
//   const [imageUrl, setImageUrl] = useState(null);
//   const [videoUrl, setVideoUrl] = useState(null);
//   const [siteStatus, setSiteStatus] = useState('');
//   const [showPreview, setShowPreview] = useState(false);
//   const [loadingAssetUpload, setLoadingAssetUpload] = useState(true);
//   const [disableViedoBtn, setDisableViedoBtn] = useState(false);
//   const [videoFile, setVideoFile] = useState(null);
//   const [formData, setFormData] = useState({
//     flatName: '',
//     category: '',
//     price: '',
//     floor: '',
//     bedroom: '',
//     bathroom: '',
//     address: '',
//     max_room: '',
//   });
//   const dispatch = useDispatch();


//   const handleImageUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setImage(file);

//     const form = new FormData();
//     form.append('image', file);

//     if (loadingAssetUpload) {
//       toast.warning('Please wait while image uploads....');
//     }

//     try {
//       const result = await dispatch(uploadPropertyAssets(form));

//       if (uploadPropertyAssets.fulfilled.match(result)) {
//         setImageUrl(result.payload.imageUrl);
//         toast.success('Image uploaded successfully');
//         setLoadingAssetUpload(false);
//       } else {
//         toast.error('Image upload failed');
//       }
//     } catch (err) {
//       toast.error('Image upload failed');
//       console.error('Image upload failed', err);
//     }
//   };

//   const handleVideoUpload = async () => {
//     if (!videoFile) {
//       toast.error('No video selected');
//       return;
//     }
//     const form = new FormData();
//     form.append('video', videoFile);

//     if (loadingAssetUpload) {
//       toast.warning('Please wait while viedo uploads....');
//       setDisableViedoBtn(true);
//     }

//     try {
//       const result = await dispatch(uploadPropertyAssets(form));
//       if (uploadPropertyAssets.fulfilled.match(result)) {
//         setVideoUrl(result.payload.videoUrl);

//         toast.success('Video uploaded successfully');
//         setLoadingAssetUpload(false);
//         setVideoFile('');
//       } else {
//         toast.error('Video upload failed');
//       }
//     } catch (err) {
//       toast.error('Video upload failed');
//       console.error('Video upload failed', err);
//     }

//     setDisableViedoBtn(false);
//   };

//   const isFormComplete = () => {
//     return (
//       formData.propertyName &&
//       formData.category &&
//       formData.price &&
//       formData.floor &&
//       formData.bedroom &&
//       formData.bathroom &&
//       formData.max_room
//     );
//   };

//   return (
//     <div className="min-h-screen bg-white text-black rounded-[34px]">
//       <div className="flex justify-between items-center mb-3">
//         <span className="text-[#000929] text-[16px] font-medium leading-none tracking-[-0.16px]">
//           Add Flat photo
//         </span>
//         {isFormComplete() && (
//           <button
//             onClick={() => setShowPreview(!showPreview)}
//             className="text-[#7065F0] px-4 py-1 rounded-md text-sm border border-[#7065F0] bg-[#F1F0FE] cursor-pointer"
//           >
//             {showPreview ? 'Hide Preview' : 'Show Preview'}
//           </button>
//         )}
//       </div>

//       <div className={`grid grid-cols-1 gap-6 mt-3 ${showPreview ? 'lg:grid-cols-3' : ''}`}>
//         {/* Left Side - Upload Image and Video */}
//         <div className={`space-y-6 ${showPreview ? 'lg:col-span-2' : ''}`}>
//           <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer">
//             <input
//               type="file"
//               accept="image/png, image/jpeg, image/gif"
//               className="hidden"
//               id="imageUpload"
//               onChange={handleImageUpload}
//             />
//             <label htmlFor="imageUpload" className="cursor-pointer">
//               <div className="w-full flex justify-center pb-[21px]">
//                 <Image src={ImageUploadIcon} alt="ImageUploadIcon" />
//               </div>
//               <p className="text-2xl font-medium pb-[8px]">
//                 Drop your image here, or <span className="text-[#7065F0]">click to browse</span>
//               </p>
//               <p className="text-xs text-gray-500">
//                 1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
//               </p>
//             </label>
//           </div>

//           {/* Upload Video */}
//           <div className="mt-11">
//             <label className="text-[#000929] text-[16px] font-medium pb-[6px] mb-2">
//               Add Video (Mp4)
//             </label>
//             <div className="flex gap-2 w-full">
//               <div className="relative w-[70%]">
//                 <input
//                   type="file"
//                   accept="video/mp4"
//                   onChange={(e) => setVideoFile(e.target.files[0])}
//                   className="border pl-10 border-gray-300 rounded-md px-4 py-[10px] text-sm w-full"
//                 />
//                 <span className="absolute left-3.5 bottom-[16px]">
//                   <Image src={viedoIcon} alt="ViedoIcon" />
//                 </span>
//                 <span className="absolute right-0 rounded-tr-md rounded-br-md overflow-hidden h-full">
//                   <Image src={viedoUploadIcon} alt="viedoUploadIcon" height={40} width={40} />
//                 </span>
//               </div>
//               <button
//                 className="text-[#7065F0] px-8 py-2 cursor-pointer
//                    rounded-md text-sm border border-[#7065F0] bg-[#F1F0FE] ml-3"
//                 disabled={disableViedoBtn}
//                 onClick={handleVideoUpload}
//               >
//                 Upload
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Preview Section */}
//         {showPreview && (
//           <div className="-mt-2 md:-mt-3 lg:-mt-8 flex flex-col gap-[7px]">
//             <span className="text-[#000929] text-[16px] font-medium">Flat Preview</span>
//             <div className="border border-gray-200 rounded-[5.6px] shadow-xs space-y-4">
//               <div className="rounded-[5.6px] overflow-hidden">
//                 <img
//                   src={image || '/placeholder-city.jpg'}
//                   alt="Flat Preview"
//                   className="w-full h-48 object-cover"
//                 />
//               </div>
//               <div className="pl-6">
//                 <h3 className="text-xl font-semibold">{formData.propertyName || 'Flat Name'}</h3>
//                 <p className="text-sm text-gray-600 mt-1 pr-3">
//                   {formData.category
//                     ? `${formData.category} in ${formData.address || 'location'}`
//                     : 'Flat description will appear here...'}
//                 </p>
//               </div>
//               <ul className="text-sm pl-6">
//                 <li className="flex items-center gap-2">
//                   <Image src={MoneyIcon} alt="moneyIcon" />
//                   {formData.price ? `₹${formData.price}` : 'Price not set'}
//                 </li>
//                 <li className="flex items-center gap-2">
//                   <Image src={TrainIcon} alt="trainIcon" />
//                   {formData.bedroom ? `${formData.bedroom} Bedrooms` : 'Bedroom count not set'}
//                 </li>
//               </ul>
//               <button className="text-[#7065F0] text-sm pl-6 underline cursor-pointer">More</button>

//               <div className="flex gap-4 pl-6 pb-4 w-full pr-6">
//                 <button className="w-[50%] bg-[#7065F0] py-1 text-white rounded-md cursor-pointer">
//                   Add Property
//                 </button>
//                 <button
//                   className="w-[50%] py-1 rounded-md cursor-pointer
//                     text-[#DC362E] bg-red-100 border border-[#DC362E]"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Link with site */}
//       <FlatLinkSite setSiteId={setSiteId} setSiteStatus={setSiteStatus} />

//       {/* Flat info form */}
//       <FlatInformation
//       videoUrl={videoUrl}
//         imageUrl={imageUrl}
//         siteStatus={siteStatus}
//         siteId={siteId}
//         category={category}
//         formData={formData}
//         setFormData={setFormData}
//       />
//     </div>
//   );
// };

// export default FlatTab;

'use client';
import React, { useState } from 'react';
import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
import Image from 'next/image';
import viedoIcon from '@/public/citylogos/ViedoIcon.svg';
import viedoUploadIcon from '@/public/citylogos/viedoUploadIcon.svg';
import MoneyIcon from '@/public/citylogos/tdesign_money.svg';
import TrainIcon from '@/public/citylogos/tabler_train-filled.svg';
import FlatLinkSite from './FlatLinkSite';
import FlatInformation from './FlatInformation';
import { uploadPropertyAssets } from '@/redux/store/features/admin-property/propertySlice';
import { toast } from 'sonner';
import { useDispatch } from 'react-redux';
import { X } from 'lucide-react';

const FlatTab = ({ category, setSiteId, siteId, user }) => {
  const [imageUrls, setImageUrls] = useState([]); // Changed to array
  const [videoUrl, setVideoUrl] = useState(null);
  const [assetUploadLoading, setAssetUploadLoading] = useState(false);
  const [videoFile, setVideoFile] = useState(null);
  const [disableViedoBtn, setDisableViedoBtn] = useState(false);
  const [siteStatus, setSiteStatus] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [formData, setFormData] = useState({
    flatName: '',
    category: '',
    price: '',
    floor: '',
    bedroom: '',
    bathroom: '',
    address: '',
    max_room: '',
  });
  const dispatch = useDispatch();

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setAssetUploadLoading(true);
    
    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const form = new FormData();
        form.append('image', file);
        
        const result = await dispatch(uploadPropertyAssets(form));
        if (uploadPropertyAssets.fulfilled.match(result)) {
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
      setAssetUploadLoading(false);
    }
  };

  const handleVideoUpload = async () => {
    if (!videoFile) {
      toast.error('No video selected');
      return;
    }
    
    setDisableViedoBtn(true);
    setAssetUploadLoading(true);

    const form = new FormData();
    form.append('video', videoFile);

    try {
      const result = await dispatch(uploadPropertyAssets(form));
      if (uploadPropertyAssets.fulfilled.match(result)) {
        setVideoUrl(result.payload.videoUrl);
        toast.success('Video uploaded successfully');
        setVideoFile(null);
      } else {
        toast.error('Video upload failed');
      }
    } catch (err) {
      toast.error('Video upload failed');
      console.error('Video upload failed', err);
    } finally {
      setAssetUploadLoading(false);
      setDisableViedoBtn(false);
    }
  };

  const removeImage = (index) => {
    setImageUrls(prev => prev.filter((_, i) => i !== index));
    toast.success('Image removed');
  };

  const isFormComplete = () => {
    return (
      formData.flatName &&
      formData.category &&
      formData.price &&
      formData.floor &&
      formData.bedroom &&
      formData.bathroom &&
      formData.max_room
    );
  };

  return (
    <div className="min-h-screen bg-white text-black rounded-[34px]">
      <div className="flex justify-between items-center mb-3">
        <span className="text-[#000929] text-[16px] font-medium leading-none tracking-[-0.16px]">
          Add Flat photos
        </span>
        {isFormComplete() && (
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="text-[#7065F0] px-4 py-1 rounded-md text-sm border border-[#7065F0] bg-[#F1F0FE] cursor-pointer"
          >
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </button>
        )}
      </div>

      <div className={`grid grid-cols-1 gap-6 mt-3 ${showPreview ? 'lg:grid-cols-3' : ''}`}>
        {/* Left Side - Upload Image and Video */}
        <div className={`space-y-6 ${showPreview ? 'lg:col-span-2' : ''}`}>
          <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer">
            <input
              type="file"
              accept="image/png, image/jpeg, image/gif"
              className="hidden"
              id="imageUpload"
              required
              onChange={handleImageUpload}
              multiple // Allow multiple file selection
            />
            <label htmlFor="imageUpload" className="cursor-pointer">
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

          {/* Image Previews */}
          {imageUrls.length > 0 && (
            <div className="mt-4">
              <h3 className="text-[#000929] font-medium text-[16px] mb-2">Uploaded Images</h3>
              <div className="flex flex-wrap gap-4">
                {imageUrls.map((url, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={url}
                      alt={`Flat image ${index + 1}`}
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
                className="text-[#7065F0] px-8 py-2 cursor-pointer rounded-md text-sm border border-[#7065F0] bg-[#F1F0FE] ml-3 disabled:opacity-50"
                disabled={disableViedoBtn || assetUploadLoading}
                onClick={handleVideoUpload}
              >
                Upload
              </button>
            </div>

            {/* Video Preview */}
            {videoUrl && (
              <div className="mt-4">
                <h3 className="text-[#000929] font-medium text-[16px] mb-2">Video Preview</h3>
                <div className="relative">
                  <video 
                    src={videoUrl} 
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

        {/* Preview Section */}
        {showPreview && (
          <div className="-mt-2 md:-mt-3 lg:-mt-8 flex flex-col gap-[7px]">
            <span className="text-[#000929] text-[16px] font-medium">Flat Preview</span>
            <div className="border border-gray-200 rounded-[5.6px] shadow-xs space-y-4">
              <div className="rounded-[5.6px] overflow-hidden">
                <img
                  src={imageUrls[0] || '/placeholder-city.jpg'}
                  alt="Flat Preview"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="pl-6">
                <h3 className="text-xl font-semibold">{formData.flatName || 'Flat Name'}</h3>
                <p className="text-sm text-gray-600 mt-1 pr-3">
                  {formData.category
                    ? `${formData.category} in ${formData.address || 'location'}`
                    : 'Flat description will appear here...'}
                </p>
              </div>
              <ul className="text-sm pl-6">
                <li className="flex items-center gap-2">
                  <Image src={MoneyIcon} alt="moneyIcon" />
                  {formData.price ? `₹${formData.price}` : 'Price not set'}
                </li>
                <li className="flex items-center gap-2">
                  <Image src={TrainIcon} alt="trainIcon" />
                  {formData.bedroom ? `${formData.bedroom} Bedrooms` : 'Bedroom count not set'}
                </li>
              </ul>
              <button className="text-[#7065F0] text-sm pl-6 underline cursor-pointer">More</button>

              <div className="flex gap-4 pl-6 pb-4 w-full pr-6">
                <button className="w-[50%] bg-[#7065F0] py-1 text-white rounded-md cursor-pointer">
                  Add Property
                </button>
                <button
                  className="w-[50%] py-1 rounded-md cursor-pointer
                    text-[#DC362E] bg-red-100 border border-[#DC362E]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Link with site */}
      <FlatLinkSite setSiteId={setSiteId} setSiteStatus={setSiteStatus} />

      {/* Flat info form */}
      <FlatInformation
        videoUrl={videoUrl}
        imageUrls={imageUrls} // Changed to array
        siteStatus={siteStatus}
        siteId={siteId}
        category={category}
        formData={formData}
        setFormData={setFormData}
        user={user}
      />
    </div>
  );
};

export default FlatTab;