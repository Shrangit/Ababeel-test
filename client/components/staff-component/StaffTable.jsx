'use client';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Spinner from '../common/Spinner';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import editIcon from '@/public/citylogos/edit_icon.svg';
import CityToggleSwitch from '../city-components/CityToggleSwitch';
import defaultProfile from '@/public/default-profile.png';
import {
  deleteStaff,
  getSingleStaffDetail,
  toggleStaffStatus,
} from '@/redux/store/features/staff/staffSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import ViewStaffDetails from './ViewStafDetails';
import { useRouter } from 'next/navigation';

const StaffTable = ({ headers, loading, page, staffs }) => {
  const toastShownRef = useRef(false);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [isViewDetailOpen, setIsViewDetailOpen] = useState(false);

  const router = useRouter();

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const { singleStaff, singleStaffLoading } = useSelector((state) => state.staff);

  const handleSingleStaffView = (staff_id) => {
    dispatch(getSingleStaffDetail(staff_id));
  };

  const handleStaffToggle = (staff_id, currentStatus) => {
    if (toastShownRef.current) return;

    toastShownRef.current = true;

    dispatch(
      toggleStaffStatus({
        admin_id: staff_id,
        is_active: currentStatus ? 0 : 1,
      })
    )
      .unwrap()
      .then((res) => {
        if (res?.data?.is_active === 1) {
          toast.success('Staff Activated');
        } else {
          toast.success('Staff Deactivated');
        }
      })
      .catch((err) => {
        toast.error('Failed to update Staff status: ' + err);
      })
      .finally(() => {
        setTimeout(() => {
          toastShownRef.current = false;
        }, 500);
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
        <div className="w-full overflow-x-auto">
          <table className="min-w-[600px] w-full">
            <thead>
              <tr>
                {headers.map((item, index) => (
                  <th
                    key={index}
                    className="px-2 py-3 text-left text-[14px] font-medium leading-none tracking-[-0.14px] text-[#000929] whitespace-nowrap border-b-2"
                  >
                    {item}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {staffs?.length === 0 ? (
                <tr>
                  <td
                    colSpan={headers.length}
                    className="text-center text-gray-500 py-6 text-[18px]"
                  >
                    No Staff Found.
                  </td>
                </tr>
              ) : (
                staffs?.map((staff, ind) => {
                  const { admin_id, email, image_url, name, is_active, created_at } = staff;

                  return (
                    <tr key={ind}>
                      <td className="whitespace-nowrap px-2 py-0.5 md:px-0 text-[14px] text-[#656565]">
                        {image_url ? (
                          <Image
                            src={image_url}
                            alt="cityImage"
                            width={50}
                            height={50}
                            className="rounded-full object-cover aspect-square h-12"
                          />
                        ) : (
                          <Image
                            src={defaultProfile}
                            alt="cityImage"
                            width={50}
                            height={50}
                            className="rounded-full object-cover aspect-square"
                          />
                        )}
                      </td>
                      <td className="px-2 sm:px-2 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                        {name}
                      </td>
                      <td className="w-[190px] pr-15 px-2 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                        {email}
                      </td>
                      <td className="px-2 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                        {new Date(created_at).toLocaleString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>

                      <td className="pl-[8px] pr-3 whitespace-nowrap">
                        <CityToggleSwitch
                          isActive={is_active === 1}
                          onToggle={() => handleStaffToggle(admin_id, is_active)}
                        />
                      </td>
                      <td className="w-[12%] px-2 sm:px-0 py-3 align-center whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
                        <div className="flex flex-col md:flex-wrap lg:flex-row items-center gap-2">
                          <Image
                            src={deleteIcon}
                            alt="deleteIcon"
                            width={26}
                            height={26}
                            className="cursor-pointer"
                            onClick={() => handleDeleteClick(admin_id)}
                          />

                          <Image
                            src={detailEyeIcon}
                            alt="detailEyeIcon"
                            width={26}
                            height={26}
                            className="cursor-pointer"
                            onClick={() => {
                              setSelectedStaff(staff);
                              setSelectedId(admin_id);
                              setIsViewDetailOpen(true);
                              handleSingleStaffView(admin_id);
                            }}
                          />

                          <Image
                            src={editIcon}
                            alt="editIcon"
                            width={18}
                            height={18}
                            className="cursor-pointer"
                            onClick={() => router.push(`/admin/add-staff?staff_id=${admin_id}`)}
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
          dispatch(deleteStaff(selectedId));
          setIsModalOpen(false);
        }}
        entityType="staff"
        entity="staff"
      />

      <ViewStaffDetails
        staffDetail={singleStaff}
        isOpen={isViewDetailOpen}
        onClose={() => setIsViewDetailOpen(false)}
        staff={selectedStaff}
      />
    </div>
  );
};

export default StaffTable;
