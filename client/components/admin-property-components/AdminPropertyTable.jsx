'use client';
import React, { useState } from 'react';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import tickIcon from '@/public/propertyIcons/tick_icon.svg';
import { RxCross1 } from 'react-icons/rx';
import Image from 'next/image';
import {
  deleteProperty,
  updateApprovalStatus,
  updateSaleStatus,
} from '@/redux/store/features/admin-property/propertySlice';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import CityToggleSwitch from '../city-components/CityToggleSwitch';
import { formatPricePrecise, formatPriceWithSymbol } from '@/utils/formatPrice';

const AdminPropertyTable = ({ headers, lists }) => {
  const loading = false;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const dispatch = useDispatch();
  const router = useRouter();

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const handleIsApproved = (id, currentStatus) => {
    // console.log("in side handle is approved -> ", id, currentStatus)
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

  // handle property sell
  const handlePropertySell = (id, currentStatus) => {
    const newStatus = currentStatus === 1 ? 0 : 1;

    dispatch(updateSaleStatus({ property_id: id, sale_status: newStatus }))
      .unwrap()
      .then(() => {
        if (newStatus === 0) {
          toast.success('Property marked as SOLD');
        } else {
          toast.success('Property marked as AVAILABLE');
        }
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
                      className="px-[10px] py-3 text-left text-[14px] font-medium leading-none tracking-[-0.14px] text-[#000929] whitespace-nowrap border-b-2"
                    >
                      {item === 'Price' ? `${item}` : item}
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
                      No Admin Property Found.
                    </td>
                  </tr>
                ) : (
                  lists?.map((list, ind) => {
                    const {
                      property_id,
                      is_approved,
                      name,
                      category,
                      site_name,
                      square_foot,
                      created_at,
                      image_urls,
                      property_type,
                      sale_status,
                      price,
                    } = list;

                    const firstImage = image_urls && image_urls.length > 0 ? image_urls[0] : null;

                    return (
                      <tr key={ind} className="">
                        <td className="whitespace-nowrap md:pr-0 text-[14px] text-[#656565]">
                          {image_urls ? (
                            <Image src={firstImage} alt="preview" width={55} height={5} />
                          ) : (
                            'image'
                          )}
                        </td>
                        <td className="px-2  py-4 whitespace-nowrap text-xs sm:text-sm 
                        text-[#656565] hover:bg-gray-50"
                        title={name}
                        >
                          {name?.length > 15 ? name.slice(0, 15) + '...' : name}
                        </td>
                        <td className="px-2  py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {category}
                        </td>
                        <td className=" px-2  py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {property_type}
                        </td>
                        {/* <td className=" px-2  py-4  whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {site_name}
                        </td> */}

                        <td
                          className="px-2 py-4 whitespace-nowrap
                          cursor-pointer text-xs sm:text-sm text-[#656565] hover:bg-gray-50"
                          title={site_name} // Full text on hover
                        >
                          {site_name?.length > 10 ? site_name.slice(0, 10) + '...' : site_name}
                        </td>

                        <td className="px-2 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {square_foot}ft
                        </td>
                        <td className="px-2 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {formatPriceWithSymbol(price)}
                        </td>
                        <td>
                          <CityToggleSwitch
                            isActive={sale_status === 1}
                            onToggle={() => handlePropertySell(property_id, sale_status)}
                          />
                        </td>

                        <td className="px-2 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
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
                                router.push(`/admin/admin-property-details/${property_id}`)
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
          dispatch(deleteProperty(selectedId))
            .unwrap()
            .then(() => {
              toast.success('Property deleted successfully');
            })
            .catch((err) => {
              toast.error(err?.message || 'Failed to delete property');
            });
          setIsModalOpen(false);
        }}
        entityType="Property"
        entity="property"
      />
    </div>
  );
};

export default AdminPropertyTable;
