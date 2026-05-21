// 'use client';
// import React, { useEffect, useRef, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useRouter } from 'next/navigation';
// import Image from 'next/image';
// import CityToggleSwitch from './CityToggleSwitch';
// import Spinner from '../common/Spinner';
// import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
// import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
// import editIcon from '@/public/citylogos/edit_icon.svg';
// import { deleteCity, getAllCities, toggleSwitchCity } from '@/redux/store/features/city/citySlices';
// import { toast } from 'sonner';
// import { useDebounce } from '../customers/useDebounce';
// import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';

// const CityTable = ({ headers, cities, loading, page, limit, searchValue }) => {
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const toastShownRef = useRef(false);
//   const debouncedSearch = useDebounce(searchValue, 500);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedId, setSelectedId] = useState('')

//   const handleToggle = (city_id, currentStatus) => {
//     if (toastShownRef.current) return;

//     toastShownRef.current = true;

//     dispatch(
//       toggleSwitchCity({
//         city_id,
//         is_active: currentStatus ? 0 : 1,
//       })
//     )
//       .unwrap()
//       .then((res) => {
//         if (res.is_active === 1) {
//           toast.success('City Activated');
//         } else {
//           toast.success('City Deactivated');
//         }
//       })
//       .catch((err) => {
//         toast.error('Failed to update city status: ' + err);
//       })
//       .finally(() => {
//         setTimeout(() => {
//           toastShownRef.current = false;
//         }, 500);
//       });
//   };

//   useEffect(() => {
//     dispatch(getAllCities({ page, limit, searchValue: debouncedSearch }));
//   }, [dispatch, page, debouncedSearch]);

//   const handleDeleteClick = (id) => {
//     setSelectedId(id);
//     setIsModalOpen(true);
//   };

//   return (
//     <div className="mt-[30px]">
//       {loading ? (
//         <div className="p-6 text-gray-500">
//           <div className="w-full h-full flex items-center justify-center">
//             <Spinner />
//           </div>
//         </div>
//       ) : (
//         <div className="w-full overflow-x-auto">
//           <table className="min-w-[600px] w-full">
//             <thead>
//               <tr>
//                 {headers.map((item, index) => (
//                   <th
//                     key={index}
//                     className="px-2 sm:px-4 py-3 text-left text-[14px] font-medium leading-none tracking-[-0.14px] text-[#000929] whitespace-nowrap border-b-2"
//                   >
//                     {item}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {cities?.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan={headers.length}
//                     className="text-center text-gray-500 py-6 text-[18px]"
//                   >
//                     No City Found.
//                   </td>
//                 </tr>
//               ) : (
//                 cities?.map((city) => {
//                   const { city_id, category, image_url, name, is_active, created_at } = city;

//                   return (
//                     <tr key={city_id}>
//                       <td className="whitespace-nowrap pr-2 md:pr-0 text-[14px] text-[#656565]">
//                         {image_url ? (
//                           <Image
//                             src={image_url}
//                             alt="cityImage"
//                             width={70}
//                             height={70}
//                             className="object-cover"
//                           />
//                         ) : (
//                           'image'
//                         )}
//                       </td>
//                       <td className="sm:px-0 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                         {name}
//                       </td>
//                       <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                         India
//                       </td>
//                       <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                         {category}
//                       </td>
//                       <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                         {new Date(created_at).toLocaleString('en-GB', {
//                           day: '2-digit',
//                           month: 'short',
//                           year: 'numeric',
//                         })}
//                       </td>
//                       <td className="pl-[10px]">
//                         <CityToggleSwitch
//                           isActive={is_active === 1}
//                           onToggle={() => handleToggle(city_id, is_active)}
//                         />
//                       </td>
//                       <td className="py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0] w-[12%]">
//                         <div className="flex flex-col sm:flex-row gap-4 items-center">
//                           <Image
//                             src={deleteIcon}
//                             alt="deleteIcon"
//                             width={26}
//                             height={26}
//                             className="cursor-pointer"
//                             onClick={() => handleDeleteClick(city_id)}
//                           />
//                           <Image
//                             src={detailEyeIcon}
//                             alt="detailEyeIcon"
//                             width={26}
//                             height={26}
//                             className="cursor-pointer"
//                             onClick={() => router.push(`/admin/city-details/${city_id}`)}
//                           />
//                           <Image
//                             src={editIcon}
//                             alt="editIcon"
//                             width={18}
//                             height={18}
//                             className="cursor-pointer"
//                             onClick={() => router.push(`/admin/add-city?city_id=${city_id}`)}
//                           />
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <DeleteConfirmationModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onConfirm={() => {
//           dispatch(deleteCity(selectedId));
//           setIsModalOpen(false);
//         }}
//         entityType="City"
//         entity="city"
//       />
//     </div>
//   );
// };

// export default CityTable;

'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import CityToggleSwitch from './CityToggleSwitch';
import Spinner from '../common/Spinner';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import editIcon from '@/public/citylogos/edit_icon.svg';
import { deleteCity, getAllCities, toggleSwitchCity } from '@/redux/store/features/city/citySlices';
import { toast } from 'sonner';
import { useDebounce } from '../customers/useDebounce';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import { getCurrentUser } from '@/utils/permissions';

const CityTable = ({ headers, cities, loading, page, limit, searchValue }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const toastShownRef = useRef(false);
  const debouncedSearch = useDebounce(searchValue, 500);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');

  const loginUser = getCurrentUser();

  const handleToggle = (city_id, currentStatus) => {
    if (toastShownRef.current) return;

    toastShownRef.current = true;

    dispatch(
      toggleSwitchCity({
        city_id,
        is_active: currentStatus ? 0 : 1,
      })
    )
      .unwrap()
      .then((res) => {
        if (res.is_active === 1) {
          toast.success('City Activated');
        } else {
          toast.success('City Deactivated');
        }
      })
      .catch((err) => {
        toast.error('Failed to update city status: ' + err);
      })
      .finally(() => {
        setTimeout(() => {
          toastShownRef.current = false;
        }, 500);
      });
  };

  useEffect(() => {
    dispatch(getAllCities({ page, limit, searchValue: debouncedSearch, login_user_id: loginUser?.id }));
  }, [dispatch, page, debouncedSearch]);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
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
              {cities?.length === 0 ? (
                <tr>
                  <td
                    colSpan={headers.length}
                    className="text-center text-gray-500 py-6 text-[18px]"
                  >
                    No City Found.
                  </td>
                </tr>
              ) : (
                cities?.map((city) => {
                  const { city_id, category, image_urls, name, is_active, created_at } = city;
                  const firstImage = image_urls && image_urls.length > 0 ? image_urls[0] : null;

                  return (
                    <tr key={city_id}>
                      <td className="whitespace-nowrap pr-2 md:pr-0 text-[14px] text-[#656565]">
                        {firstImage ? (
                          <Image
                            src={firstImage}
                            alt="cityImage"
                            width={70}
                            height={70}
                            className="object-cover"
                          />
                        ) : (
                          'No Image'
                        )}
                      </td>
                      <td className="sm:px-0 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        {name}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        India
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        {category}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        {new Date(created_at).toLocaleString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="pl-[10px]">
                        <CityToggleSwitch
                          isActive={is_active === 1}
                          onToggle={() => handleToggle(city_id, is_active)}
                        />
                      </td>
                      <td className="py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0] w-[12%]">
                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                          <Image
                            src={deleteIcon}
                            alt="deleteIcon"
                            width={26}
                            height={26}
                            className="cursor-pointer"
                            onClick={() => handleDeleteClick(city_id)}
                          />
                          <Image
                            src={detailEyeIcon}
                            alt="detailEyeIcon"
                            width={26}
                            height={26}
                            className="cursor-pointer"
                            onClick={() => router.push(`/admin/city-details/${city_id}`)}
                          />
                          <Image
                            src={editIcon}
                            alt="editIcon"
                            width={18}
                            height={18}
                            className="cursor-pointer"
                            onClick={() => router.push(`/admin/add-city?city_id=${city_id}`)}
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
      )}

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteCity(selectedId));
          setIsModalOpen(false);
        }}
        entityType="City"
        entity="city"
      />
    </div>
  );
};

export default CityTable;