// 'use client';
// import {
//   deleteLocality,
//   toggleLocalitySwitch,
// } from '@/redux/store/features/locality/localitySlice';
// import React, { useEffect, useRef, useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import Image from 'next/image';
// import Spinner from '../common/Spinner';
// import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
// import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
// import editIcon from '@/public/citylogos/edit_icon.svg';
// import CityToggleSwitch from '../city-components/CityToggleSwitch';
// import { useRouter } from 'next/navigation';
// import { toast } from 'sonner';
// import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';

// const LocalityTable = ({ headers, localities = [] }) => {
//   const loading = false;
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const toastShownRef = useRef(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedId, setSelectedId] = useState(null);
//   const handleToggle = (locality_id, currentStatus) => {
//     if (toastShownRef.current) return;
//     toastShownRef.current = true;

//     dispatch(
//       toggleLocalitySwitch({
//         locality_id,
//         is_active: currentStatus ? 0 : 1,
//       })
//     )
//       .unwrap()
//       .then((res) => {
//         if (res.is_active === 1) {
//           toast.success('Locality Activated');
//         } else {
//           toast.success('Locality Deactivated');
//         }
//       })
//       .catch(() => {
//         toast.error('Failed to update locality status');
//       })
//       .finally(() => {
//         setTimeout(() => {
//           toastShownRef.current = false;
//         }, 500);
//       });
//   };

//   const handleDeleteClick = (id) => {
//     setSelectedId(id);
//     setIsModalOpen(true);
//   };

//   console.log('localities in table', localities);

//   return (
//     <div className="mt-[30px]">
//       {loading ? (
//         <div className="p-6 text-gray-500">
//           <div className="w-full h-full flex items-center justify-center">
//             <Spinner />
//           </div>
//         </div>
//       ) : (
//         <>
//           <div className="w-full overflow-x-auto">
//             <table className="min-w-[600px] w-full">
//               <thead>
//                 <tr>
//                   {headers.map((item, index) => (
//                     <th
//                       key={index}
//                       className="px-2 sm:px-4 py-3 text-left text-[14px] font-medium leading-none tracking-[-0.14px] text-[#000929] whitespace-nowrap border-b-2"
//                     >
//                       {item}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {localities?.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={headers.length}
//                       className="text-center text-gray-500 py-6 text-[18px]"
//                     >
//                       No Locality Found.
//                     </td>
//                   </tr>
//                 ) : (
//                   localities?.map((locality, ind) => {
//                     const {
//                       locality_id,
//                       name,
//                       image_urls,
//                       category,
//                       created_at,
//                       is_active,
//                       zipcode,
//                     } = locality;

//                     const firstImage = image_urls && image_urls?.length > 0 ? image_urls[0] : null;

//                     return (
//                       <tr key={ind} className="">
//                         <td className="px-1 whitespace-nowrap text-[14px] text-[#656565]">
//                           {image_urls ? (
//                             <Image src={firstImage} alt="localityImage" width={70} height={2} />
//                           ) : (
//                             'image'
//                           )}
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
//                           {name}
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
//                           {category}
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           {zipcode}
//                         </td>
//                         <td className="w-[113px] px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           {new Date(created_at).toLocaleString('en-GB', {
//                             day: '2-digit',
//                             month: 'short',
//                             year: 'numeric',
//                           })}
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           India
//                         </td>
//                         <td className="w-[112px] pl-[10px]">
//                           <CityToggleSwitch
//                             isActive={is_active === 1}
//                             onToggle={() => handleToggle(locality_id, is_active)}
//                           />
//                         </td>
//                         <td className=" py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
//                           <div className="flex flex-col sm:flex-row gap-4 items-center">
//                             <Image
//                               src={deleteIcon}
//                               alt="deleteIcon"
//                               width={26}
//                               height={26}
//                               className="cursor-pointer"
//                               onClick={() => handleDeleteClick(locality_id)}
//                             />
//                             <Image
//                               src={detailEyeIcon}
//                               alt="detailEyeIcon"
//                               width={26}
//                               height={26}
//                               className="cursor-pointer"
//                               onClick={() => router.push(`/admin/locality-details/${locality_id}`)}
//                             />

//                             <Image
//                               src={editIcon}
//                               alt="editIcon"
//                               width={18}
//                               height={18}
//                               className="cursor-pointer"
//                               onClick={() => router.push(`/admin/add-locality?locality_id=${locality_id}`)}
//                             />
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </>
//       )}

//       <DeleteConfirmationModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onConfirm={() => {
//           dispatch(deleteLocality(selectedId));
//           setIsModalOpen(false);
//         }}
//         entityType="Locality"
//         entity="locality"
//       />
//       {/* <CustomerShareModal
//         isOpen={isShareModalOpen}
//         onClose={() => {
//           setIsShareModalOpen(false);
//           setSelectedCustomer(null);
//         }}
//         selectedCustomer={selectedCustomer}
//       /> */}
//     </div>
//   );
// };

// export default LocalityTable;

'use client';
import {
  deleteLocality,
  toggleLocalitySwitch,
} from '@/redux/store/features/locality/localitySlice';
import React, { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Image from 'next/image';
import Spinner from '../common/Spinner';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import editIcon from '@/public/citylogos/edit_icon.svg';
import CityToggleSwitch from '../city-components/CityToggleSwitch';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';

const LocalityTable = ({ headers, localities = [] }) => {
  const loading = false;
  const dispatch = useDispatch();
  const router = useRouter();
  const toastShownRef = useRef(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const handleToggle = (locality_id, currentStatus) => {
    if (toastShownRef.current) return;
    toastShownRef.current = true;

    dispatch(
      toggleLocalitySwitch({
        locality_id,
        is_active: currentStatus ? 0 : 1,
      })
    )
      .unwrap()
      .then((res) => {
        if (res.is_active === 1) {
          toast.success('Locality Activated');
        } else {
          toast.success('Locality Deactivated');
        }
      })
      .catch(() => {
        toast.error('Failed to update locality status');
      })
      .finally(() => {
        setTimeout(() => {
          toastShownRef.current = false;
        }, 500);
      });
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  console.log('localities in table', localities);

  return (
    <div className="mt-[30px]">
      {loading ? (
        <div className="p-6 text-gray-500">
          <div className="w-full h-full flex items-center justify-center">
            <Spinner />
          </div>
        </div>
      ) : (
        <>
          <div className="w-full overflow-x-auto">
            <table className="min-w-[600px] w-full">
              <thead>
                <tr>
                  {headers.map((item, index) => (
                    <th
                      key={index}
                      className="px-2 sm:px-4 py-3 text-left text-[14px] font-medium leading-none tracking-[-0.14px] text-[#000929] whitespace-nowrap border-b-2"
                    >
                      {item}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {localities?.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length}
                      className="text-center text-gray-500 py-6 text-[18px]"
                    >
                      No Locality Found.
                    </td>
                  </tr>
                ) : (
                  localities?.map((locality, ind) => {
                    const {
                      locality_id,
                      name,
                      image_urls,
                      category,
                      created_at,
                      is_active,
                      zipcode,
                    } = locality;

                    // FIX: Check if firstImage exists and is not empty string
                    const firstImage =
                      image_urls && image_urls?.length > 0 && image_urls[0] ? image_urls[0] : null;

                    return (
                      <tr key={ind} className="">
                        <td className="px-1 whitespace-nowrap text-[14px] text-[#656565]">
                          {firstImage ? (
                            <Image
                              src={firstImage}
                              alt="localityImage"
                              width={70}
                              height={50}
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-[70px] h-[50px] bg-gray-200 flex items-center justify-center text-xs text-gray-500">
                              No Image
                            </div>
                          )}
                        </td>
                        {/* <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {name}
                        </td> */}
                        <td
                          className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 cursor-pointer"
                          title={name} // <-- tooltip
                        >
                          {name.length > 10
                            ? name.slice(0, 10) + '...'
                            : name}
                        </td>

                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {category}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {zipcode}
                        </td>
                        <td className="w-[113px] px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {new Date(created_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          India
                        </td>
                        <td className="w-[112px] pl-[10px]">
                          <CityToggleSwitch
                            isActive={is_active === 1}
                            onToggle={() => handleToggle(locality_id, is_active)}
                          />
                        </td>
                        <td className=" py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
                          <div className="flex flex-col sm:flex-row gap-4 items-center">
                            <Image
                              src={deleteIcon}
                              alt="deleteIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => handleDeleteClick(locality_id)}
                            />
                            <Image
                              src={detailEyeIcon}
                              alt="detailEyeIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => router.push(`/admin/locality-details/${locality_id}`)}
                            />

                            <Image
                              src={editIcon}
                              alt="editIcon"
                              width={18}
                              height={18}
                              className="cursor-pointer"
                              onClick={() =>
                                router.push(`/admin/add-locality?locality_id=${locality_id}`)
                              }
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteLocality(selectedId));
          setIsModalOpen(false);
        }}
        entityType="Locality"
        entity="locality"
      />
    </div>
  );
};

export default LocalityTable;
