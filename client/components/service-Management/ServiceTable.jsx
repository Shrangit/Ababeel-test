'use client';
import {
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
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import { deleteService, getSingleService } from '@/redux/store/features/services/serviceSlice';
import ViewStaffDetails from '../staff-component/ViewStafDetails';
import viewSingleService from './ViewSingleService';
import ViewSingleService from './ViewSingleService';

const ServiceTable = ({ headers, services }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const loading = false;
  const dispatch = useDispatch();
  const router = useRouter();
  const [isModalSingleOpen, setIsModalSingleOpen] = useState(false);
  const [selectService, setSelectedService] = useState(null);
  const toastShownRef = useRef(false);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const { singleService } = useSelector((state) => state.services);


  const handleSingleServiceView = (service_id) => {
    dispatch(getSingleService(service_id));
  };

  // console.log('selected service do single details', selectService);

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
                {services?.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length}
                      className="text-center text-gray-500 py-6 text-[18px]"
                    >
                      No Service Items Found.
                    </td>
                  </tr>
                ) : (
                  services?.map((service, ind) => {
                    const { service_id, title, category, created_at, is_active, zipcode } = service;

                    return (
                      <tr key={ind} className="">
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {title}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {category}
                        </td>
                        {/* <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          service price
                        </td> */}

                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {service?.service_prices?.length > 0
                            ? service.service_prices.map((price, idx) => (
                                <span key={idx}>
                                  {price.type === 'fixed'
                                    ? `₹${price.value.toLocaleString()}` 
                                    : price.type === 'per_sq_fit'
                                      ? `₹${price.value.toLocaleString()} / sq.ft` 
                                      : ''}
                                </span>
                              ))
                            : 'N/A'}
                        </td>

                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {new Date(created_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>

                        <td className=" py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
                          <div className="flex flex-col sm:flex-row gap-3 items-center">
                            <Image
                              src={deleteIcon}
                              alt="deleteIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => handleDeleteClick(service_id)}
                            />
                            <Image
                              src={detailEyeIcon}
                              alt="detailEyeIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => {
                                setSelectedService(service);
                                setSelectedId(service_id);
                                setIsModalSingleOpen(true);
                                handleSingleServiceView(service_id);
                              }}
                            />

                            <Image
                              src={editIcon}
                              alt="editIcon"
                              width={18}
                              height={18}
                              className="cursor-pointer"
                              onClick={() =>
                                router.push(`/admin/add-services?service_id=${service_id}`)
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
          dispatch(deleteService(selectedId));
          // add success toast
          if (!toastShownRef.current) {
            toast.success('Service deleted successfully.');
            toastShownRef.current = true;
          }
          setIsModalOpen(false);
        }}
        entityType="Service"
        entity="service"
      />
      <ViewSingleService
        isOpen={isModalSingleOpen} // Pass the state as prop
        onClose={() => setIsModalSingleOpen(false)} // Proper close handler
        serviceDetail={singleService} // Pass the selected service
      />
    </div>
  );
};

export default ServiceTable;
