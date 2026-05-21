// 'use client';
// import React, { useRef, useState } from 'react';
// import { useDispatch } from 'react-redux';
// import Image from 'next/image';
// import Spinner from '../common/Spinner';
// import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
// import { useRouter } from 'next/navigation';
// import { toast } from 'sonner';
// import StatusDropdown from './StatusDropdown';
// import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
// import {
//   deleteOrder,
//   fetchOrders,
//   getOrderById,
//   toggleAmountStatus,
// } from '@/redux/store/features/order/orderSlice';
// import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';

// const OrderTable = ({ headers, loading, orders }) => {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedId, setSelectedId] = useState(null);
//   const dispatch = useDispatch();

//   const handlePaymentStatusChange = (orderId, paymentStatus) => {
//     dispatch(toggleAmountStatus({ id: orderId, amount_status: paymentStatus }))
//       .unwrap()
//       .then((res) => {
//         toast.success(res.message);
//       })
//       .catch(() => {
//         toast.error('Failed to update payment status');
//       });
//   };

//   const handleDeleteClick = (id) => {
//     setSelectedId(id);
//     setIsModalOpen(true);
//   };

//   // inside OrderTable component (near other handlers)
//   const handleDetailClick = (id) => {
//     dispatch(getOrderById(id))
//       .unwrap()
//       .then((orderPayload) => {
//         toast.success('Order details loaded');
//         console.log('Order detail payload:', orderPayload);
//       })
//       .catch((err) => {
//         console.error('Get order error:', err);
//         toast.error(err?.message || 'Failed to fetch order details');
//       });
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
//         <>
//           <div className="w-full overflow-x-auto">
//             <div className="w-full inline-block align-middle">
//               <div className="">
//                 <table className="w-full">
//                   <thead>
//                     <tr>
//                       {headers.map((item, index) => (
//                         <th
//                           key={index}
//                           className="px-2 sm:px-3 py-3 text-left text-xs sm:text-sm font-medium text-[#000929] whitespace-nowrap border-b-2 "
//                         >
//                           {item}
//                         </th>
//                       ))}
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200">
//                     {orders?.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan={headers.length}
//                           className="text-center text-gray-500 py-6 text-sm sm:text-base"
//                         >
//                           No Order Found.
//                         </td>
//                       </tr>
//                     ) : (
//                       orders?.map((order, ind) => {
//                         const {
//                           order_id,
//                           customer_name,
//                           contact,
//                           expire,
//                           order_date,
//                           link_category,
//                           amount_status,
//                           service,
//                           amount,
//                         } = order;

//                         return (
//                           <tr key={ind} className="hover:bg-gray-50">
//                             <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                               {customer_name}
//                             </td>
//                             <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                               {contact}
//                             </td>
//                             <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                               {service}
//                             </td>
//                             <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                               {link_category}
//                             </td>
//                             <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                               {amount}
//                             </td>
//                             <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                               {expire} Days
//                             </td>
//                             <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
//                               {new Date(order_date).toLocaleString('en-GB', {
//                                 day: '2-digit',
//                                 month: 'short',
//                                 year: 'numeric',
//                               })}
//                             </td>

//                             <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm">
//                               <StatusDropdown
//                                 initial={amount_status}
//                                 onChange={(value) => {
//                                   handlePaymentStatusChange(order_id, value);
//                                   console.log('Selected status for DB:', value);
//                                 }}
//                               />
//                             </td>

//                             <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm">
//                               <div className="flex justify-center gap-2">
//                                 <Image
//                                   src={deleteIcon}
//                                   alt="deleteIcon"
//                                   width={23}
//                                   height={23}
//                                   className="cursor-pointer min-w-[20px]"
//                                   onClick={() => {
//                                     handleDeleteClick(order_id);
//                                   }}
//                                 />

//                                 <Image
//                                   src={detailEyeIcon}
//                                   alt="detailEyeIcon"
//                                   width={20}
//                                   height={20}
//                                   className="cursor-pointer"
//                                   onClick={() => handleDetailClick(order_id)}
//                                 />
//                               </div>
//                             </td>
//                           </tr>
//                         );
//                       })
//                     )}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       <DeleteConfirmationModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onConfirm={() => {
//           dispatch(deleteOrder(selectedId))
//             .unwrap()
//             .then((res) => {
//               toast.success(res.message);
//               dispatch(fetchOrders());
//             })
//             .catch((error) => {
//               console.error('Delete error:', error);
//               toast.error('Failed to delete order');
//             })
//             .finally(() => {
//               setIsModalOpen(false);
//             });
//         }}
//         entityType="Order"
//         entity="order"
//       />
//     </div>
//   );
// };

// export default OrderTable;

'use client';
import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import Image from 'next/image';
import Spinner from '../common/Spinner';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import StatusDropdown from './StatusDropdown';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import {
  deleteOrder,
  fetchOrders,
  getOrderById,
  toggleAmountStatus,
} from '@/redux/store/features/order/orderSlice';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import OrderDetailModal from './OrderDetailModal';

const OrderTable = ({ headers, loading, orders }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailData, setDetailData] = useState(null);
  const dispatch = useDispatch();

  const handlePaymentStatusChange = (orderId, paymentStatus) => {
    dispatch(toggleAmountStatus({ id: orderId, amount_status: paymentStatus }))
      .unwrap()
      .then((res) => {
        toast.success(res.message);
      })
      .catch(() => {
        toast.error('Failed to update payment status');
      });
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  // fetch + open detail modal
  const handleDetailClick = (id) => {
    setDetailLoading(true);
    setDetailData(null);
    // dispatch thunk, use unwrap so we get the payload
    dispatch(getOrderById(id))
      .unwrap()
      .then((payload) => {
        const full = payload?.order ? payload : payload;
        setDetailData(full);
        setDetailLoading(false);
        setIsModalOpen(true);
      })
      .catch((err) => {
        console.error('Get order error:', err);
        toast.error(err?.message || 'Failed to fetch order details');
        setDetailLoading(false);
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
            <div className="w-full inline-block align-middle">
              <div className="">
                <table className="w-full">
                  <thead>
                    <tr>
                      {headers.map((item, index) => (
                        <th
                          key={index}
                          className="px-2 sm:px-3 py-3 text-left text-xs sm:text-sm font-medium text-[#000929] whitespace-nowrap border-b-2 "
                        >
                          {item}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {orders?.length === 0 ? (
                      <tr>
                        <td
                          colSpan={headers.length}
                          className="text-center text-gray-500 py-6 text-sm sm:text-base"
                        >
                          No Order Found.
                        </td>
                      </tr>
                    ) : (
                      orders?.map((order, ind) => {
                        const {
                          order_id,
                          customer_name,
                          contact,
                          expire,
                          order_date,
                          link_category,
                          amount_status,
                          service,
                          amount,
                        } = order;

                        return (
                          <tr key={ind} className="hover:bg-gray-50">
                            <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                              {customer_name}
                            </td>
                            <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                              {contact}
                            </td>
                            <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                              <div className="relative group w-fit cursor-pointer">
                                {/* Truncated text */}
                                <span>
                                  {service?.split(' ').length > 3
                                    ? service.split(' ').slice(0, 3).join(' ') + '...'
                                    : service}
                                </span>

                                {/* Tooltip */}
                                {service?.split(' ').length > 3 && (
                                  <div
                                    className="
                                          absolute left-1/2 -translate-x-1/2 mt-2 
                                          w-max max-w-xs bg-black text-white text-xs 
                                          rounded-md px-2 py-1 shadow-md z-50 
                                          opacity-0 group-hover:opacity-100 transition-opacity
                                        "
                                  >
                                    {service}
                                  </div>
                                )}
                              </div>
                            </td>

                            <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                              {link_category}
                            </td>
                            <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                              {amount}
                            </td>
                            <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                              {expire} Days
                            </td>
                            <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                              {new Date(order_date).toLocaleString('en-GB', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </td>

                            <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm">
                              <StatusDropdown
                                initial={amount_status}
                                onChange={(value) => {
                                  handlePaymentStatusChange(order_id, value);
                                  console.log('Selected status for DB:', value);
                                }}
                              />
                            </td>

                            <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm">
                              <div className="flex justify-center gap-2">
                                <Image
                                  src={deleteIcon}
                                  alt="deleteIcon"
                                  width={23}
                                  height={23}
                                  className="cursor-pointer min-w-[20px]"
                                  onClick={() => {
                                    handleDeleteClick(order_id);
                                  }}
                                />

                                <Image
                                  src={detailEyeIcon}
                                  alt="detailEyeIcon"
                                  width={20}
                                  height={20}
                                  className="cursor-pointer"
                                  onClick={() => handleDetailClick(order_id)}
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
            </div>
          </div>
        </>
      )}

      <DeleteConfirmationModal
        isOpen={isModalOpen && !!selectedId && !detailData}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteOrder(selectedId))
            .unwrap()
            .then((res) => {
              toast.success(res.message);
              dispatch(fetchOrders());
            })
            .catch((error) => {
              console.error('Delete error:', error);
              toast.error('Failed to delete order');
            })
            .finally(() => {
              setIsModalOpen(false);
            });
        }}
        entityType="Order"
        entity="order"
      />

      {/* Order detail modal */}
      <OrderDetailModal
        isOpen={isModalOpen && !!detailData}
        onClose={() => {
          setIsModalOpen(false);
          setDetailData(null);
        }}
        loading={detailLoading}
        data={detailData}
      />
    </div>
  );
};

export default OrderTable;
