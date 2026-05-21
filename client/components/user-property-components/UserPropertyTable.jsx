// 'use client';
// import React, { useState } from 'react';
// import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
// import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
// import tickIcon from '@/public/propertyIcons/tick_icon.svg';
// import Image from 'next/image';
// import Spinner from '../common/Spinner';
// import { RxCross1 } from 'react-icons/rx';
// import {
//   deleteUserProperty,
//   toggleIsApproved,
//   updateApprovalStatus,
//   updateSaleStatus,
// } from '@/redux/store/features/user-property/userPropertySlice';
// import { useDispatch } from 'react-redux';
// import { toast } from 'sonner';
// import { useRouter } from 'next/navigation';
// import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
// import CityToggleSwitch from '../city-components/CityToggleSwitch';

// const UserPropertyTable = ({ headers, lists, loading }) => {
//   console.log('LIST in table -> ', lists);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedId, setSelectedId] = useState(null);

//   const dispatch = useDispatch();
//   const router = useRouter();

//   const handleIsApproved = (id, currentStatus) => {
//     // console.log("in side handle is approved -> ", id, currentStatus)

//     const newStatus = currentStatus === 1 ? 0 : 1;

//     dispatch(updateApprovalStatus({ property_id: id, is_approved: newStatus }))
//       .unwrap()
//       .then(() => {
//         if (newStatus === 1) {
//           toast.success('Property is approved');
//         } else {
//           toast.success('Property approval removed');
//         }
//       })
//       .catch((err) => {
//         toast.error(err?.message || 'Failed to update approval status');
//       });
//   };

//   const handleDeleteClick = (id) => {
//     setSelectedId(id);
//     setIsModalOpen(true);
//   };

//   const handlePropertySell = (id, currentStatus) => {
//   const newStatus = currentStatus === 1 ? 0 : 1;

//   dispatch(updateSaleStatus({ property_id: id, sale_status: newStatus }))
//     .unwrap()
//     .then(() => {
//       toast.success(newStatus === 0 ? 'Property marked as SOLD' : 'Property marked as AVAILABLE');
//     })
//     .catch((err) => {
//       toast.error(err?.message || 'Failed to update sale status');
//     });
// };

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
//                 {lists?.length === 0 ? (
//                   <tr>
//                     <td
//                       colSpan={headers.length}
//                       className="text-center text-gray-500 py-6 text-[18px]"
//                     >
//                       No User Property Found.
//                     </td>
//                   </tr>
//                 ) : (
//                   lists?.map((list, ind) => {
//                     const {
//                       property_id,
//                       property_name,
//                       property_type,
//                       property_category,
//                       created_at,
//                       site_name,
//                       square_foot,
//                       price,
//                       image_url,
//                       sale_status,
//                       is_approved,
//                     } = list;

//                     return (
//                       <tr key={ind} className="">
//                         <td className="whitespace-nowrap pr-2 md:pr-0 text-[14px] text-[#656565]">
//                           {image_url ? (
//                             <Image
//                               src={image_url}
//                               alt="preview"
//                               width={70}
//                               height={70}
//                             />
//                           ) : (
//                             'image'
//                           )}
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           {property_name}
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           {property_type}
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           {property_category}
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           {site_name}
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           {/* <label className="flex cursor-pointer select-none items-center">
//                             <div className="relative w-12 h-7 rounded-full bg-[#E5E7EB] transition">
//                               <input
//                                 type="checkbox"
//                                 checked={checkedStates[customer_id] || false}
//                                 onChange={() => handleToggleChange(customer_id)}
//                                 className="sr-only"
//                               />
//                               <div
//                                 className={`absolute top-1 left-1 h-5 w-5 rounded-full transition-transform duration-300 ${
//                                   checkedStates[customer_id] || is_active
//                                     ? 'translate-x-5 bg-[#7065F0]'
//                                     : 'translate-x-0 bg-white'
//                                 }`}
//                               />
//                             </div>
//                           </label> */}
//                           {square_foot}ft
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           {price}
//                         </td>
//                         <td>
//                           <CityToggleSwitch
//                             isActive={sale_status === 1}
//                             onToggle={() => handlePropertySell(property_id, sale_status)}
//                           />
//                         </td>
//                         <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
//                           {new Date(created_at).toLocaleString('en-GB', {
//                             day: '2-digit',
//                             month: 'short',
//                             year: 'numeric',
//                           })}
//                         </td>
//                         <td className="w-[130px] px-2 py-3 align-middle whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
//                           <div className="flex flex-col md:flex-wrap lg:flex-row items-center gap-2">
//                             <Image
//                               src={deleteIcon}
//                               alt="deleteIcon"
//                               width={26}
//                               height={26}
//                               className="cursor-pointer"
//                               onClick={() => handleDeleteClick(property_id)}
//                             />
//                             <Image
//                               src={detailEyeIcon}
//                               alt="detailEyeIcon"
//                               width={26}
//                               height={26}
//                               className="cursor-pointer"
//                               onClick={() =>
//                                 router.push(`/admin/user-property-details/${property_id}`)
//                               }
//                             />
//                             <div
//                               onClick={() => handleIsApproved(property_id, is_approved)}
//                               className=" cursor-pointer"
//                             >
//                               {is_approved === 1 ? (
//                                 <Image src={tickIcon} alt="editIcon" width={22} height={22} />
//                               ) : (
//                                 <RxCross1 size={22} color="red" />
//                               )}
//                             </div>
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
//           dispatch(deleteUserProperty(selectedId))
//             .unwrap()
//             .then(() => {
//               toast.success('User Property deleted successfully');
//               setIsModalOpen(false);
//             })
//             .catch((err) => {
//               toast.error(err?.message || 'Failed to delete user property');
//               setIsModalOpen(false);
//             });
//         }}
//         entityType="User Property"
//         entity="user property"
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

// export default UserPropertyTable;

'use client';
import React, { useState } from 'react';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import tickIcon from '@/public/propertyIcons/tick_icon.svg';
import Image from 'next/image';
import Spinner from '../common/Spinner';
import { RxCross1 } from 'react-icons/rx';
import {
  deleteUserProperty,
  toggleIsApproved,
  updateApprovalStatus,
  updateSaleStatus,
} from '@/redux/store/features/user-property/userPropertySlice';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import CityToggleSwitch from '../city-components/CityToggleSwitch';
import { formatPricePrecise, formatPriceWithSymbol } from '@/utils/formatPrice';

const UserPropertyTable = ({ headers, lists, loading }) => {
  console.log('LIST in table -> ', lists);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const dispatch = useDispatch();
  const router = useRouter();

  const handleIsApproved = (id, currentStatus) => {
    const newStatus = currentStatus === 1 ? 0 : 1;

    dispatch(updateApprovalStatus({ property_id: id, is_approved: newStatus }))
      .unwrap()
      .then(() => {
        if (newStatus === 1) {
          toast.success('Property is approved');
        } else {
          toast.success('Property approval removed');
        }
      })
      .catch((err) => {
        toast.error(err?.message || 'Failed to update approval status');
      });
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const handlePropertySell = (id, currentStatus) => {
    const newStatus = currentStatus === 1 ? 0 : 1;

    dispatch(updateSaleStatus({ property_id: id, sale_status: newStatus }))
      .unwrap()
      .then(() => {
        toast.success(newStatus === 0 ? 'Property marked as SOLD' : 'Property marked as AVAILABLE');
      })
      .catch((err) => {
        toast.error(err?.message || 'Failed to update sale status');
      });
  };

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
                {lists?.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length}
                      className="text-center text-gray-500 py-6 text-[18px]"
                    >
                      No User Property Found.
                    </td>
                  </tr>
                ) : (
                  lists?.map((list, ind) => {
                    const {
                      property_id,
                      property_name,
                      property_type,
                      category,
                      created_at,
                      site_name,
                      square_foot,
                      price,
                      image_urls, // Changed from image_url to image_urls
                      sale_status,
                      is_approved,
                    } = list;

                    // Get first image for table display
                    const firstImage = image_urls && image_urls.length > 0 ? image_urls[0] : null;

                    return (
                      <tr key={ind} className="">
                        <td className="whitespace-nowrap pr-2 md:pr-0 text-[14px] text-[#656565]">
                          {firstImage ? (
                            <Image
                              src={firstImage}
                              alt="preview"
                              width={70}
                              height={70}
                              className="object-cover h-12"
                            />
                          ) : (
                            'No Image'
                          )}
                        </td>
                        {/* <td className="px-4 sm:px-3 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {property_name}
                        </td> */}
                        <td
                          className="px-4 py-4 whitespace-nowrap text-sm text-[#656565] cursor-pointer"
                          title={property_name} // <-- tooltip
                        >
                          {property_name.length > 10
                            ? property_name.slice(0, 10) + '...'
                            : property_name}
                        </td>

                        <td className="px-4 sm:px-2 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {property_type}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {category}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {site_name}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {square_foot}ft
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {formatPriceWithSymbol(price)}
                        </td>
                        <td>
                          <CityToggleSwitch
                            isActive={sale_status === 1}
                            onToggle={() => handlePropertySell(property_id, sale_status)}
                          />
                        </td>
                        <td className="px-4 sm:px-2 py-2 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {new Date(created_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="w-[130px] px-2 py-3 align-middle whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
                          <div className="flex flex-col md:flex-wrap lg:flex-row items-center gap-2">
                            <Image
                              src={deleteIcon}
                              alt="deleteIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => handleDeleteClick(property_id)}
                            />
                            <Image
                              src={detailEyeIcon}
                              alt="detailEyeIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() =>
                                router.push(`/admin/user-property-details/${property_id}`)
                              }
                            />
                            <div
                              onClick={() => handleIsApproved(property_id, is_approved)}
                              className=" cursor-pointer"
                            >
                              {is_approved === 1 ? (
                                <Image src={tickIcon} alt="editIcon" width={22} height={22} />
                              ) : (
                                <RxCross1 size={22} color="red" />
                              )}
                            </div>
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
          dispatch(deleteUserProperty(selectedId))
            .unwrap()
            .then(() => {
              toast.success('User Property deleted successfully');
              setIsModalOpen(false);
            })
            .catch((err) => {
              toast.error(err?.message || 'Failed to delete user property');
              setIsModalOpen(false);
            });
        }}
        entityType="User Property"
        entity="user property"
      />
    </div>
  );
};

export default UserPropertyTable;
