// 'use client';
// import { useEffect, useState } from 'react';
// import { Star, ChevronDown } from 'lucide-react';
// import { useDispatch, useSelector } from 'react-redux';
// import {
//   createTestimonial,
//   fetchTestimonials,
// } from '@/redux/store/features/testimonial/testimonialSlice';
// import { toast } from 'sonner';
// import { useRouter } from 'next/navigation';
// import { getPropertyIdAndName } from '@/redux/store/features/viewProperty/viewPropertySlice';

// export default function TestimonialForm({
//   setClientName,
//   clientName,
//   setLinkProperty,
//   setSelectedProperty,
//   selectedProperty,
//   description,
//   setDescription,
//   setRatingValue,
//   payload,
//   singleTestimonial,
//   isApproved,
//   setIsApproved,
// }) {
//   const [rating, setRating] = useState(0);
//   const [hoverRating, setHoverRating] = useState(0);

//   const [isPropertyOpen, setIsPropertyOpen] = useState(false);
//   const dispatch = useDispatch();
//   const router = useRouter();

//   const propertyLinks = ['ababeel', 'chowk flat', 'aminabad shop'];

//   const { property } = useSelector((state) => state.viewProperty.propertyIdName);

//   console.log(property);

//   // fetch property id and name
//   useEffect(() => {
//     dispatch(getPropertyIdAndName());
//   }, []);

//   const isFormValid = () => {
//     return (
//       payload.customer_name !== '' &&
//       payload.rating !== '' &&
//       payload.description !== '' &&
//       payload.rating >= 0.5 // Ensure rating meets minimum constraint
//     );
//   };

//   useEffect(() => {
//     if (singleTestimonial) {
//       setClientName(singleTestimonial?.customer_name || '');
//       setLinkProperty(singleTestimonial?.property_name || '');
//       setDescription(singleTestimonial?.description || '');
//       setIsApproved(singleTestimonial?.is_approved || 0);

//       const existingRating = Number(singleTestimonial?.rating) || 0;
//       setRating(existingRating);
//       setRatingValue(existingRating);
//       setSelectedProperty(singleTestimonial?.property_name || '');
//     }
//   }, [singleTestimonial]);

//   const handleStarClick = (value) => {
//     // Ensure rating is at least 0.5 to satisfy database constraint
//     const validatedValue = value < 0.5 ? 0.5 : value;
//     setRating(validatedValue);
//     setRatingValue(validatedValue);
//   };

//   const handleStarHover = (value) => {
//     setHoverRating(value);
//   };

//   const handleMouseLeave = () => {
//     setHoverRating(0);
//   };

//   const handleAddTestimonialOnWebsite = async () => {
//     // Validate rating before submitting
//     if (payload.rating < 0.5) {
//       toast.error('Rating must be at least 0.5');
//       return;
//     }

//     const toastId = toast.loading('Adding testimonial...');
//     try {
//       const result = await dispatch(createTestimonial(payload)).unwrap();
//       toast.success('Testimonial added as approved');
//       await dispatch(fetchTestimonials({ page: 1, limit: 10 }));
//       router.push('/admin/testimonial-list');
//     } catch (error) {
//       toast.error('Failed to add testimonial');
//       console.error(error);
//     } finally {
//       toast.dismiss(toastId);
//     }
//   };

//   const handleAddTestimonialAsDraft = async () => {
//     // Validate rating before submitting
//     if (payload.rating < 0.5) {
//       toast.error('Rating must be at least 0.5');
//       return;
//     }

//     const toastId = toast.loading('Adding testimonial...');
//     payload.is_approved = 0;
//     try {
//       const result = await dispatch(createTestimonial(payload)).unwrap();
//       toast.success('Testimonial added as draft');
//       await dispatch(fetchTestimonials({ page: 1, limit: 10 }));
//       router.push('/admin/testimonial-list');
//     } catch (error) {
//       toast.error('Failed to add testimonial');
//       console.error(error);
//     } finally {
//       toast.dismiss(toastId);
//     }
//   };

//   return (
//     <div className="py-6">
//       <h2 className="text-xl font-semibold mb-6 text-[#000929]">Add Testimonial Information</h2>

//       <div className="grid md:grid-cols-2 gap-4 mb-6">
//         <div>
//           <label className="text-sm text-[#818181] font-medium mb-1 block">Client Name</label>
//           <div className="relative w-full">
//             <input
//               type="text"
//               value={clientName}
//               onChange={(e) => setClientName(e.target.value)}
//               className="w-full p-[6.5px] pl-4 border-1 border-[#D0D5DD] rounded-md"
//               placeholder="Enter client name"
//               required
//             />
//           </div>
//         </div>
//         <div>
//           <label className="text-sm text-[#818181] font-medium mb-1 block">Property Link</label>
//           <div className="relative w-full">
//             <button
//               type="button"
//               onClick={() => setIsPropertyOpen(!isPropertyOpen)}
//               className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
//             >
//               {selectedProperty || 'Select Linked Property'}
//               <span
//                 className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${
//                   isPropertyOpen
//                     ? 'rotate-180 duration-200 text-[#7065F0]'
//                     : 'rotate-0 duration-200 text-[#818181]'
//                 }`}
//               >
//                 <ChevronDown size={20} />
//               </span>
//             </button>
//             {isPropertyOpen && (
//               <ul className="absolute z-10 border-b mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
//                 {property?.map((prop, ind) => (
//                   <li
//                     key={ind}
//                     onClick={() => {
//                       setSelectedProperty(prop.name); // for display
//                       setLinkProperty(prop.property_id); // save ID in payload
//                       setIsPropertyOpen(false);
//                     }}
//                     className={`px-4 py-2 text-sm cursor-pointer border-[1px] border-b hover:bg-[#F1F0FE] ${
//                       selectedProperty === prop.name ? 'bg-gray-100' : ''
//                     }`}
//                   >
//                     {prop.name}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="mb-6">
//         <label className="block text-sm font-medium text-gray-700 mb-1">Testimonial</label>
//         <textarea
//           maxLength={200}
//           rows={4}
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
//           placeholder="Enter Testimonial"
//         ></textarea>
//         <div
//           className={`text-sm text-right mt-1 ${
//             description.length >= 200
//               ? 'text-red-500'
//               : description.length >= 180
//                 ? 'text-yellow-500'
//                 : 'text-gray-400'
//           }`}
//         >
//           {description.length}/200
//         </div>
//       </div>

//       <div className="mb-8">
//         <label className="block text-sm font-medium text-gray-700 mb-1">Review</label>
//         <div className="flex space-x-1" onMouseLeave={handleMouseLeave}>
//           {[1, 2, 3, 4, 5].map((star) => {
//             const displayRating = hoverRating || rating;
//             const isFilled = displayRating >= star;
//             const isHalfFilled = !isFilled && displayRating >= star - 0.5;

//             return (
//               <div
//                 key={star}
//                 className="relative w-6 h-6"
//                 onMouseEnter={() => handleStarHover(star)}
//               >
//                 {/* Empty star */}
//                 <Star
//                   className={`w-6 h-6 text-gray-300 ${isFilled ? 'opacity-0' : 'opacity-100'}`}
//                   fill="none"
//                 />

//                 {/* Half star */}
//                 {isHalfFilled && (
//                   <div className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
//                     <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
//                   </div>
//                 )}

//                 {/* Full star */}
//                 {isFilled && (
//                   <div className="absolute inset-0">
//                     <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
//                   </div>
//                 )}

//                 {/* Clickable areas for half-star selection */}
//                 <div className="absolute inset-0 flex">
//                   <div
//                     className="w-1/2 h-full"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleStarClick(star - 0.5);
//                     }}
//                     onMouseEnter={() => handleStarHover(star - 0.5)}
//                   ></div>
//                   <div
//                     className="w-1/2 h-full"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       handleStarClick(star);
//                     }}
//                     onMouseEnter={() => handleStarHover(star)}
//                   ></div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//         <div className="text-sm text-gray-500 mt-1">
//           Selected Rating: {rating === 0 ? 'Not rated' : rating}
//         </div>
//       </div>
//       <div className="flex justify-end">
//         <div className="flex flex-col sm:flex-row items-center justify-end w-full gap-4 sm:gap-6 mt-8">
//           <button
//             className={`
//         rounded-[5.6px]
//         text-sm px-6 py-2 transition-all
//         w-full sm:w-[213px]
//         whitespace-nowrap
//         ${
//           isFormValid()
//             ? 'text-white bg-[#7065F0] hover:bg-[#6055E0] cursor-pointer'
//             : 'text-gray-400 bg-[#7065F0] cursor-not-allowed opacity-70'
//         }
//       `}
//             onClick={isFormValid() ? handleAddTestimonialOnWebsite : undefined}
//             disabled={!isFormValid()}
//           >
//             {singleTestimonial ? 'Update Testimonial' : 'Upload on Website'}
//           </button>

//           {!singleTestimonial && (
//             <button
//               className={`
//           rounded-[5.6px]
//           text-sm px-6 py-2 border transition-all
//           w-full sm:w-[213px]
//           whitespace-nowrap
//           ${
//             isFormValid()
//               ? 'text-[#DC362E] bg-red-100 border-[#DC362E] hover:bg-red-200 cursor-pointer'
//               : 'text-[#DC362E] bg-gray-100 border-[#DC362E] cursor-not-allowed opacity-70'
//           }
//         `}
//               onClick={isFormValid() ? handleAddTestimonialAsDraft : undefined}
//               disabled={!isFormValid()}
//             >
//               Save as Draft
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';
import { useEffect, useState } from 'react';
import { Star, ChevronDown } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import {
  createTestimonial,
  fetchTestimonials,
} from '@/redux/store/features/testimonial/testimonialSlice';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { getPropertyIdAndName } from '@/redux/store/features/viewProperty/viewPropertySlice';

export default function TestimonialForm({
  setClientName,
  clientName,
  setLinkProperty,
  setSelectedProperty,
  selectedProperty,
  description,
  setDescription,
  setRatingValue,
  payload,
  singleTestimonial,
  isApproved,
  setIsApproved,
}) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isPropertyOpen, setIsPropertyOpen] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  const dispatch = useDispatch();
  const router = useRouter();

  const { property } = useSelector((state) => state.viewProperty.propertyIdName);


  // fetch property id and name
  useEffect(() => {
    dispatch(getPropertyIdAndName());
  }, []);

  const validateForm = () => {
    const errors = {};

    if (!payload.customer_name?.trim()) {
      errors.clientName = 'Client name is required';
    }

    if (!payload.property_id) {
      errors.linkProperty = 'Please select a property';
    }

    if (!payload.description?.trim()) {
      errors.description = 'Testimonial description is required';
    } else if (payload.description.length < 10) {
      errors.description = 'Description must be at least 10 characters long';
    }

    if (!payload.rating || payload.rating < 0.5) {
      errors.rating = 'Rating must be at least 0.5';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const isFormValid = () => {
    return (
      payload.customer_name?.trim() &&
      payload.property_id &&
      payload.description?.trim() &&
      payload.rating >= 0.5
    );
  };

  useEffect(() => {
    if (singleTestimonial) {
      setClientName(singleTestimonial?.customer_name || '');
      setLinkProperty(singleTestimonial?.property_name || '');
      setDescription(singleTestimonial?.description || '');
      setIsApproved(singleTestimonial?.is_approved || 0);

      const existingRating = Number(singleTestimonial?.rating) || 0;
      setRating(existingRating);
      setRatingValue(existingRating);
      setSelectedProperty(singleTestimonial?.property_name || '');
    }
  }, [singleTestimonial]);

  const handleStarClick = (value) => {
    const validatedValue = value < 0.5 ? 0.5 : value;
    setRating(validatedValue);
    setRatingValue(validatedValue);
    // Clear rating error when user selects a rating
    if (validationErrors.rating) {
      setValidationErrors((prev) => ({ ...prev, rating: '' }));
    }
  };

  const handleStarHover = (value) => {
    setHoverRating(value);
  };

  const handleMouseLeave = () => {
    setHoverRating(0);
  };

  const handleInputChange = (field, value, setter) => {
    setter(value);
    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handlePropertySelect = (propertyId, propertyName) => {
    setSelectedProperty(propertyName);
    setLinkProperty(propertyId);
    setIsPropertyOpen(false);
    // Clear property error when user selects a property
    if (validationErrors.linkProperty) {
      setValidationErrors((prev) => ({ ...prev, linkProperty: '' }));
    }
  };

  const showValidationErrors = () => {
    if (!validateForm()) {
      const errorMessages = Object.values(validationErrors).filter((msg) => msg);
      if (errorMessages.length > 0) {
        toast.error(`Please fix the following: ${errorMessages.join(', ')}`);
      }
      return false;
    }
    return true;
  };

  const handleAddTestimonialOnWebsite = async () => {
    if (!showValidationErrors()) return;

    const toastId = toast.loading('Adding testimonial...');
    try {
      const result = await dispatch(createTestimonial(payload)).unwrap();
      toast.success('Testimonial added as approved');
      await dispatch(fetchTestimonials({ page: 1, limit: 10 }));
      router.push('/admin/testimonial-list');
    } catch (error) {
      toast.error('Failed to add testimonial');
      console.error(error);
    } finally {
      toast.dismiss(toastId);
    }
  };

  const handleAddTestimonialAsDraft = async () => {
    if (!showValidationErrors()) return;

    const toastId = toast.loading('Adding testimonial...');
    payload.is_approved = 0;
    try {
      const result = await dispatch(createTestimonial(payload)).unwrap();
      toast.success('Testimonial added as draft');
      await dispatch(fetchTestimonials({ page: 1, limit: 10 }));
      router.push('/admin/testimonial-list');
    } catch (error) {
      toast.error('Failed to add testimonial');
      console.error(error);
    } finally {
      toast.dismiss(toastId);
    }
  };

  return (
    <div className="py-6">
      <h2 className="text-xl font-semibold mb-6 text-[#000929]">Add Testimonial Information</h2>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Client Name</label>
          <div className="relative w-full">
            <input
              type="text"
              value={clientName}
              onChange={(e) => handleInputChange('clientName', e.target.value, setClientName)}
              className={`w-full p-[6.5px] pl-4 border-1 rounded-md ${
                validationErrors.clientName ? 'border-red-500' : 'border-[#D0D5DD]'
              }`}
              placeholder="Enter client name"
              required
            />
            {validationErrors.clientName && (
              <p className="text-red-500 text-xs mt-1">{validationErrors.clientName}</p>
            )}
          </div>
        </div>
        {/* <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Linked Property</label>
          <div className="relative w-full">
            <button
              type="button"
              onClick={() => setIsPropertyOpen(!isPropertyOpen)}
              className={`w-full text-left border rounded-md px-4 py-2 text-sm bg-white relative ${
                validationErrors.linkProperty ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              {selectedProperty || 'Select Property'}
              <span
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${
                  isPropertyOpen
                    ? 'rotate-180 duration-200 text-[#7065F0]'
                    : 'rotate-0 duration-200 text-[#818181]'
                }`}
              >
                <ChevronDown size={20} />
              </span>
            </button>
            {isPropertyOpen && (
              <ul className="absolute z-10 border-b mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {property?.map((prop, ind) => (
                  <li
                    key={ind}
                    onClick={() => handlePropertySelect(prop.property_id, prop.name)}
                    className={`px-4 py-2 text-sm cursor-pointer border-[1px] border-b hover:bg-[#F1F0FE] ${
                      selectedProperty === prop.name ? 'bg-gray-100' : ''
                    }`}
                  >
                    {prop.name}
                  </li>
                ))}
              </ul>
            )}
            {validationErrors.linkProperty && (
              <p className="text-red-500 text-xs mt-1">{validationErrors.linkProperty}</p>
            )}
          </div>
        </div> */}

        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Linked Property</label>
          <div className="relative w-full">
            <button
              type="button"
              onClick={() => {
                setIsPropertyOpen(!isPropertyOpen);
                setSearchTerm(''); // Reset search when opening
              }}
              className={`w-full text-left border rounded-md px-4 py-2 text-sm bg-white relative ${
                validationErrors.linkProperty ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              {selectedProperty || 'Select Property'}
              <span
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${
                  isPropertyOpen
                    ? 'rotate-180 duration-200 text-[#7065F0]'
                    : 'rotate-0 duration-200 text-[#818181]'
                }`}
              >
                <ChevronDown size={20} />
              </span>
            </button>

            {isPropertyOpen && (
              <div className="absolute z-10 mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {/*  Search Input */}
                <div className="p-2 border-b">
                  <input
                    type="text"
                    placeholder="Search property..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-3 py-2 text-sm  outline-none "
                  />
                </div>

                {/* Property List */}
                <ul>
                  {property
                    ?.filter((prop) => prop.name.toLowerCase().includes(searchTerm.toLowerCase()))
                    .map((prop, ind) => (
                      <li
                        key={ind}
                        onClick={() => handlePropertySelect(prop.property_id, prop.name)}
                        className={`px-4 py-2 text-sm cursor-pointer hover:bg-[#F1F0FE] border-b ${
                          selectedProperty === prop.name ? 'bg-gray-100' : ''
                        }`}
                      >
                        {prop.name}
                      </li>
                    ))}
                </ul>
              </div>
            )}

            {validationErrors.linkProperty && (
              <p className="text-red-500 text-xs mt-1">{validationErrors.linkProperty}</p>
            )}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">Testimonial</label>
        <textarea
          maxLength={200}
          rows={4}
          value={description}
          onChange={(e) => handleInputChange('description', e.target.value, setDescription)}
          className={`w-full border rounded-md px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-200 ${
            validationErrors.description ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter Testimonial"
        ></textarea>
        <div className="flex justify-between">
          <div>
            {validationErrors.description && (
              <p className="text-red-500 text-xs mt-1">{validationErrors.description}</p>
            )}
          </div>
          <div
            className={`text-sm mt-1 ${
              description.length >= 200
                ? 'text-red-500'
                : description.length >= 180
                  ? 'text-yellow-500'
                  : 'text-gray-400'
            }`}
          >
            {description.length}/200
          </div>
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-1">Review</label>
        <div className="flex space-x-1" onMouseLeave={handleMouseLeave}>
          {[1, 2, 3, 4, 5].map((star) => {
            const displayRating = hoverRating || rating;
            const isFilled = displayRating >= star;
            const isHalfFilled = !isFilled && displayRating >= star - 0.5;

            return (
              <div
                key={star}
                className="relative w-6 h-6"
                onMouseEnter={() => handleStarHover(star)}
              >
                {/* Empty star */}
                <Star
                  className={`w-6 h-6 text-gray-300 ${isFilled ? 'opacity-0' : 'opacity-100'}`}
                  fill="none"
                />

                {/* Half star */}
                {isHalfFilled && (
                  <div className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
                    <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
                  </div>
                )}

                {/* Full star */}
                {isFilled && (
                  <div className="absolute inset-0">
                    <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
                  </div>
                )}

                {/* Clickable areas for half-star selection */}
                <div className="absolute inset-0 flex">
                  <div
                    className="w-1/2 h-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStarClick(star - 0.5);
                    }}
                    onMouseEnter={() => handleStarHover(star - 0.5)}
                  ></div>
                  <div
                    className="w-1/2 h-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStarClick(star);
                    }}
                    onMouseEnter={() => handleStarHover(star)}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between">
          <div>
            {validationErrors.rating && (
              <p className="text-red-500 text-xs mt-1">{validationErrors.rating}</p>
            )}
          </div>
          <div className="text-sm text-gray-500 mt-1">
            Selected Rating: {rating === 0 ? 'Not rated' : rating}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <div className="flex flex-col sm:flex-row items-center justify-end w-full gap-4 sm:gap-6 mt-8">
          <button
            className={`
              rounded-[5.6px]
              text-sm px-6 py-2 transition-all
              w-full sm:w-[213px]
              whitespace-nowrap
              ${
                isFormValid()
                  ? 'text-white bg-[#7065F0] hover:bg-[#6055E0] cursor-pointer'
                  : 'text-gray-400 bg-[#7065F0] cursor-not-allowed opacity-70'
              }
            `}
            onClick={isFormValid() ? handleAddTestimonialOnWebsite : showValidationErrors}
            disabled={!isFormValid()}
          >
            {singleTestimonial ? 'Update Testimonial' : 'Upload on Website'}
          </button>

          {!singleTestimonial && (
            <button
              className={`
                rounded-[5.6px]
                text-sm px-6 py-2 border transition-all
                w-full sm:w-[213px]
                whitespace-nowrap
                ${
                  isFormValid()
                    ? 'text-[#DC362E] bg-red-100 border-[#DC362E] hover:bg-red-200 cursor-pointer'
                    : 'text-[#DC362E] bg-gray-100 border-[#DC362E] cursor-not-allowed opacity-70'
                }
              `}
              onClick={isFormValid() ? handleAddTestimonialAsDraft : showValidationErrors}
              disabled={!isFormValid()}
            >
              Save as Draft
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
