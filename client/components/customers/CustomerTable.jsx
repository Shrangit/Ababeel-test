'use client';
import React, { useState, useEffect, useRef } from 'react';
import Spinner from '../common/Spinner';
import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import Image from 'next/image';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import { toast } from 'sonner';
import { useDispatch } from 'react-redux';
import { deleteCustomer, toggleCustomerActive } from '@/redux/store/features/customers/customersSlice';
import { useRouter } from 'next/navigation';
import CustomerShareModal from './CustomerShareModal';
import CityToggleSwitch from '../city-components/CityToggleSwitch';

const CustomerTable = ({ headers = [], searchText, loading, list }) => {

  const [checkedStates, setCheckedStates] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const dispatch = useDispatch();
  const router = useRouter();
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const toastShownRef = useRef(false);

  useEffect(() => {
    const initialStates = {};
    list?.forEach((customer) => {
      initialStates[customer.customer_id] = customer.is_active === 1;
    });
    setCheckedStates(initialStates);
  }, [list]);

 const handleCustomerToggle = (customer_id, currentStatus) => {
  if (toastShownRef.current) return;

  toastShownRef.current = true;

  dispatch(
    toggleCustomerActive({
      id: customer_id,
      isActive: currentStatus ? 0 : 1,
    })
  )
    .unwrap()
    .then((res) => {
      if (res.isActive === 1) {
        toast.success("Customer Activated");
      } else {
        toast.success("Customer Deactivated");
      }
    })
    .catch((err) => {
      toast.error("Failed to update customer status: " + err);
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

  const handleShareClick = (customer) => {
    setSelectedCustomer(customer);
    setIsShareModalOpen(true);
  };

  return (
    <div className="">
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
                      className={`px-2 sm:px-5 py-3 text-left text-[14px] font-medium leading-none tracking-[-0.14px]
                       text-[#000929] whitespace-nowrap border-b-2 ${item === 'Action' ? 'pl-2' : 'pl-0'}`}
                    >
                      {item}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {list?.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length}
                      className="text-center text-gray-500 py-6 text-[18px]"
                    >
                      No customer found.
                    </td>
                  </tr>
                ) : (
                  list?.map((customer, ind) => {
                    const { customer_id, username, phone_number, email, created_at, is_active } =
                      customer;

                    return (
                      <tr key={ind} className="">
                        <td className="px-4 py-4 whitespace-nowrap text-[14px] text-[#656565] w-[57px]">
                          {ind + 1}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 w-[230px]">
                          {username}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 w-[143px]">
                          {phone_number}
                        </td>
                        <td className="w-[186px] px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {email}
                        </td>
                        <td className="w-[113px] px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {new Date(created_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="w-[112px] pl-[18px]">
                  
                          <CityToggleSwitch
                            isActive={is_active === 1}
                            onToggle={() => handleCustomerToggle(customer_id, is_active)}
                          />
                        </td>
                        <td className="w-[130px] px-2 sm:px-4 py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
                          <div className="flex flex-col md:flex-wrap lg:flex-row items-center gap-2">
                            <Image
                              src={shareIcon}
                              alt="shareIcon"
                              width={20}
                              height={20}
                              className="cursor-pointer"
                              onClick={() => handleShareClick(customer)}
                            />
                            <Image
                              src={deleteIcon}
                              alt="deleteIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => handleDeleteClick(customer_id)}
                            />
                            <Image
                              src={detailEyeIcon}
                              alt="detailEyeIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => router.push(`/admin/customer-details/${customer_id}`)}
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
          dispatch(deleteCustomer(selectedId));
          setIsModalOpen(false);
        }}
        entityType="Customer"
        entity="customer"
      />
      <CustomerShareModal
        isOpen={isShareModalOpen}
        onClose={() => {
          setIsShareModalOpen(false);
          setSelectedCustomer(null);
        }}
        selectedCustomer={selectedCustomer}
      />
    </div>
  );
};

export default CustomerTable;
