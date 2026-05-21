// 'use client';
// import React, { useEffect, useState } from 'react';
// import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
// import Image from 'next/image';
// import { useDispatch, useSelector } from 'react-redux';
// import TestimonialInformation from '@/components/testimonial-component/testimonialInformation';
// import { useSearchParams } from 'next/navigation';
// import { getSingleTestimonial } from '@/redux/store/features/testimonial/testimonialSlice';
// const Page = () => {
//   const [imageFile, setImageFile] = useState(null);
//   const [clientName, setClientName] = useState('');
//   const [linkProperty, setLinkProperty] = useState('');
//   const [selectedProperty, setSelectedProperty] = useState('');
//   const [description, setDescription] = useState('');
//   const [ratingValue, setRatingValue] = useState('');
//   const [isApproved, setIsApproved] = useState(1);
//   const searchParams = useSearchParams();
//   const testimonial_id = searchParams.get('testimonial_id');

//   const { singleTestimonial } = useSelector((state) => state.testimonial);

//   const payload = {
//     customer_name: clientName,
//     property_id: linkProperty,
//     rating: ratingValue,
//     description,
//     image: imageFile,
//     property_name: selectedProperty,
//     is_approved: isApproved,
//     id: singleTestimonial?.id || null,
//   };


//   const dispatch = useDispatch();

//   const handleImageUpload = async (e) => {
//     const file = e.target.files[0];
//     setImageFile(file);
//     if (!file) return;

//     console.log('Image file in site -> ', file);
//   };

//   // single details
//   useEffect(() => {
//     dispatch(getSingleTestimonial({ id: testimonial_id }));
//   }, []);

//   return (
//     <div className="py-8 pl-6 pr-6 w-full overflow-x-hidden">
//       <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px] ">
//         <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
//           {testimonial_id ? 'Edit Testimonial' : 'Add Testimonial'}
//         </h1>

//         <div className="min-h-screen pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]">
//           <div className="flex justify-between items-center mb-3">
//             <span className="text-[#000929] font-medium text-[16px]">Add Site photo</span>
//           </div>

//           <div className={`grid grid-cols-1 gap-6 mt-3 `}>
//             {/* Left Side - Upload Image and Video */}
//             <div className={`space-y-6 `}>
//               <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer">
//                 <input
//                   type="file"
//                   accept="image/png, image/jpeg, image/gif"
//                   className="hidden"
//                   id="imageUpload"
//                   onChange={handleImageUpload}
//                 />
//                 <label htmlFor="imageUpload" className="cursor-pointer">
//                   <div className="w-full flex justify-center pb-[21px]">
//                     <Image src={ImageUploadIcon} alt="ImageUploadIcon" />
//                   </div>
//                   <p className="text-2xl font-medium pb-[8px]">
//                     Drop your image here, or <span className="text-[#7065F0]">click to browse</span>
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
//                   </p>
//                 </label>
//                 {imageFile && (
//                   <p className="mt-2 text-sm text-green-600">{imageFile.name} selected</p>
//                 )}
//               </div>
//             </div>
//           </div>
//           {/* additional info */}
//           <TestimonialInformation
//             singleTestimonial={singleTestimonial}
//             setClientName={setClientName}
//             setLinkProperty={setLinkProperty}
//             setSelectedProperty={setSelectedProperty}
//             selectedProperty={selectedProperty}
//             setDescription={setDescription}
//             clientName={clientName}
//             setRatingValue={setRatingValue}
//             description={description}
//             payload={payload}
//             isApproved={isApproved}
//             setIsApproved={setIsApproved}
//           />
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
import { useDispatch, useSelector } from 'react-redux';
import TestimonialInformation from '@/components/testimonial-component/testimonialInformation';
import { useSearchParams } from 'next/navigation';
import { getSingleTestimonial } from '@/redux/store/features/testimonial/testimonialSlice';
import { getCurrentUser } from '@/utils/permissions';

const Page = () => {
  const [imageFile, setImageFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null); // Track existing image URL
  const [clientName, setClientName] = useState('');
  const [linkProperty, setLinkProperty] = useState('');
  const [selectedProperty, setSelectedProperty] = useState('');
  const [description, setDescription] = useState('');
  const [ratingValue, setRatingValue] = useState('');
  const [isApproved, setIsApproved] = useState(1);
  
  const searchParams = useSearchParams();
  const testimonial_id = searchParams.get('testimonial_id');

  const { singleTestimonial } = useSelector((state) => state.testimonial);

  const loginUser = getCurrentUser();

  const payload = {
    customer_name: clientName,
    property_id: linkProperty,
    rating: ratingValue,
    description,
    image: imageFile,
    property_name: selectedProperty,
    is_approved: isApproved,
    id: singleTestimonial?.id || null,
    created_by: loginUser?.id,
  };

  const dispatch = useDispatch();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Clear existing image URL when new file is selected
      setExistingImageUrl(null);
    }
  };

  // Function to remove selected image
  const removeSelectedImage = () => {
    setImageFile(null);
    // Don't reset existingImageUrl here as we want to keep the current testimonial image
  };

  // single details
  useEffect(() => {
    if (testimonial_id) {
      dispatch(getSingleTestimonial({ id: testimonial_id }));
    }
  }, [testimonial_id, dispatch]);

  // Populate form if editing
  useEffect(() => {
    if (singleTestimonial) {
      setClientName(singleTestimonial.customer_name || '');
      setLinkProperty(singleTestimonial.property_id || '');
      setSelectedProperty(singleTestimonial.property_name || '');
      setDescription(singleTestimonial.description || '');
      setRatingValue(singleTestimonial.rating || '');
      setIsApproved(singleTestimonial.is_approved || 1);
      
      // Set existing image URL for editing
      if (singleTestimonial.image_url) {
        setExistingImageUrl(singleTestimonial.image_url);
      }
    }
  }, [singleTestimonial]);

  return (
    <div className="py-8 pl-6 pr-6 w-full overflow-x-hidden">
      <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px] ">
        <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
          {testimonial_id ? 'Edit Testimonial' : 'Add Testimonial'}
        </h1>

        <div className="min-h-screen pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[#000929] font-medium text-[16px]">
              {testimonial_id ? 'Edit Testimonial photo' : 'Add Testimonial photo'}
            </span>
          </div>

          <div className={`grid grid-cols-1 gap-6 mt-3 `}>
            {/* Left Side - Upload Image and Video */}
            <div className={`space-y-6 `}>
              <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer w-full relative">
                {/* Show existing image or new image preview */}
                {(existingImageUrl || imageFile) ? (
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img
                        src={imageFile ? URL.createObjectURL(imageFile) : existingImageUrl}
                        alt="Testimonial preview"
                        className="max-h-full max-w-full object-contain rounded-lg"
                      />
                      {/* Remove button
                      <button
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
                {(existingImageUrl || imageFile) && (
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
              {existingImageUrl && !imageFile && (
                <p className="text-sm text-blue-600 text-center">
                  Current testimonial image will be kept
                </p>
              )}
            </div>
          </div>
          
          {/* additional info */}
          <TestimonialInformation
            singleTestimonial={singleTestimonial}
            setClientName={setClientName}
            setLinkProperty={setLinkProperty}
            setSelectedProperty={setSelectedProperty}
            selectedProperty={selectedProperty}
            setDescription={setDescription}
            clientName={clientName}
            setRatingValue={setRatingValue}
            description={description}
            payload={payload}
            isApproved={isApproved}
            setIsApproved={setIsApproved}
            imageFile={imageFile}
            existingImageUrl={existingImageUrl}
            testimonial_id={testimonial_id}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;