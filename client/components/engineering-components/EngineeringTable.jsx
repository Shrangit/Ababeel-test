'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Spinner from '../common/Spinner';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import editIcon from '@/public/citylogos/edit_icon.svg';
import { toast } from 'sonner';
import {
  deleteEngineer,
  toggleActiveEngineer,
} from '@/redux/store/features/engineers/engineerSlice';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';

const EngineeringTable = ({ headers, engineers, loading }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);

  const dispatch = useDispatch();
  const router = useRouter();

  const handleToggle = (engineer_id, newStatus) => {
    dispatch(toggleActiveEngineer({ engineer_id, is_active: newStatus }))
      .unwrap()
      .then(() => {
        toast.success('Status updated successfully!');
      })
      .catch((error) => {
        console.error('Toggle failed:', error);
        toast.error('Failed to update status.');
      });
  };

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
              {engineers?.length === 0 ? (
                <tr>
                  <td
                    colSpan={headers.length}
                    className="text-center text-gray-500 py-6 text-[18px]"
                  >
                    No Engineer Found.
                  </td>
                </tr>
              ) : (
                engineers?.map((engineer) => {
                  const {
                    engineer_id,
                    engineer_name,
                    image_url,
                    specialization,
                    is_active,
                    location,
                    experiance,
                    phone_no,
                  } = engineer;

                  return (
                    <tr key={engineer_id}>
                      <td className="whitespace-nowrap px-2 py-0.5 md:px-0 text-[14px] text-[#656565]">
                        {image_url ? (
                          <Image
                            src={image_url}
                            alt="engineerImage"
                            width={50}
                            height={50}
                            className="rounded-full object-cover aspect-square"
                          />
                        ) : (
                          'image'
                        )}
                      </td>
                      <td className="sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]
                      cursor-pointer"
                      title={engineer_name}
                      >
                        {engineer.length < 8 ? engineer_name : engineer_name.slice(0, 8) + '...'}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        {specialization}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] cursor-pointer"
                      title={location}
                      >
                        {location.length < 8 ? location : location.slice(0, 8) + '...'}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        {experiance} year
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        {phone_no  ? phone_no : 'N/A'}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        <div className="relative inline-block">
                          <button
                            onClick={() =>
                              setOpenDropdown((prev) => (prev === engineer_id ? null : engineer_id))
                            }
                            className={`flex items-center gap-1 px-4 py-1.5 rounded-[6px] text-sm font-medium z-10 relative
        ${is_active ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}
                          >
                            {is_active ? 'Active' : 'Inactive'}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </button>

                          {openDropdown === engineer_id && (
                            <div className="absolute z-20 w-full bg-white border border-gray-200 rounded shadow-md mt-1">
                              <div
                                onClick={() => {
                                  handleToggle(engineer_id, 1);
                                  setOpenDropdown(null);
                                }}
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm text-black"
                              >
                                Active
                              </div>
                              <div
                                onClick={() => {
                                  handleToggle(engineer_id, 0);
                                  setOpenDropdown(null);
                                }}
                                className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm text-black"
                              >
                                Inactive
                              </div>
                            </div>
                          )}
                        </div>
                      </td>

                      <td className="py-3 align-center whitespace-nowrap text-xs sm:text-sm text-[#7065F0] w-[12%]">
                        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                          <Image
                            src={deleteIcon}
                            alt="deleteIcon"
                            width={26}
                            height={26}
                            className="cursor-pointer"
                            onClick={() => handleDeleteClick(engineer_id)}
                          />
                          <Image
                            src={detailEyeIcon}
                            alt="detailEyeIcon"
                            width={26}
                            height={26}
                            className="cursor-pointer"
                            onClick={() => router.push(`/admin/engineering-details/${engineer_id}`)}
                          />
                          <Image
                            src={editIcon}
                            alt="editIcon"
                            width={18}
                            height={18}
                            className="cursor-pointer"
                            onClick={() =>
                              router.push(`/admin/add-engineering?engineer_id=${engineer_id}`)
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
      )}

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteEngineer(selectedId));
          setIsModalOpen(false);
        }}
        entityType="Engineer"
        entity="engineer"
      />
    </div>
  );
};

export default EngineeringTable;
