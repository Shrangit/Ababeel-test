'use client';
import {
  deleteLocality,
  getAllLocalities,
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
import { deleteBrand } from '@/redux/store/features/brands/brandSlice';

const BrandTable = ({ headers, localities = [], brands = [] , onEditClick, setBrandId}) => {
  const loading = false;
  const dispatch = useDispatch();
  const router = useRouter();
  const toastShownRef = useRef(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  
  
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
                {brands?.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length}
                      className="text-center text-gray-500 py-6 text-[18px]"
                    >
                      No Locality Found.
                    </td>
                  </tr>
                ) : (
                  brands?.map((brand, ind) => {
                    const { brand_id, brand_name, image_url, created_at, link_item } = brand;

                    return (
                      <tr key={ind} className="">
                        <td className="px-1 whitespace-nowrap text-[14px] text-[#656565]">
                          {image_url ? (
                            <Image
                              src={image_url}
                              alt="localityImage"
                              width={50}
                              height={50}
                              className="rounded-full object-cover aspect-square"
                            />
                          ) : (
                            'image'
                          )}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {brand_name}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {link_item}
                        </td>

                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {new Date(created_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>

                        <td className=" py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
                          <div className="flex flex-col sm:flex-row gap-4 items-center">
                            <Image
                              src={deleteIcon}
                              alt="deleteIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => handleDeleteClick(brand_id)}
                            />

                            <Image
                              src={editIcon}
                              alt="editIcon"
                              width={18}
                              height={18}
                              className="cursor-pointer"
                              onClick={() => {
                                setBrandId(brand_id);
                                onEditClick(brand)}}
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
          dispatch(deleteBrand(selectedId)).unwrap().then(() => {
              toast.success('Brand deleted successfully');
          }).catch((err) => {
              toast.error(err?.message || 'Failed to delete brand');
          });
          setIsModalOpen(false);
        }}
        entityType="Brand"
        entity="brand"
      />
      {/* <CustomerShareModal
        isOpen={isShareModalOpen}
        onClose={() => {
          setIsShareModalOpen(false);
          setSelectedCustomer(null);
        }}
        selectedCustomer={selectedCustomer}
      /> */}
    </div>
  );
};

export default BrandTable;
