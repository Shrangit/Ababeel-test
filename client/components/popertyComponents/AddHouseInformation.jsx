// 'use client';
// import React, { useEffect, useRef, useState } from 'react';
// import AddcityFeaturesIcon from '@/public/citylogos/addCityFeaturesIcon.svg';
// import MoneyIcon from '@/public/citylogos/tdesign_money.svg';
// import RupeeIcon from '@/public/propertyIcons/rupee_icon.svg';
// import BathIcon from '@/public/propertyIcons/bath_icon.svg';
// import BedIcon from '@/public/propertyIcons/bed_icon.svg';
// import FitIcon from '@/public/propertyIcons/square_fiticon.svg';
// import FloorIcon from '@/public/propertyIcons/floor_icon.svg';
// import Address from '@/public/propertyIcons/address.svg';
// import { ChevronDown, X } from 'lucide-react';
// import Image from 'next/image';
// import * as FaIcons from 'react-icons/fa';
// import { toast } from 'sonner';
// import { useDispatch } from 'react-redux';
// import { createProperty } from '@/redux/store/features/admin-property/propertySlice';
// import { useRouter } from 'next/navigation';

// const AddHouseInformation = ({
//   formData,
//   setFormData,
//   siteStatus,
//   siteName,
//   category,
//   imageUrls,
//   videoUrl,
//   siteId,
//   user,
// }) => {
//   // Additional features state and refs
//   const [features, setFeatures] = useState([]);
//   const [featureInput, setFeatureInput] = useState('');
//   const [selectedIcon, setSelectedIcon] = useState(null);
//   const [iconPopupOpen, setIconPopupOpen] = useState(false);
//   const [iconSearch, setIconSearch] = useState('');
//   const iconKeys = Object.keys(FaIcons).filter((name) =>
//     name.toLowerCase().includes(iconSearch.toLowerCase())
//   );
//   const iconButtonRef = useRef(null);
//   const popupRef = useRef(null);
//   const [openUpward, setOpenUpward] = useState(false);

//   // Existing states
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState('Select Category');
//   const dropdownRef = useRef(null);
//   const [dropUp, setDropUp] = useState(false);
//   const [selectedFacing, setSelectedFacing] = useState('Select Property Face');
//   const [facingOpen, setFacingOpen] = useState(false);
//   const [facingDropUp, setFacingDropUp] = useState(false);
//   const facingDropdownRef = useRef(null);
//   const [priceError, setPriceError] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const Categories = ['Villas', 'Bunglow', 'House'];
//   const Facings = ['East', 'West', 'North', 'South'];

//   const [placeholder, setPlaceholder] = useState('Enter Feature of Property');

//   useEffect(() => {
//     const checkMobile = () => {
//       if (window.matchMedia('(max-width: 640px)').matches) {
//         setPlaceholder('Enter Feature');
//       } else {
//         setPlaceholder('Enter Feature of City');
//       }
//     };

//     checkMobile(); // initial load
//     window.addEventListener('resize', checkMobile);

//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   // Add this validation function
//   const validatePrice = (value) => {
//     if (value === '') {
//       setPriceError('');
//       return true;
//     }

//     const numValue = Number(value);

//     if (isNaN(numValue) || numValue < 0) {
//       setPriceError('Price must be a positive number');
//       return false;
//     }

//     if (numValue > 1000000000) {
//       setPriceError('Price cannot exceed 1,000,000,000');
//       return false;
//     }

//     if (!/^\d+$/.test(value)) {
//       setPriceError('Price must be a whole number (no decimals)');
//       return false;
//     }

//     setPriceError('');
//     return true;
//   };

//   const payload = {
//     site_id: siteId,
//     site_name: siteName,
//     site_status: siteStatus,
//     name: formData.propertyName || null,
//     category: category,
//     property_type: formData.category,
//     price: formData.price || null,
//     square_foot: formData.squareFoot || null,
//     floors: formData.floors || null,
//     bathrooms: formData.bathroom || null,
//     bedrooms: formData.bedroom || null,
//     max_rooms: formData.maxRoom || null,
//     property_facing: formData.facing || null,
//     property_address: formData.address,
//     additional_features: formData.features,
//     created_by: user?.id,
//     image_urls: imageUrls || null,
//     video_url: videoUrl || null,
//   };
//   const router = useRouter();
//   const dispatch = useDispatch();

//   // const handleAddHouseInformation = async () => {
//   //   try {
//   //     console.log(payload);
//   //     await dispatch(createProperty(payload)).unwrap();

//   //     toast.success('Property added successfully!');
//   //     router.push('/admin/admin-property-list');
//   //   } catch (error) {
//   //     toast.error(error?.message || 'Failed to add property');
//   //   }
//   // };

//   // Update handleAddHouseInformation to validate price before submission
//   const handleAddHouseInformation = async () => {
//     // Prevent multiple submissions
//     if (isSubmitting) {
//       return;
//     }

//     // Validate all required fields including price
//     if (!formData.price || formData.price === '') {
//       toast.error('Price is required');
//       return;
//     }

//     if (!validatePrice(formData.price)) {
//       toast.error('Please fix price validation errors');
//       return;
//     }

//     // Check if price is within valid range
//     const priceNum = Number(formData.price);
//     if (priceNum <= 0 || priceNum > 1000000000) {
//       toast.error('Please enter a valid price between 1 and 1,000,000,000');
//       return;
//     }

//     setIsSubmitting(true); // Disable button

//     try {
//       await dispatch(createProperty(payload)).unwrap();

//       toast.success('Property added successfully!');
//       router.push('/admin/admin-property-list');
//     } catch (error) {
//       toast.error(error?.message || 'Failed to add property');
//     } finally {
//       setIsSubmitting(false); // Re-enable button
//     }
//   };

//   // const handleInputChange = (e) => {
//   //   const { name, value } = e.target;
//   //   setFormData((prev) => ({ ...prev, [name]: value }));
//   // };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;

//     if (name === 'price') {
//       // Validate price in real-time
//       validatePrice(value);
//     }

//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFormData((prev) => ({ ...prev, category }));
//     setIsOpen(false);
//   };

//   const handleFacingSelect = (face) => {
//     setSelectedFacing(face);
//     setFormData((prev) => ({ ...prev, facing: face }));
//     setFacingOpen(false);
//   };

//   // const handleAddFeature = () => {
//   //   if (features.length >= 6) return toast.error('Max 6 features allowed');
//   //   if (!featureInput.trim()) return toast.error('Feature text is required');
//   //   if (!selectedIcon) return toast.error('Icon is required');

//   //   const newFeature = { text: featureInput.trim(), icon: selectedIcon };
//   //   setFeatures([...features, newFeature]);

//   //   // Only push feature text to formData
//   //   setFormData((prev) => ({
//   //     ...prev,
//   //     features: [...(prev.features || []), featureInput.trim()],
//   //   }));

//   //   setFeatureInput('');
//   //   setSelectedIcon(null);
//   //   setIconPopupOpen(false);
//   // };

//   const handleAddFeature = () => {
//     if ((formData.features || []).length >= 6) return toast.error('Max 6 features allowed');
//     if (!featureInput.trim()) return toast.error('Feature text is required');
//     if (!selectedIcon) return toast.error('Icon is required');

//     const newFeature = { text: featureInput.trim(), icon: selectedIcon };

//     // Update formData with complete feature object
//     setFormData((prev) => ({
//       ...prev,
//       features: [...(prev.features || []), newFeature],
//     }));

//     setFeatureInput('');
//     setSelectedIcon(null);
//     setIconPopupOpen(false);
//   };

//   const removeFeature = (index) => {
//     const updated = [...features];
//     updated.splice(index, 1);
//     setFeatures(updated);

//     // Remove by index from formData.features array
//     setFormData((prev) => ({
//       ...prev,
//       features: prev.features?.filter((_, i) => i !== index) || [],
//     }));
//   };

//   // Icon popup positioning and outside click handler
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (
//         popupRef.current &&
//         !popupRef.current.contains(e.target) &&
//         !iconButtonRef.current.contains(e.target)
//       ) {
//         setIconPopupOpen(false);
//       }
//     };

//     if (iconPopupOpen) {
//       setOpenUpward(true); // Always open popup upward
//       document.addEventListener('mousedown', handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [iconPopupOpen]);

//   // Optional: Close dropdowns on outside click
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//       if (facingDropdownRef.current && !facingDropdownRef.current.contains(event.target)) {
//         setFacingOpen(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   // DropUp detection for category dropdown
//   useEffect(() => {
//     if (!isOpen) return;

//     const rect = dropdownRef.current?.getBoundingClientRect();
//     const spaceBelow = window.innerHeight - rect.bottom;
//     const spaceAbove = rect.top;

//     if (spaceBelow < 200 && spaceAbove > 200) {
//       setDropUp(true);
//     } else {
//       setDropUp(false);
//     }
//   }, [isOpen]);

//   // DropUp detection for facing dropdown
//   useEffect(() => {
//     if (!facingOpen) return;

//     const rect = facingDropdownRef.current?.getBoundingClientRect();
//     const spaceBelow = window.innerHeight - rect.bottom;
//     const spaceAbove = rect.top;

//     if (spaceBelow < 200 && spaceAbove > 200) {
//       setFacingDropUp(true);
//     } else {
//       setFacingDropUp(false);
//     }
//   }, [facingOpen]);

//   return (
//     <div className="w-full mt-[34px]">
//       <h2 className="text-[16px] font-medium leading-none tracking-[-0.16px] text-[#000929] mb-4">
//         Add House Information
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-[36px]">
//         {/* Property Name */}
//         <div>
//           <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
//             Property Name
//           </label>
//           <input
//             type="text"
//             name="propertyName"
//             value={formData.propertyName}
//             onChange={handleInputChange}
//             placeholder="Name"
//             className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm"
//           />
//         </div>

//         {/* Property Categories */}
//         <div>
//           <label className="text-[14px] text-[#818181] font-medium leading-none tracking-[-0.14px] block mb-1">
//             Property Categories
//           </label>
//           <div className="relative w-full" ref={dropdownRef}>
//             <button
//               type="button"
//               onClick={() => setIsOpen(!isOpen)}
//               className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white"
//             >
//               {selectedCategory}
//               <span
//                 className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
//                   isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
//                 }`}
//               >
//                 <ChevronDown size={20} className="cursor-pointer" />
//               </span>
//             </button>

//             {isOpen && (
//               <ul
//                 className={`absolute z-10 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto ${
//                   dropUp ? 'bottom-full mb-1' : 'mt-1'
//                 }`}
//               >
//                 {Categories.map((category, index) => (
//                   <li
//                     key={index}
//                     onClick={() => handleCategorySelect(category)}
//                     className={`px-4 py-2 text-sm hover:bg-gray-100 border-b cursor-pointer ${
//                       selectedCategory === category ? 'bg-gray-100' : ''
//                     }`}
//                   >
//                     {category}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="mt-6 grid gap-7 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//         {/* Price */}
//         <div>
//           <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
//             Price *
//           </label>
//           <div className="relative">
//             <Image src={RupeeIcon} alt="rupeeIcon" className="absolute top-2.5 left-3" />
//             <input
//               type="number"
//               name="price"
//               value={formData.price}
//               onChange={handleInputChange}
//               min="0"
//               max="1000000000"
//               placeholder="0000"
//               className={`w-full border rounded-md px-10 py-2 text-sm ${
//                 priceError ? 'border-red-500' : 'border-gray-300'
//               }`}
//               required
//             />
//           </div>
//           {priceError && <p className="text-red-500 text-xs mt-1">{priceError}</p>}
//           {/* <p className="text-xs text-gray-500 mt-1">
//             Must be a whole number between 1 and 1,000,000,000
//           </p> */}
//         </div>

//         {/* Square Foot */}
//         <div>
//           <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
//             Square Feet
//           </label>
//           <div className="relative">
//             <Image src={FitIcon} alt="squareFitIcon" className="absolute top-2.5 left-3" />
//             <input
//               type="number"
//               name="squareFoot"
//               value={formData.squareFoot}
//               onChange={handleInputChange}
//               min={0}
//               placeholder="0000"
//               className="w-full border border-gray-300 rounded-md px-10 py-2 text-sm"
//             />
//           </div>
//         </div>

//         {/* Floors */}
//         <div>
//           <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
//             Floors
//           </label>
//           <div className="relative">
//             <Image src={FloorIcon} alt="floorIcon" className="absolute top-2.5 left-3" />
//             <input
//               type="number"
//               name="floors"
//               value={formData.floors}
//               onChange={handleInputChange}
//               min={0}
//               placeholder="0000"
//               className="w-full border border-gray-300 rounded-md px-10 py-2 text-sm"
//             />
//           </div>
//         </div>

//         {/* Bathroom */}
//         <div>
//           <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
//             Bathroom
//           </label>
//           <div className="relative">
//             <Image src={BathIcon} alt="bathIcon" className="absolute top-2.5 left-3" />
//             <input
//               type="number"
//               name="bathroom"
//               value={formData.bathroom}
//               onChange={handleInputChange}
//               min={0}
//               placeholder="0000"
//               className="w-full border border-gray-300 rounded-md px-10 py-2 text-sm"
//             />
//           </div>
//         </div>

//         {/* Bedroom */}
//         <div>
//           <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
//             Bedroom
//           </label>
//           <div className="relative">
//             <Image src={BedIcon} alt="bedIcon" className="absolute top-2.5 left-3" />
//             <input
//               type="number"
//               name="bedroom"
//               value={formData.bedroom}
//               onChange={handleInputChange}
//               min={0}
//               placeholder="0000"
//               className="w-full border border-gray-300 rounded-md px-10 py-2 text-sm"
//             />
//           </div>
//         </div>

//         {/* Max Room */}
//         <div>
//           <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
//             Max Room
//           </label>
//           <div className="relative">
//             <Image src={BedIcon} alt="bedIcon" className="absolute top-2.5 left-3" />
//             <input
//               type="number"
//               name="maxRoom"
//               value={formData.maxRoom}
//               onChange={handleInputChange}
//               min={0}
//               placeholder="0000"
//               className="w-full border border-gray-300 rounded-md px-10 py-2 text-sm"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Property Facing */}
//       <div className="mt-6" ref={facingDropdownRef}>
//         <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
//           Property Facing
//         </label>
//         <div className="relative w-full md:w-[50%]">
//           <button
//             type="button"
//             onClick={() => setFacingOpen(!facingOpen)}
//             className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white"
//           >
//             {selectedFacing}
//             <span
//               className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
//                 facingOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
//               }`}
//             >
//               <ChevronDown size={20} className="cursor-pointer" />
//             </span>
//           </button>

//           {facingOpen && (
//             <ul
//               className={`absolute z-10 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto ${
//                 facingDropUp ? 'bottom-full mb-1' : 'mt-1'
//               }`}
//             >
//               {Facings.map((face, index) => (
//                 <li
//                   key={index}
//                   onClick={() => handleFacingSelect(face)}
//                   className={`px-4 py-2 text-sm hover:bg-gray-100 border-b cursor-pointer ${
//                     selectedFacing === face ? 'bg-gray-100' : ''
//                   }`}
//                 >
//                   {face}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>

//       {/* Property Address */}
//       <div className="mt-7">
//         <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
//           Property Address
//         </label>
//         <div className="relative">
//           <Image src={Address} alt="addressIcon" className="absolute top-2.5 left-3" />
//           <textarea
//             name="address"
//             value={formData.address}
//             onChange={handleInputChange}
//             placeholder="Enter Address of Your Property"
//             className="w-full min-h-[80px] border border-gray-300 rounded-md px-10 py-2 text-sm placeholder:align-top resize-none"
//           />
//         </div>
//       </div>

//       {/* Additional Features Section */}
//       <div className="w-[70%] mt-3.5 relative">
//         <label className="text-sm text-[#818181] font-medium mb-1 block">
//           Additional Features (Optional)
//         </label>
//         <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
//           <input
//             type="text"
//             value={featureInput}
//             onChange={(e) => setFeatureInput(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && handleAddFeature()}
//             placeholder={placeholder}
//             className="flex-1 border pl-[44px] border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none"
//           />
//           <button
//             ref={iconButtonRef}
//             type="button"
//             onClick={() => setIconPopupOpen(true)}
//             className="top-2.5 text-[#7065F0] text-sm font-medium underline absolute right-4 cursor-pointer"
//           >
//             Add Icon
//           </button>
//           <div className="absolute left-4 bottom-2.5">
//             {selectedIcon ? (
//               <selectedIcon.icon className="text-[#7065F0] text-lg" />
//             ) : (
//               <Image src={AddcityFeaturesIcon} alt="addCityFeaturesIcon" width={20} height={20} />
//             )}
//           </div>
//         </div>

//         {iconPopupOpen && (
//           <div
//             ref={popupRef}
//             className={`absolute z-50 w-[350px] max-h-[350px] overflow-y-auto bg-white border border-gray-300 shadow-md p-4 rounded-lg ${
//               openUpward ? 'bottom-full mb-2' : 'mt-2'
//             }`}
//           >
//             <input
//               type="text"
//               placeholder="Search icons..."
//               value={iconSearch}
//               onChange={(e) => setIconSearch(e.target.value)}
//               className="border border-gray-300 rounded-md px-3 py-1 text-sm w-full mb-3"
//             />
//             <div className="grid grid-cols-5 gap-3">
//               {iconKeys.slice(0, 40).map((name) => {
//                 const Icon = FaIcons[name];
//                 return (
//                   <div
//                     key={name}
//                     className="cursor-pointer p-2 rounded hover:bg-[#F1F0FE] flex justify-center"
//                     onClick={() => {
//                       setSelectedIcon({ name, icon: Icon });
//                       setIconPopupOpen(false);
//                     }}
//                   >
//                     <Icon className="text-[#7065F0] text-lg" />
//                   </div>
//                 );
//               })}
//               {iconKeys.length === 0 && (
//                 <p className="text-center col-span-5 text-xs text-gray-400">No icons found.</p>
//               )}
//             </div>
//           </div>
//         )}

//         {/* Features List - Updated to use formData.features */}
//         <ul className="mt-5 space-y-[4px] text-sm text-[#000929]">
//           {formData.features?.map((feature, index) => {
//             const Icon = feature.icon?.icon || MoneyIcon;
//             return (
//               <li key={index} className="flex items-center justify-between gap-2 group">
//                 <div className="flex items-center gap-2">
//                   <Icon className="text-[#7065F0] text-lg" />
//                   {feature.text}
//                 </div>
//                 <button
//                   onClick={() => removeFeature(index)}
//                   className="text-gray-400 hover:text-red-500 transition-colors"
//                 >
//                   <X size={16} />
//                 </button>
//               </li>
//             );
//           })}
//         </ul>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex flex-col sm:flex-row gap-[32px] mt-6 mb-[34px] w-[456px]">
//         <button
//           className="rounded-[5.6px] w-[50%] text-white text-sm px-6 py-1.5 bg-[#7065F0] cursor-pointer"
//           onClick={handleAddHouseInformation}
//           disabled={isSubmitting}
//         >
//           {isSubmitting ? 'Adding Property...' : 'Add Property'}
//         </button>
//         <button className="rounded-[5.6px] w-[50%] text-[#DC362E] text-sm px-6 py-1.5 bg-red-100 border border-[#DC362E] cursor-pointer">
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AddHouseInformation;

'use client';
import React, { useEffect, useRef, useState } from 'react';
import AddcityFeaturesIcon from '@/public/citylogos/addCityFeaturesIcon.svg';
import MoneyIcon from '@/public/citylogos/tdesign_money.svg';
import RupeeIcon from '@/public/propertyIcons/rupee_icon.svg';
import BathIcon from '@/public/propertyIcons/bath_icon.svg';
import BedIcon from '@/public/propertyIcons/bed_icon.svg';
import FitIcon from '@/public/propertyIcons/square_fiticon.svg';
import FloorIcon from '@/public/propertyIcons/floor_icon.svg';
import Address from '@/public/propertyIcons/address.svg';
import { ChevronDown, X } from 'lucide-react';
import Image from 'next/image';
import * as FaIcons from 'react-icons/fa';
import { toast } from 'sonner';
import { useDispatch } from 'react-redux';
import { createProperty } from '@/redux/store/features/admin-property/propertySlice';
import { useRouter } from 'next/navigation';

const AddHouseInformation = ({
  formData,
  setFormData,
  siteStatus,
  siteName,
  category,
  imageUrls,
  videoUrl,
  siteId,
  user,
}) => {
  // Additional features state and refs
  const [features, setFeatures] = useState([]);
  const [featureInput, setFeatureInput] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [iconPopupOpen, setIconPopupOpen] = useState(false);
  const [iconSearch, setIconSearch] = useState('');
  const iconKeys = Object.keys(FaIcons).filter((name) =>
    name.toLowerCase().includes(iconSearch.toLowerCase())
  );
  const iconButtonRef = useRef(null);
  const popupRef = useRef(null);
  const [openUpward, setOpenUpward] = useState(false);

  // Existing states
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Select Category');
  const dropdownRef = useRef(null);
  const [dropUp, setDropUp] = useState(false);
  const [selectedFacing, setSelectedFacing] = useState('Select Property Face');
  const [facingOpen, setFacingOpen] = useState(false);
  const [facingDropUp, setFacingDropUp] = useState(false);
  const facingDropdownRef = useRef(null);
  const [priceError, setPriceError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // New state for field-specific errors
  const [fieldErrors, setFieldErrors] = useState({
    squareFoot: '',
    floors: '',
    bathroom: '',
    bedroom: '',
    maxRoom: '',
  });

  const Categories = ['Villas', 'Bunglow', 'House'];
  const Facings = ['East', 'West', 'North', 'South'];

  const [placeholder, setPlaceholder] = useState('Enter Feature of Property');

  useEffect(() => {
    const checkMobile = () => {
      if (window.matchMedia('(max-width: 640px)').matches) {
        setPlaceholder('Enter Feature');
      } else {
        setPlaceholder('Enter Feature of City');
      }
    };

    checkMobile(); // initial load
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Common validation function for all numeric fields
  const validateNumericField = (fieldName, value, fieldLabel = 'Field') => {
    if (value === '' || value === undefined || value === null) {
      setFieldErrors((prev) => ({ ...prev, [fieldName]: '' }));
      return true;
    }

    // Convert to string for validation
    const stringValue = String(value);

    // Check if it contains any non-numeric characters (including e, E, +, -, ., etc.)
    if (!/^\d+$/.test(stringValue)) {
      setFieldErrors((prev) => ({
        ...prev,
        [fieldName]: `${fieldLabel} must contain only whole numbers (0-9)`,
      }));
      return false;
    }

    // Convert to number for range checks
    const numValue = Number(stringValue);

    // Check if it's positive (greater than or equal to 0)
    if (numValue < 0) {
      setFieldErrors((prev) => ({
        ...prev,
        [fieldName]: `${fieldLabel} must be a positive number (0 or greater)`,
      }));
      return false;
    }

    // Maximum value check (1 billion)
    if (numValue > 1000000000) {
      setFieldErrors((prev) => ({
        ...prev,
        [fieldName]: `${fieldLabel} cannot exceed 1,000,000,000`,
      }));
      return false;
    }

    setFieldErrors((prev) => ({ ...prev, [fieldName]: '' }));
    return true;
  };

  // Price validation function (includes required validation)
  const validatePrice = (value) => {
    if (value === '' || value === undefined || value === null) {
      setPriceError('Price is required');
      return false;
    }

    // Convert to string for validation
    const stringValue = String(value);

    // Check if it contains any non-numeric characters
    if (!/^\d+$/.test(stringValue)) {
      setPriceError('Price must contain only whole numbers (0-9)');
      return false;
    }

    // Convert to number for range checks
    const numValue = Number(stringValue);

    if (numValue <= 0) {
      setPriceError('Price must be greater than 0');
      return false;
    }

    if (numValue > 1000000000) {
      setPriceError('Price cannot exceed 1,000,000,000');
      return false;
    }

    setPriceError('');
    return true;
  };

  const payload = {
    site_id: siteId,
    site_name: siteName,
    site_status: siteStatus,
    name: formData.propertyName || null,
    category: category,
    property_type: formData.category,
    price: formData.price || null,
    square_foot: formData.squareFoot || null,
    floors: formData.floors || null,
    bathrooms: formData.bathroom || null,
    bedrooms: formData.bedroom || null,
    max_rooms: formData.maxRoom || null,
    property_facing: formData.facing || null,
    property_address: formData.address,
    additional_features: formData.features,
    created_by: user?.id,
    image_urls: imageUrls || null,
    video_url: videoUrl || null,
  };
  const router = useRouter();
  const dispatch = useDispatch();

  // Input handler with validation
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Special handling for price field
    if (name === 'price') {
      setFormData((prev) => ({ ...prev, [name]: value }));
      validatePrice(value);
      return;
    }

    // For numeric fields: squareFoot, floors, bathroom, bedroom, maxRoom
    const numericFields = ['squareFoot', 'floors', 'bathroom', 'bedroom', 'maxRoom'];

    if (numericFields.includes(name)) {
      // Allow empty string for optional fields
      if (value === '') {
        setFormData((prev) => ({ ...prev, [name]: '' }));
        setFieldErrors((prev) => ({ ...prev, [name]: '' }));
        return;
      }

      // Prevent any non-numeric input immediately
      const numericValue = value.replace(/[^0-9]/g, '');
      setFormData((prev) => ({ ...prev, [name]: numericValue }));

      // Validate the cleaned value
      const fieldLabels = {
        squareFoot: 'Square Feet',
        floors: 'Floors',
        bathroom: 'Bathroom',
        bedroom: 'Bedroom',
        maxRoom: 'Max Room',
      };

      validateNumericField(name, numericValue, fieldLabels[name]);
      return;
    }

    // For non-numeric fields
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle key down to prevent invalid characters
  const handleKeyDown = (e, fieldName) => {
    const numericFields = ['price', 'squareFoot', 'floors', 'bathroom', 'bedroom', 'maxRoom'];

    if (numericFields.includes(fieldName)) {
      // Allow: Backspace, Tab, Arrow keys, Delete, Enter, numbers
      const allowedKeys = [
        'Backspace',
        'Tab',
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Delete',
        'Enter',
        'Home',
        'End',
      ];

      // Allow control keys
      if (e.ctrlKey || e.metaKey) return;

      // Check if key is a number (0-9)
      if (!/^\d$/.test(e.key) && !allowedKeys.includes(e.key)) {
        e.preventDefault();
      }
    }
  };

  // Handle paste to filter out non-numeric characters
  const handlePaste = (e, fieldName) => {
    const numericFields = ['price', 'squareFoot', 'floors', 'bathroom', 'bedroom', 'maxRoom'];

    if (numericFields.includes(fieldName)) {
      const pasteData = e.clipboardData.getData('text');

      // Check if paste contains only numbers
      if (!/^\d+$/.test(pasteData)) {
        e.preventDefault();
        toast.error(`Only numbers are allowed in ${fieldName === 'price' ? 'Price' : fieldName}`);
      }
    }
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setFormData((prev) => ({ ...prev, category }));
    setIsOpen(false);
  };

  const handleFacingSelect = (face) => {
    setSelectedFacing(face);
    setFormData((prev) => ({ ...prev, facing: face }));
    setFacingOpen(false);
  };

  const handleAddHouseInformation = async () => {
    // Prevent multiple submissions
    if (isSubmitting) {
      return;
    }

    if (!imageUrls || imageUrls.length === 0) {
      toast.error('At least one image is required');
      return;
    }

    // Validate price first (required field)
    if (!validatePrice(formData.price)) {
      toast.error('Please fix price validation errors');
      return;
    }

    // Validate all other numeric fields
    const numericFields = ['squareFoot', 'floors', 'bathroom', 'bedroom', 'maxRoom'];
    const fieldLabels = {
      squareFoot: 'Square Feet',
      floors: 'Floors',
      bathroom: 'Bathroom',
      bedroom: 'Bedroom',
      maxRoom: 'Max Room',
    };

    let hasErrors = false;

    numericFields.forEach((field) => {
      if (!validateNumericField(field, formData[field], fieldLabels[field])) {
        hasErrors = true;
      }
    });

    if (hasErrors) {
      toast.error('Please fix validation errors in numeric fields');
      return;
    }

    setIsSubmitting(true);

    try {
      await dispatch(createProperty(payload)).unwrap();
      toast.success('Property added successfully!');
      router.push('/admin/admin-property-list');
    } catch (error) {
      toast.error(error?.message || 'Failed to add property');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddFeature = () => {
    if ((formData.features || []).length >= 6) return toast.error('Max 6 features allowed');
    if (!featureInput.trim()) return toast.error('Feature text is required');
    if (!selectedIcon) return toast.error('Icon is required');

    const newFeature = { text: featureInput.trim(), icon: selectedIcon };

    setFormData((prev) => ({
      ...prev,
      features: [...(prev.features || []), newFeature],
    }));

    setFeatureInput('');
    setSelectedIcon(null);
    setIconPopupOpen(false);
  };

  const removeFeature = (index) => {
    const updated = [...features];
    updated.splice(index, 1);
    setFeatures(updated);

    setFormData((prev) => ({
      ...prev,
      features: prev.features?.filter((_, i) => i !== index) || [],
    }));
  };

  // Icon popup positioning and outside click handler
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        !iconButtonRef.current.contains(e.target)
      ) {
        setIconPopupOpen(false);
      }
    };

    if (iconPopupOpen) {
      setOpenUpward(true);
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [iconPopupOpen]);

  // Optional: Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (facingDropdownRef.current && !facingDropdownRef.current.contains(event.target)) {
        setFacingOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // DropUp detection for category dropdown
  useEffect(() => {
    if (!isOpen) return;

    const rect = dropdownRef.current?.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    if (spaceBelow < 200 && spaceAbove > 200) {
      setDropUp(true);
    } else {
      setDropUp(false);
    }
  }, [isOpen]);

  // DropUp detection for facing dropdown
  useEffect(() => {
    if (!facingOpen) return;

    const rect = facingDropdownRef.current?.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    if (spaceBelow < 200 && spaceAbove > 200) {
      setFacingDropUp(true);
    } else {
      setFacingDropUp(false);
    }
  }, [facingOpen]);

  return (
    <div className="w-full mt-[34px]">
      <h2 className="text-[16px] font-medium leading-none tracking-[-0.16px] text-[#000929] mb-4">
        Add House Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[36px]">
        {/* Property Name */}
        <div>
          <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
            Property Name
          </label>
          <input
            type="text"
            name="propertyName"
            value={formData.propertyName}
            onChange={handleInputChange}
            placeholder="Name"
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm"
          />
        </div>

        {/* Property Categories */}
        <div>
          <label className="text-[14px] text-[#818181] font-medium leading-none tracking-[-0.14px] block mb-1">
            Property Categories
          </label>
          <div className="relative w-full" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white"
            >
              {selectedCategory}
              <span
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
                  isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
                }`}
              >
                <ChevronDown size={20} className="cursor-pointer" />
              </span>
            </button>

            {isOpen && (
              <ul
                className={`absolute z-10 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto ${
                  dropUp ? 'bottom-full mb-1' : 'mt-1'
                }`}
              >
                {Categories.map((category, index) => (
                  <li
                    key={index}
                    onClick={() => handleCategorySelect(category)}
                    className={`px-4 py-2 text-sm hover:bg-gray-100 border-b cursor-pointer ${
                      selectedCategory === category ? 'bg-gray-100' : ''
                    }`}
                  >
                    {category}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-7 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {/* Price */}
        <div>
          <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
            Price *
          </label>
          <div className="relative">
            <Image src={RupeeIcon} alt="rupeeIcon" className="absolute top-2.5 left-3" />
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              onKeyDown={(e) => handleKeyDown(e, 'price')}
              onPaste={(e) => handlePaste(e, 'price')}
              placeholder="0000"
              className={`w-full border rounded-md px-10 py-2 text-sm ${
                priceError ? 'border-red-500' : 'border-gray-300'
              }`}
              required
            />
          </div>
          {priceError && <p className="text-red-500 text-xs mt-1">{priceError}</p>}
        </div>

        {/* Square Foot */}
        <div>
          <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
            Square Feet
          </label>
          <div className="relative">
            <Image src={FitIcon} alt="squareFitIcon" className="absolute top-2.5 left-3" />
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="squareFoot"
              value={formData.squareFoot}
              onChange={handleInputChange}
              onKeyDown={(e) => handleKeyDown(e, 'squareFoot')}
              onPaste={(e) => handlePaste(e, 'squareFoot')}
              placeholder="0000"
              className={`w-full border rounded-md px-10 py-2 text-sm ${
                fieldErrors.squareFoot ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
          {fieldErrors.squareFoot && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.squareFoot}</p>
          )}
        </div>

        {/* Floors */}
        <div>
          <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
            Floors
          </label>
          <div className="relative">
            <Image src={FloorIcon} alt="floorIcon" className="absolute top-2.5 left-3" />
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="floors"
              value={formData.floors}
              onChange={handleInputChange}
              onKeyDown={(e) => handleKeyDown(e, 'floors')}
              onPaste={(e) => handlePaste(e, 'floors')}
              placeholder="0000"
              className={`w-full border rounded-md px-10 py-2 text-sm ${
                fieldErrors.floors ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
          {fieldErrors.floors && <p className="text-red-500 text-xs mt-1">{fieldErrors.floors}</p>}
        </div>

        {/* Bathroom */}
        <div>
          <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
            Bathroom
          </label>
          <div className="relative">
            <Image src={BathIcon} alt="bathIcon" className="absolute top-2.5 left-3" />
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="bathroom"
              value={formData.bathroom}
              onChange={handleInputChange}
              onKeyDown={(e) => handleKeyDown(e, 'bathroom')}
              onPaste={(e) => handlePaste(e, 'bathroom')}
              placeholder="0000"
              className={`w-full border rounded-md px-10 py-2 text-sm ${
                fieldErrors.bathroom ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
          {fieldErrors.bathroom && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.bathroom}</p>
          )}
        </div>

        {/* Bedroom */}
        <div>
          <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
            Bedroom
          </label>
          <div className="relative">
            <Image src={BedIcon} alt="bedIcon" className="absolute top-2.5 left-3" />
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="bedroom"
              value={formData.bedroom}
              onChange={handleInputChange}
              onKeyDown={(e) => handleKeyDown(e, 'bedroom')}
              onPaste={(e) => handlePaste(e, 'bedroom')}
              placeholder="0000"
              className={`w-full border rounded-md px-10 py-2 text-sm ${
                fieldErrors.bedroom ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
          {fieldErrors.bedroom && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.bedroom}</p>
          )}
        </div>

        {/* Max Room */}
        <div>
          <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
            Max Room
          </label>
          <div className="relative">
            <Image src={BedIcon} alt="bedIcon" className="absolute top-2.5 left-3" />
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="maxRoom"
              value={formData.maxRoom}
              onChange={handleInputChange}
              onKeyDown={(e) => handleKeyDown(e, 'maxRoom')}
              onPaste={(e) => handlePaste(e, 'maxRoom')}
              placeholder="0000"
              className={`w-full border rounded-md px-10 py-2 text-sm ${
                fieldErrors.maxRoom ? 'border-red-500' : 'border-gray-300'
              }`}
            />
          </div>
          {fieldErrors.maxRoom && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.maxRoom}</p>
          )}
        </div>
      </div>

      {/* Property Facing */}
      <div className="mt-6" ref={facingDropdownRef}>
        <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
          Property Facing
        </label>
        <div className="relative w-full md:w-[50%]">
          <button
            type="button"
            onClick={() => setFacingOpen(!facingOpen)}
            className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white"
          >
            {selectedFacing}
            <span
              className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
                facingOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
              }`}
            >
              <ChevronDown size={20} className="cursor-pointer" />
            </span>
          </button>

          {facingOpen && (
            <ul
              className={`absolute z-10 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto ${
                facingDropUp ? 'bottom-full mb-1' : 'mt-1'
              }`}
            >
              {Facings.map((face, index) => (
                <li
                  key={index}
                  onClick={() => handleFacingSelect(face)}
                  className={`px-4 py-2 text-sm hover:bg-gray-100 border-b cursor-pointer ${
                    selectedFacing === face ? 'bg-gray-100' : ''
                  }`}
                >
                  {face}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Property Address */}
      <div className="mt-7">
        <label className="text-[#818181] text-[14px] font-medium leading-none tracking-[-0.14px] block mb-1">
          Property Address
        </label>
        <div className="relative">
          <Image src={Address} alt="addressIcon" className="absolute top-2.5 left-3" />
          <textarea
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            placeholder="Enter Address of Your Property"
            className="w-full min-h-[80px] border border-gray-300 rounded-md px-10 py-2 text-sm placeholder:align-top resize-none"
          />
        </div>
      </div>

      {/* Additional Features Section */}
      <div className="w-[70%] mt-3.5 relative">
        <label className="text-sm text-[#818181] font-medium mb-1 block">
          Additional Features (Optional)
        </label>
        <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddFeature()}
            placeholder={placeholder}
            className="flex-1 border pl-[44px] border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none"
          />
          <button
            ref={iconButtonRef}
            type="button"
            onClick={() => setIconPopupOpen(true)}
            className="top-2.5 text-[#7065F0] text-sm font-medium underline absolute right-4 cursor-pointer"
          >
            Add Icon
          </button>
          <div className="absolute left-4 bottom-2.5">
            {selectedIcon ? (
              <selectedIcon.icon className="text-[#7065F0] text-lg" />
            ) : (
              <Image src={AddcityFeaturesIcon} alt="addCityFeaturesIcon" width={20} height={20} />
            )}
          </div>
        </div>

        {iconPopupOpen && (
          <div
            ref={popupRef}
            className={`absolute z-50 w-[350px] max-h-[350px] overflow-y-auto bg-white border border-gray-300 shadow-md p-4 rounded-lg ${
              openUpward ? 'bottom-full mb-2' : 'mt-2'
            }`}
          >
            <input
              type="text"
              placeholder="Search icons..."
              value={iconSearch}
              onChange={(e) => setIconSearch(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm w-full mb-3"
            />
            <div className="grid grid-cols-5 gap-3">
              {iconKeys.slice(0, 40).map((name) => {
                const Icon = FaIcons[name];
                return (
                  <div
                    key={name}
                    className="cursor-pointer p-2 rounded hover:bg-[#F1F0FE] flex justify-center"
                    onClick={() => {
                      setSelectedIcon({ name, icon: Icon });
                      setIconPopupOpen(false);
                    }}
                  >
                    <Icon className="text-[#7065F0] text-lg" />
                  </div>
                );
              })}
              {iconKeys.length === 0 && (
                <p className="text-center col-span-5 text-xs text-gray-400">No icons found.</p>
              )}
            </div>
          </div>
        )}

        {/* Features List - Updated to use formData.features */}
        <ul className="mt-5 space-y-[4px] text-sm text-[#000929]">
          {formData.features?.map((feature, index) => {
            const Icon = feature.icon?.icon || MoneyIcon;
            return (
              <li key={index} className="flex items-center justify-between gap-2 group">
                <div className="flex items-center gap-2">
                  <Icon className="text-[#7065F0] text-lg" />
                  {feature.text}
                </div>
                <button
                  onClick={() => removeFeature(index)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X size={16} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-[32px] mt-6 mb-[34px] w-[456px]">
        <button
          className="rounded-[5.6px] w-[50%] text-white text-sm px-6 py-1.5 bg-[#7065F0] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleAddHouseInformation}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Adding Property...' : 'Add Property'}
        </button>
        <button className="rounded-[5.6px] w-[50%] text-[#DC362E] text-sm px-6 py-1.5 bg-red-100 border border-[#DC362E] cursor-pointer">
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AddHouseInformation;
