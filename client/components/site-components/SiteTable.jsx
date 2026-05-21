// import React, { useRef, useState } from 'react';
// import { useDispatch } from 'react-redux';
// import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
// import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
// import editIcon from '@/public/citylogos/edit_icon.svg';
// import Image from 'next/image';
// import { useRouter } from 'next/navigation';
// import CityToggleSwitch from '../city-components/CityToggleSwitch';
// import { deleteSite, toggleSiteSwitch } from '@/redux/store/features/sites/siteSlice';
// import { toast } from 'sonner';
// import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';

// const SiteTable = ({ headers, siteData }) => {
//   const router = useRouter();
//   const dispatch = useDispatch();
//   const toastShownRef = useRef(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedId, setSelectedId] = useState(null);

//   const handleDeleteClick = (id) => {
//     setSelectedId(id);
//     setIsModalOpen(true);
//   };

//   // console.log('site data -> ', siteData);

//   return (
//     <div className="mt-[30px]">
//       <div className="w-full overflow-x-auto">
//         <table className="min-w-[600px] w-full">
//           <thead>
//             <tr>
//               {headers.map((item, index) => (
//                 <th
//                   key={index}
//                   className={`${item === 'Action' && 'sm:px-10'} px-2 py-3 text-left text-[14px] font-medium leading-none tracking-[-0.14px] text-[#000929] whitespace-nowrap border-b-2`}
//                 >
//                   {item}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-200">
//             {siteData.length === 0 ? (
//               <tr>
//                 <td colSpan={headers.length} className="text-center text-gray-500 py-6 text-[18px]">
//                   No Site Found.
//                 </td>
//               </tr>
//             ) : (
//               siteData.map((site, ind) => {
//                 const {
//                   site_id,
//                   name,
//                   category,
//                   status,
//                   created_at,
//                   locality_name,
//                   image_url,
//                   is_active,
//                 } = site;

//                 const handleToggle = (newStatus) => {
//                   if (toastShownRef.current) return;

//                   toastShownRef.current = true;

//                   dispatch(toggleSiteSwitch({ site_id, is_active: newStatus ? 1 : 0 }))
//                     .unwrap()
//                     .then((res) => {
//                       if (res.is_active === 1) {
//                         toast.success('Site Activated');
//                       } else {
//                         toast.success('Site Deactivated');
//                       }
//                     })
//                     .catch((err) => {
//                       toast.error('Failed to update site status: ' + err);
//                     })
//                     .finally(() => {
//                       setTimeout(() => {
//                         toastShownRef.current = false; // reset after short delay
//                       }, 500);
//                     });
//                 };

//                 return (
//                   <tr key={ind}>
//                     <td className="whitespace-nowrap text-[14px] text-[#656565]">
//                       {image_url ? (
//                         <Image src={image_url} alt="siteImage" width={70} height={2} />
//                       ) : (
//                         'image'
//                       )}
//                     </td>
//                     <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">{name}</td>
//                     <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">
//                       {category}
//                     </td>
//                     <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">{status}</td>
//                     <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">
//                       {locality_name}
//                     </td>
//                     <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">India</td>
//                     <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">
//                       {new Date(created_at).toLocaleString('en-GB', {
//                         day: '2-digit',
//                         month: 'short',
//                         year: 'numeric',
//                       })}
//                     </td>
//                     <td className="pl-[10px]">
//                       <CityToggleSwitch isActive={!!is_active} onToggle={handleToggle} />
//                     </td>
//                     <td className="px-3 py-3 whitespace-nowrap text-sm text-[#7065F0]">
//                       <div className="flex gap-4 items-center">
//                         <Image
//                           src={deleteIcon}
//                           alt="deleteIcon"
//                           width={26}
//                           height={26}
//                           className="cursor-pointer"
//                           onClick={() => handleDeleteClick(site_id)}
//                         />
//                         <Image
//                           src={detailEyeIcon}
//                           alt="detailEyeIcon"
//                           width={26}
//                           height={26}
//                           className="cursor-pointer"
//                           onClick={() => router.push(`/admin/site-details/${site_id}`)}
//                         />
//                         <Image
//                           src={editIcon}
//                           alt="editIcon"
//                           width={18}
//                           height={18}
//                           className="cursor-pointer"
//                           onClick={() => router.push(`/admin/add-site?site_id=${site_id}`)}
//                         />
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })
//             )}
//           </tbody>
//         </table>
//       </div>

//       <DeleteConfirmationModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onConfirm={() => {
//           dispatch(deleteSite(selectedId));
//           setIsModalOpen(false);
//         }}
//         entityType="Site"
//         entity="site"
//       />
//     </div>
//   );
// };

// export default SiteTable;

import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import editIcon from '@/public/citylogos/edit_icon.svg';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import CityToggleSwitch from '../city-components/CityToggleSwitch';
import { deleteSite, toggleSiteSwitch } from '@/redux/store/features/sites/siteSlice';
import { toast } from 'sonner';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';

const SiteTable = ({ headers, siteData }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const toastShownRef = useRef(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  // console.log('site data -> ', siteData);

  return (
    <div className="mt-[30px]">
      <div className="w-full overflow-x-auto">
        <table className="min-w-[600px] w-full">
          <thead>
            <tr>
              {headers.map((item, index) => (
                <th
                  key={index}
                  className={`${item === 'Action' && 'sm:px-10'} px-2 py-3 text-left text-[14px] font-medium leading-none tracking-[-0.14px] text-[#000929] whitespace-nowrap border-b-2`}
                >
                  {item}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {siteData.length === 0 ? (
              <tr>
                <td colSpan={headers.length} className="text-center text-gray-500 py-6 text-[18px]">
                  No Site Found.
                </td>
              </tr>
            ) : (
              siteData.map((site, ind) => {
                const {
                  site_id,
                  name,
                  category,
                  status,
                  created_at,
                  locality_name,
                  image_urls, // MULTIPLE IMAGES: Changed from image_url to image_urls
                  is_active,
                } = site;

                // MULTIPLE IMAGES: Get first image from array or fallback to single image_url
                const firstImage =
                  image_urls && image_urls.length > 0 ? image_urls[0] : site.image_url || null;

                const handleToggle = (newStatus) => {
                  if (toastShownRef.current) return;

                  toastShownRef.current = true;

                  dispatch(toggleSiteSwitch({ site_id, is_active: newStatus ? 1 : 0 }))
                    .unwrap()
                    .then((res) => {
                      if (res.is_active === 1) {
                        toast.success('Site Activated');
                      } else {
                        toast.success('Site Deactivated');
                      }
                    })
                    .catch((err) => {
                      toast.error('Failed to update site status: ' + err);
                    })
                    .finally(() => {
                      setTimeout(() => {
                        toastShownRef.current = false; // reset after short delay
                      }, 500);
                    });
                };

                return (
                  <tr key={ind}>
                    <td className="whitespace-nowrap text-[14px] text-[#656565]">
                      {firstImage ? (
                        <Image
                          src={firstImage}
                          alt="siteImage"
                          width={70}
                          height={70}
                          className="object-cover h-12"
                        />
                      ) : (
                        'No Image'
                      )}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">{name}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">
                      {category}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">{status}</td>
                    {/* <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">
                      {locality_name}
                    </td> */}
                    <td
                      className="px-4 py-4 whitespace-nowrap text-sm text-[#656565] cursor-pointer"
                      title={locality_name} // <-- tooltip
                    >
                      {locality_name.length > 10
                        ? locality_name.slice(0, 10) + '...'
                        : locality_name}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">India</td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-[#656565]">
                      {new Date(created_at).toLocaleString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="pl-[10px]">
                      <CityToggleSwitch isActive={!!is_active} onToggle={handleToggle} />
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap text-sm text-[#7065F0]">
                      <div className="flex gap-4 items-center">
                        <Image
                          src={deleteIcon}
                          alt="deleteIcon"
                          width={26}
                          height={26}
                          className="cursor-pointer"
                          onClick={() => handleDeleteClick(site_id)}
                        />
                        <Image
                          src={detailEyeIcon}
                          alt="detailEyeIcon"
                          width={26}
                          height={26}
                          className="cursor-pointer"
                          onClick={() => router.push(`/admin/site-details/${site_id}`)}
                        />
                        <Image
                          src={editIcon}
                          alt="editIcon"
                          width={18}
                          height={18}
                          className="cursor-pointer"
                          onClick={() => router.push(`/admin/add-site?site_id=${site_id}`)}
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

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteSite(selectedId));
          setIsModalOpen(false);
        }}
        entityType="Site"
        entity="site"
      />
    </div>
  );
};

export default SiteTable;
