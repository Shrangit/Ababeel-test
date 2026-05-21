// 'use client';
// import React, { useEffect, useState, Suspense } from 'react';
// import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
// import Image from 'next/image';
// import { useDispatch } from 'react-redux';
// import { toast } from 'sonner';
// import EngineeringInformation from '@/components/engineering-components/EngineeringInformation';
// import { uploadEngineerAssets } from '@/redux/store/features/engineers/engineerSlice';
// import { useSearchParams } from 'next/navigation';

// const Page = () => {
//   const dispatch = useDispatch();
//   const [engineerId, setEngineerId] = useState(null);
//   const [imageFile, setImageFile] = useState(null);
//   const [imageUrl, setImageUrl] = useState(null);
//   const [showPreview, setShowPreview] = useState(false);
//   const searchParams = useSearchParams();

//   const [formData, setFormData] = useState({
//     siteName: '',
//     category: '',
//     description: '',
//     features: [],
//   });

//   useEffect(() => {
//     const id = searchParams.get('engineer_id');
//     setEngineerId(id);
//   }, []);

//   console.log('image url in the main engineer page -> ', imageUrl)

//   const handleImageUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setImageFile(file);
//     const data = new FormData();
//     data.append('image', file);

//     const toastId = toast.loading('Uploading image, please wait...');

//     try {
//       const result = await dispatch(uploadEngineerAssets(data));

//       if (uploadEngineerAssets.fulfilled.match(result)) {
//         setImageUrl(result.payload.imageUrl);
//         toast.success('Image uploaded successfully!', { id: toastId });
//       } else {
//         toast.error('Image upload failed.', { id: toastId });
//       }
//     } catch (err) {
//       toast.error('Something went wrong while uploading.', { id: toastId });
//     }
//   };

//   const isFormComplete = () => {
//     return (
//       formData.siteName &&
//       formData.category &&
//       formData.description &&
//       formData.features.length > 0
//     );
//   };

//   return (
//     <Suspense fallback={<div></div>}>
//       <div className="py-8 pl-8 pr-2 w-full overflow-x-hidden">
//         <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px]">
//           <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
//             {engineerId ? "Edit Engineer" : "Add Engineer"}
//           </h1>

//           <div className="min-h-screen pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]">
//             <div className="flex justify-between items-center mb-3">
//               <span className="text-[#000929] font-medium text-[16px]">Add Site photo</span>
//               {isFormComplete() && (
//                 <button
//                   onClick={() => setShowPreview(!showPreview)}
//                   className="text-[#7065F0] px-4 py-1 rounded-md text-sm border border-[#7065F0] bg-[#F1F0FE] cursor-pointer"
//                 >
//                   {showPreview ? 'Hide Preview' : 'Show Preview'}
//                 </button>
//               )}
//             </div>

//             <div className={`grid grid-cols-1 gap-6 mt-3 ${showPreview ? 'lg:grid-cols-3' : ''}`}>
//               {/* Left Side - Upload Image */}
//               <div className={`space-y-6 ${showPreview ? 'lg:col-span-2' : ''}`}>
//                 <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer">
//                   <input
//                     type="file"
//                     accept="image/png, image/jpeg, image/gif"
//                     className="hidden"
//                     id="imageUpload"
//                     onChange={handleImageUpload}
//                   />
//                   <label htmlFor="imageUpload" className="cursor-pointer">
//                     <div className="w-full flex justify-center pb-[21px]">
//                       <Image src={ImageUploadIcon} alt="ImageUploadIcon" />
//                     </div>
//                     <p className="text-2xl font-medium pb-[8px]">
//                       Drop your image here, or{' '}
//                       <span className="text-[#7065F0]">click to browse</span>
//                     </p>
//                     <p className="text-xs text-gray-500">
//                       1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
//                     </p>
//                   </label>
//                   {imageFile && (
//                     <p className="mt-2 text-sm text-green-600">{imageFile.name} selected</p>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Engineering Info Section */}
//               <EngineeringInformation imageUrl={imageUrl} engineer_id={engineerId} />
            
//           </div>
//         </div>
//       </div>
//     </Suspense>
//   );
// };

// export default Page;

'use client';
import React, { useEffect, useState, Suspense } from 'react';
import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import EngineeringInformation from '@/components/engineering-components/EngineeringInformation';
import { uploadEngineerAssets, getSingleEngineer } from '@/redux/store/features/engineers/engineerSlice';
import { useSearchParams } from 'next/navigation';

const Page = () => {
  const dispatch = useDispatch();
  const [engineerId, setEngineerId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const searchParams = useSearchParams();

  const { selectedEngineer } = useSelector((state) => state?.engineers);

  const [formData, setFormData] = useState({
    siteName: '',
    category: '',
    description: '',
    features: [],
  });

  useEffect(() => {
    const id = searchParams.get('engineer_id');
    if (id) {
      setEngineerId(id);
      dispatch(getSingleEngineer(id));
    }
  }, [searchParams, dispatch]);

  // Set existing image when editing
  useEffect(() => {
    if (engineerId && selectedEngineer?.image_url) {
      setExistingImageUrl(selectedEngineer.image_url);
    }
  }, [selectedEngineer, engineerId]);


  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const data = new FormData();
    data.append('image', file);

    const toastId = toast.loading('Uploading image, please wait...');

    try {
      const result = await dispatch(uploadEngineerAssets(data));

      if (uploadEngineerAssets.fulfilled.match(result)) {
        setImageUrl(result.payload.imageUrl);
        toast.success('Image uploaded successfully!', { id: toastId });
      } else {
        toast.error('Image upload failed.', { id: toastId });
      }
    } catch (err) {
      toast.error('Something went wrong while uploading.', { id: toastId });
    }
  };

  // Function to remove selected image
  const removeSelectedImage = () => {
    setImageFile(null);
    setImageUrl(null);
  };

  const isFormComplete = () => {
    return (
      formData.siteName &&
      formData.category &&
      formData.description &&
      formData.features.length > 0
    );
  };

  return (
    <Suspense fallback={<div></div>}>
      <div className="py-8 pl-8 pr-2 w-full overflow-x-hidden">
        <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px]">
          <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
            {engineerId ? "Edit Engineer" : "Add Engineer"}
          </h1>

          <div className="min-h-screen pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[#000929] font-medium text-[16px]">
                {engineerId ? 'Edit engineer photo' : 'Add engineer photo'}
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
              {/* Left Side - Upload Image */}
              <div className={`space-y-6 ${showPreview ? 'lg:col-span-2' : ''}`}>
                {/* Image Upload Area */}
                <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer w-full relative">
                  {/* Show existing image or new image preview */}
                  {(existingImageUrl || imageUrl) ? (
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="relative w-full h-full flex items-center justify-center">
                        <img
                          src={imageUrl || existingImageUrl}
                          alt="Engineer preview"
                          className="max-h-full max-w-full object-contain rounded-lg"
                        />
                        {/* Remove button */}
                        {/* <button
                          type="button"
                          onClick={removeSelectedImage}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button> */}
                      </div>
                    </div>
                  ) : (
                    // Default upload interface
                    <>
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/gif"
                        className="hidden"
                        id="imageUpload"
                        onChange={handleImageUpload}
                      />
                      <label htmlFor="imageUpload" className="cursor-pointer">
                        <div className="w-full flex justify-center pb-[21px]">
                          <Image src={ImageUploadIcon} alt="ImageUploadIcon" />
                        </div>
                        <p className="text-2xl font-medium pb-[8px]">
                          Drop your image here, or{' '}
                          <span className="text-[#7065F0]">click to browse</span>
                        </p>
                        <p className="text-xs text-gray-500">
                          1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
                        </p>
                      </label>
                    </>
                  )}
                  
                  {/* Upload instructions when image is present */}
                  {(existingImageUrl || imageUrl) && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                      <label htmlFor="imageUpload" className="cursor-pointer text-[#7065F0] hover:text-[#6055E0] font-medium">
                        Click to change image
                      </label>
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/gif"
                        className="hidden"
                        id="imageUpload"
                        onChange={handleImageUpload}
                      />
                    </div>
                  )}
                </div>
                
                {/* File name display */}
                {imageFile && (
                  <p className="text-sm text-green-600 text-center">
                    {imageFile.name} selected (will replace current image)
                  </p>
                )}
                {existingImageUrl && !imageUrl && (
                  <p className="text-sm text-blue-600 text-center">
                    Current profile image will be kept
                  </p>
                )}
              </div>
            </div>

            {/* Engineering Info Section */}
            <EngineeringInformation 
              imageUrl={imageUrl} 
              existingImageUrl={existingImageUrl}
              engineer_id={engineerId} 
            />
          </div>
        </div>
      </div>
    </Suspense>
  );
};

export default Page;