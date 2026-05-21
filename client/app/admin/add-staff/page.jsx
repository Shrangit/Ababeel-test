// 'use client';
// import React, { useEffect, useState } from 'react';
// import Image from 'next/image';
// import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
// import { useDispatch, useSelector } from 'react-redux';
// import { toast } from 'sonner';
// import Permission from '@/components/staff-component/Permission';
// import StaffContect from '@/components/staff-component/Staff-Content';
// import { useRouter, useSearchParams } from 'next/navigation';
// import defaultProfile from '@/public/default-profile.png';
// import {
//   addStaff,
//   clearSingleStaff,
//   getSingleStaffDetail,
//   updateStaff,
// } from '@/redux/store/features/staff/staffSlice';

// const Page = () => {
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const [staffId, setStaffId] = useState(null);
//   const [imageFile, setImageFile] = useState(null);

//   const [staffData, setStaffData] = useState({
//     name: '',
//     email: '',
//     role_id: 2,
//     contact_email: '',
//     phone_no: '',
//     linked_in: '',
//     whatsapp_no: '',
//   });

//   const [permissionsArray, setPermissionsArray] = useState([
//     'User List',
//     'Engineer List',
//     'Property View',
//     'Testimonial List',
//     'Staff List',
//   ]);

//   const { singleStaff } = useSelector((state) => state.staff);

//   // Get and store staff_id once
//   useEffect(() => {
//     const id = searchParams.get('staff_id');
//     if (id) {
//       console.log("ID",id)
//       setStaffId(id);
//     } else {
//       console.log("i am inside else")
//       dispatch(clearSingleStaff()); // clears singleStaff for "Add Staff"
//     }
//   }, [searchParams]);

//   console.log(singleStaff);

//   // Fetch staff detail if editing
//   useEffect(() => {
//     if (staffId) {
//       dispatch(getSingleStaffDetail(staffId));
//     }
//   }, [dispatch, staffId]);

//   // Populate form if editing
//   useEffect(() => {
//     if (singleStaff) {
//       setStaffData({
//         name: singleStaff.name || '',
//         email: singleStaff.email || '',
//         role_id: singleStaff.role_id || 2,
//         contact_email: singleStaff?.contact_info?.contact_email || '',
//         phone_no: singleStaff?.contact_info?.phone_no || '',
//         linked_in: singleStaff?.contact_info?.linked_in || '',
//         whatsapp_no: singleStaff?.contact_info?.whatsapp_no || '',
//       });

//       setPermissionsArray(singleStaff?.permissions || permissionsArray);
//     }
//   }, [singleStaff]);

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     setImageFile(file);
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setStaffData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleContactChange = (contactInfo) => {
//     setStaffData((prev) => ({
//       ...prev,
//       ...contactInfo,
//     }));
//   };

//   const handleSubmit = async () => {
//     const formData = new FormData();

//     formData.append('name', staffData.name);
//     formData.append('email', staffData.email);
//     formData.append('role_id', staffData.role_id);
//     formData.append('permissions', JSON.stringify(permissionsArray));
//     formData.append('contact_email', staffData.contact_email || '');
//     formData.append('phone_no', staffData.phone_no || '');
//     formData.append('linked_in', staffData.linked_in || '');
//     formData.append('whatsapp_no', staffData.whatsapp_no || '');
//     if (imageFile) formData.append('image', imageFile || defaultProfile);
//     if (staffId) formData.append('staff_id', staffId);

//     // Show loading toast
//     const loadingToastId = toast.loading(staffId ? 'Updating staff...' : 'Adding staff...');

//     try {
//       if (staffId) {
//         await dispatch(updateStaff(formData)).unwrap();
//         toast.success('Staff updated successfully');
//       } else {
//         await dispatch(addStaff(formData)).unwrap();
//         toast.success('Staff created successfully');
//       }
//       toast.dismiss(loadingToastId);
//       router.push('/admin/staff-list');
//     } catch (error) {
//       toast.dismiss(loadingToastId);
//       toast.error(error.message || 'Submission failed');
//       console.error('Submit error:', error);
//     }
//   };

//   const isValidEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const isValidName = (name) => {
//     return name.trim().length >= 2 && name.trim().length <= 50;
//   };

//   const isFormValid = () => {
//     if (staffId) return true; // No validation on edit

//     return (
//       staffData.name.trim() !== '' &&
//       staffData.email.trim() !== '' &&
//       staffData.permissions !== '' &&
//       isValidEmail(staffData.email) &&
//       permissionsArray.length > 0
//     );
//   };

//   return (
//     <section>
//       <div className="py-8 px-6 lg:pl-8 lg:pr-2 w-full overflow-x-hidden"
//       style={{paddingRight:'22px'}}
//       >
//         <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px]">
//           <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
//             {staffId ? 'Edit Staff' : 'Add Staff'}
//           </h1>

//           <div className="pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]"
          
//           >
//             <div className="flex justify-between items-center mb-3">
//               <span className="text-[#000929] font-medium text-[16px]">Add staff photo</span>
//             </div>

//             <div className="grid grid-cols-1 gap-6 mt-3">
//               <div className="space-y-6">
//                 <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer w-full">
//                   <input
//                     type="file"
//                     accept="image/png, image/jpeg"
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
//           </div>

//           {/* Staff Information */}
//           <div className="w-full mx-auto px-8 py-[38px]">
//             <div className="w-full mb-5">
//               <h2 className="text-[16px] font-[500] mb-2 text-[#000929]">Add Staff Information</h2>

//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     name="name"
//                     value={staffData?.name}
//                     onChange={handleInputChange}
//                     placeholder="Enter Staff Name"
//                     className="w-full p-3 border border-[#D0D5DD] rounded-md"
//                   />
//                   {staffData.name && !isValidName(staffData.name) && (
//                     <small className="absolute text-xs left-0 top-13 text-red-500">
//                       Name must be between 2 and 50 characters
//                     </small>
//                   )}
//                 </div>
//                 <div className="relative">
//                   <input
//                     type="email"
//                     name="email"
//                     value={staffData?.email}
//                     onChange={handleInputChange}
//                     placeholder="Enter Staff Email"
//                     className="w-full p-3 border border-[#D0D5DD] rounded-md "
//                   />
//                   {staffData.email && !isValidEmail(staffData.email) && (
//                     <small className="absolute left-0 top-13  text-red-500">
//                       Please enter a valid email address
//                     </small>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <Permission
//               singleStaff={singleStaff}
//               permissionsArray={permissionsArray}
//               setPermissionsArray={setPermissionsArray}
//             />

//             <StaffContect singleStaff={singleStaff} onDataChange={handleContactChange} />

//             {/* Buttons */}
//             <div className="flex flex-col sm:flex-row items-center justify-end w-full gap-4 sm:gap-6 mt-8">
//               <button
//                 className={`rounded-[5.6px]
//                 text-sm px-6 py-2 transition-all
//                 w-full sm:w-[213px]
//                 whitespace-nowrap ${
//                 isFormValid()
//                   ? 'text-white bg-[#7065F0] hover:bg-[#6055E0] cursor-pointer'
//                   : 'text-gray-400 bg-[#7065F0] cursor-not-allowed opacity-70'
//                 }`}
//                 onClick={isFormValid() ? handleSubmit : undefined}
//                 disabled={!isFormValid()}
//               >
//                 {staffId ? 'Update Staff' : 'Add Staff'}
//               </button>

//               <button
//                 className=" rounded-[5.6px]
//                 text-sm px-6 py-2 border transition-all
//                 w-full sm:w-[213px] cursor-pointer
//                 whitespace-nowrap text-[#DC362E] bg-red-100 border-[#DC362E] hover:bg-red-50"
//                 onClick={() => router.push('/admin/staff-list')}
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Page;

'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import Permission from '@/components/staff-component/Permission';
import StaffContect from '@/components/staff-component/Staff-Content';
import { useRouter, useSearchParams } from 'next/navigation';
import defaultProfile from '@/public/default-profile.png';
import {
  addStaff,
  clearSingleStaff,
  getSingleStaffDetail,
  updateStaff,
} from '@/redux/store/features/staff/staffSlice';

const Page = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [staffId, setStaffId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null); // Track existing image URL

  const [staffData, setStaffData] = useState({
    name: '',
    email: '',
    role_id: 2,
    contact_email: '',
    phone_no: '',
    linked_in: '',
    whatsapp_no: '',
  });

  const [permissionsArray, setPermissionsArray] = useState([
    'User List',
    'Engineer List',
    'Property View',
    'Testimonial List',
    'Staff List',
  ]);

  const { singleStaff } = useSelector((state) => state.staff);

  // Get and store staff_id once
  useEffect(() => {
    const id = searchParams.get('staff_id');
    if (id) {
      setStaffId(id);
    } else {
      dispatch(clearSingleStaff()); // clears singleStaff for "Add Staff"
      // Reset image states when adding new staff
      setImageFile(null);
      setExistingImageUrl(null);
    }
  }, [searchParams]);


  // Fetch staff detail if editing
  useEffect(() => {
    if (staffId) {
      dispatch(getSingleStaffDetail(staffId));
    }
  }, [dispatch, staffId]);

  // Populate form if editing
  useEffect(() => {
    if (singleStaff) {
      setStaffData({
        name: singleStaff.name || '',
        email: singleStaff.email || '',
        role_id: singleStaff.role_id || 2,
        contact_email: singleStaff?.contact_info?.contact_email || '',
        phone_no: singleStaff?.contact_info?.phone_no || '',
        linked_in: singleStaff?.contact_info?.linked_in || '',
        whatsapp_no: singleStaff?.contact_info?.whatsapp_no || '',
      });

      setPermissionsArray(singleStaff?.permissions || permissionsArray);
      
      // Set existing image URL for editing
      if (singleStaff.image_url) {
        setExistingImageUrl(singleStaff.image_url);
      }
    }
  }, [singleStaff]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Clear existing image URL when new file is selected
      setExistingImageUrl(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setStaffData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactChange = (contactInfo) => {
    setStaffData((prev) => ({
      ...prev,
      ...contactInfo,
    }));
  };

  const handleSubmit = async () => {
    const formData = new FormData();

    formData.append('name', staffData.name);
    formData.append('email', staffData.email);
    formData.append('role_id', staffData.role_id);
    formData.append('permissions', JSON.stringify(permissionsArray));
    formData.append('contact_email', staffData.contact_email || '');
    formData.append('phone_no', staffData.phone_no || '');
    formData.append('linked_in', staffData.linked_in || '');
    formData.append('whatsapp_no', staffData.whatsapp_no || '');
    
    // Only append image if a new file is selected
    if (imageFile) {
      formData.append('image', imageFile);
    }
    
    if (staffId) formData.append('staff_id', staffId);

    // Show loading toast
    const loadingToastId = toast.loading(staffId ? 'Updating staff...' : 'Adding staff...');

    try {
      if (staffId) {
        await dispatch(updateStaff(formData)).unwrap();
        toast.success('Staff updated successfully');
      } else {
        await dispatch(addStaff(formData)).unwrap();
        toast.success('Staff created successfully');
      }
      toast.dismiss(loadingToastId);
      router.push('/admin/staff-list');
    } catch (error) {
      toast.dismiss(loadingToastId);
      toast.error(error.message || 'Submission failed');
      console.error('Submit error:', error);
    }
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidName = (name) => {
    return name.trim().length >= 2 && name.trim().length <= 50;
  };

  const isFormValid = () => {
    if (staffId) return true; // No validation on edit

    return (
      staffData.name.trim() !== '' &&
      staffData.email.trim() !== '' &&
      staffData.permissions !== '' &&
      isValidEmail(staffData.email) &&
      permissionsArray.length > 0
    );
  };

  // Function to remove selected image
  const removeSelectedImage = () => {
    setImageFile(null);
    // Don't reset existingImageUrl here as we want to keep the current profile image
  };

  return (
    <section>
      <div className="py-8 px-6 lg:pl-8 lg:pr-0 w-full overflow-x-hidden"
      style={{paddingRight:'22px'}}
      >
        <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px]">
          <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
            {staffId ? 'Edit Staff' : 'Add Staff'}
          </h1>

          <div className="pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]"
          
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-[#000929] font-medium text-[16px]">
                {staffId ? 'Edit staff photo' : 'Add staff photo'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 mt-3">
              <div className="space-y-6">
                {/* Image Upload Area */}
                <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer w-full relative">
                  {/* Show existing image or new image preview */}
                  {(existingImageUrl || imageFile) ? (
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="relative w-full h-full flex items-center justify-center">
                        <img
                          src={imageFile ? URL.createObjectURL(imageFile) : existingImageUrl}
                          alt="Staff preview"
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
                        accept="image/png, image/jpeg"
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
                        accept="image/png, image/jpeg"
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
                    {/* Current profile image will be kept */}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Staff Information */}
          <div className="w-full mx-auto px-8 py-[38px]">
            <div className="w-full mb-5">
              <h2 className="text-[16px] font-[500] mb-2 text-[#000929]">Add Staff Information</h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={staffData?.name}
                    onChange={handleInputChange}
                    placeholder="Enter Staff Name"
                    className="w-full p-3 border border-[#D0D5DD] rounded-md"
                  />
                  {staffData.name && !isValidName(staffData.name) && (
                    <small className="absolute text-xs left-0 top-13 text-red-500">
                      Name must be between 2 and 50 characters
                    </small>
                  )}
                </div>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={staffData?.email}
                    onChange={handleInputChange}
                    placeholder="Enter Staff Email"
                    className="w-full p-3 border border-[#D0D5DD] rounded-md "
                  />
                  {staffData.email && !isValidEmail(staffData.email) && (
                    <small className="absolute left-0 top-13  text-red-500">
                      Please enter a valid email address
                    </small>
                  )}
                </div>
              </div>
            </div>

            <Permission
              singleStaff={singleStaff}
              permissionsArray={permissionsArray}
              setPermissionsArray={setPermissionsArray}
            />

            <StaffContect singleStaff={singleStaff} onDataChange={handleContactChange} />

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-end w-full gap-4 sm:gap-6 mt-8">
              <button
                className={`rounded-[5.6px]
                text-sm px-6 py-2 transition-all
                w-full sm:w-[213px]
                whitespace-nowrap ${
                isFormValid()
                  ? 'text-white bg-[#7065F0] hover:bg-[#6055E0] cursor-pointer'
                  : 'text-gray-400 bg-[#7065F0] cursor-not-allowed opacity-70'
                }`}
                onClick={isFormValid() ? handleSubmit : undefined}
                disabled={!isFormValid()}
              >
                {staffId ? 'Update Staff' : 'Add Staff'}
              </button>

              <button
                className=" rounded-[5.6px]
                text-sm px-6 py-2 border transition-all
                w-full sm:w-[213px] cursor-pointer
                whitespace-nowrap text-[#DC362E] bg-red-100 border-[#DC362E] hover:bg-red-50"
                onClick={() => router.push('/admin/staff-list')}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Page;