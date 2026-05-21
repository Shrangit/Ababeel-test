// 'use client';
// import React, { useEffect, useState } from 'react';
// import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
// import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
// import Image from 'next/image';
// import CustomerLikedPropCard from '@/components/customers/CustomerLikedPropCard';
// import CustomerPurPropCard from '@/components/customers/CustomerPurPropCard';
// import CustomerQueryCard from '@/components/customers/CustomerQueryCard';
// import { useParams } from 'next/navigation';
// import { useDispatch, useSelector } from 'react-redux';
// import {
//   clearCustomerDetails,
//   fetchCustomerDetails,
// } from '@/redux/store/features/customers/customerDetailsSlice';
// import { deleteCustomer } from '@/redux/store/features/customers/customersSlice';
// import { useRouter } from 'next/navigation';
// import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
// import CustomerShareModal from '@/components/customers/CustomerShareModal';
// import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';

// const page = () => {
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const { id } = useParams();

//   // delete modal states
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isShareModalOpen, setIsShareModalOpen] = useState(false);

//   // share modal methods
//   const handleOpenShareModal = () => {
//     setIsShareModalOpen(true);
//   };

//   const handleCloseShareModal = () => {
//     setIsShareModalOpen(false);
//   };

//   // get the data through useSelector
//   const { data } = useSelector((state) => state.customerDetails);

//   useEffect(() => {
//     if (id) {
//       dispatch(fetchCustomerDetails(id));
//     }
//   }, [dispatch]);

//   const handleDeleteClick = () => {
//     setIsModalOpen(true);
//   };

//   return (
//     <div>
//       <div className="mt-4 flex w-full pl-9 items-center gap-2">
//         <span
//           className="font-medium text-[20px] text-[#8E8E8E] cursor-pointer"
//           onClick={() => {
//             router.push('/customer-list');
//             setTimeout(() => {
//               dispatch(clearCustomerDetails());
//             }, 1000);
//           }}
//         >
//           Customer List
//         </span>
//         <div className="flex gap-2 items-center">
//           <span>
//             {' '}
//             <Image src={strackTraceIcon} alt="arrowIcon" />{' '}
//           </span>
//           <span className="text-[#000929] text-[20px] font-medium cursor-pointer">
//             Customer Detail
//           </span>
//         </div>
//       </div>
//       <div
//         className="w-[95%] mx-auto mt-3 bg-[#FFFFFF] 
//         rounded-[34px] p-4 md:p-8 flex flex-col border-[0.5px] border-[#D3CFFA]"
//       >
//         {/* head */}
//         <div className="flex w-full justify-end md:justify-between">
//           <h1
//             className="font-semibold hidden whitespace-nowrap text-[#000000] md:text-[32px] md:hidden lg:block 
//             -tracking-[1%]"
//           >
//             Customer Detail
//           </h1>

//           <div className="flex  gap-[18px] ">
//             <div
//               onClick={() => handleDeleteClick(id)}
//               className="flex h-fit border border-[#FF3B30] items-center bg-[#FCE6E6]
//               px-[18px] py-[10px] rounded-[11px] gap-[10px] whitespace-nowrap cursor-pointer"
//             >
//               <Image src={deleteIcon} alt="deleteIcon" className="w-[22px] h-[22px]" />
//               <span className="text-[#FF3B30] text-[16px]">Delete</span>
//             </div>
//             <div
//               className="flex h-fit items-center border border-[#9F98F5] 
//             bg-[#F9FBFF] px-[18px] py-[10px] rounded-[11px] gap-[10px] whitespace-nowrap cursor-pointer"
//               onClick={handleOpenShareModal}
//             >
//               <Image src={shareIcon} alt="shareIcon" className="w-[22px] h-[22px]" />
//               <span className="text-[#7065F0] text-[16px]">Share</span>
//             </div>
//           </div>
//         </div>

//         {/* customer details */}
//         <div className="mt-[23px]">
//           <h3 className="text-[#000929] text-[20px] leading-[150%] tracking-wide mb-4">
//             Customer Information
//           </h3>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-[14px] text-[#818181] mb-1">Customer Name</label>
//               <input
//                 type="text"
//                 value={data ? `${data?.username}` : ''}
//                 disabled
//                 className="w-full px-4 py-2  text-[14px] border border-[#656565] rounded-md bg-[#FFFFFF] text-[#000929]"
//               />
//             </div>

//             <div>
//               <label className="block text-[14px] text-[#818181] mb-1">Contact Number</label>
//               <input
//                 type="text"
//                 value={data ? `${data?.phone_number}` : ''}
//                 disabled
//                 className="w-full px-4 py-2  text-[14px] border border-[#656565] rounded-md bg-[#FFFFFF] text-[#000929]"
//               />
//             </div>

//             <div>
//               <label className="block text-[14px] text-[#818181] mb-1">Date of Join</label>
//               <input
//                 type="text"
//                 value={
//                   data?.created_at
//                     ? new Date(data?.created_at).toLocaleString('en-GB', {
//                         day: '2-digit',
//                         month: 'short',
//                         year: 'numeric',
//                       })
//                     : ''
//                 }
//                 disabled
//                 className="w-full px-4 py-2  text-[14px] border border-[#656565] rounded-md bg-[#FFFFFF] text-[#000929]"
//               />
//             </div>

//             <div>
//               <label className="block text-[14px] text-[#818181] mb-1">Email</label>
//               <input
//                 type="text"
//                 value={data?.email ? data?.email : ''}
//                 disabled
//                 className="w-full px-4 py-2 bg-[#FFFFFF] border border-[#656565] text-[14px] rounded-md  text-[#000929]"
//               />
//             </div>
//           </div>
//         </div>

//         {/* customer liked property */}
//         <CustomerLikedPropCard />

//         {/* <CustomerPurPropCard /> */}

//         <CustomerQueryCard />

//         <DeleteConfirmationModal
//           isOpen={isModalOpen}
//           onClose={() => setIsModalOpen(false)}
//           onConfirm={() => {
//             dispatch(deleteCustomer(id));
//             setIsModalOpen(false);
//             router.push('/customer-list');
//           }}
//           entityType="Customer"
//           entity="customer"
//         />

//         <CustomerShareModal
//           isOpen={isShareModalOpen}
//           onClose={handleCloseShareModal}
//           selectedCustomer={data}
//           id={id}
//         />
//       </div>
//     </div>
//   );
// };

// export default page;

'use client';
import React, { useEffect, useState } from 'react';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
import Image from 'next/image';
import CustomerLikedPropCard from '@/components/customers/CustomerLikedPropCard';
import CustomerPurPropCard from '@/components/customers/CustomerPurPropCard';
import CustomerQueryCard from '@/components/customers/CustomerQueryCard';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearCustomerDetails,
  fetchCustomerDetails,
} from '@/redux/store/features/customers/customerDetailsSlice';
import { deleteCustomer } from '@/redux/store/features/customers/customersSlice';
import { useRouter } from 'next/navigation';
import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
import CustomerShareModal from '@/components/customers/CustomerShareModal';
import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
import Spinner from '@/components/common/Spinner';

const Page = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);

  // delete modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // get the data through useSelector
  const { data } = useSelector((state) => state.customerDetails);

  useEffect(() => {
    if (id) {
      dispatch(fetchCustomerDetails(id));
    }

    // Set a 2-second loading timer
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [dispatch, id]);

  // share modal methods
  const handleOpenShareModal = () => {
    setIsShareModalOpen(true);
  };

  const handleCloseShareModal = () => {
    setIsShareModalOpen(false);
  };

  const handleDeleteClick = () => {
    setIsModalOpen(true);
  };

  // Loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <Spinner />
          </div>
          <p className="text-lg text-gray-600">Loading details...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mt-4 flex w-full pl-9 items-center gap-2">
        <span
          className="font-medium text-[20px] text-[#8E8E8E] cursor-pointer hover:text-gray-900 duration-200"
          onClick={() => {
            router.push('/customer-list');
            setTimeout(() => {
              dispatch(clearCustomerDetails());
            }, 1000);
          }}
        >
          Customer List
        </span>
        <div className="flex gap-2 items-center">
          <span>
            {' '}
            <Image src={strackTraceIcon} alt="arrowIcon" />{' '}
          </span>
          <span className="text-[#000929] text-[20px] font-medium cursor-pointer">
            Customer Detail
          </span>
        </div>
      </div>
      <div
        className="w-[95%] mx-auto mt-3 bg-[#FFFFFF] 
        rounded-[34px] p-4 md:p-8 flex flex-col border-[0.5px] border-[#D3CFFA]"
      >
        {/* head */}
        <div className="flex w-full justify-end md:justify-between">
          <h1
            className="font-semibold hidden whitespace-nowrap text-[#000000] md:text-[32px] md:hidden lg:block 
            -tracking-[1%]"
          >
            Customer Detail
          </h1>

          <div className="flex  gap-[18px] ">
            <div
              onClick={() => handleDeleteClick(id)}
              className="flex h-fit border border-[#FF3B30] items-center bg-[#FCE6E6]
              px-[18px] py-[10px] rounded-[11px] gap-[10px] whitespace-nowrap cursor-pointer"
            >
              <Image src={deleteIcon} alt="deleteIcon" className="w-[22px] h-[22px]" />
              <span className="text-[#FF3B30] text-[16px]">Delete</span>
            </div>
            <div
              className="flex h-fit items-center border border-[#9F98F5] 
            bg-[#F9FBFF] px-[18px] py-[10px] rounded-[11px] gap-[10px] whitespace-nowrap cursor-pointer"
              onClick={handleOpenShareModal}
            >
              <Image src={shareIcon} alt="shareIcon" className="w-[22px] h-[22px]" />
              <span className="text-[#7065F0] text-[16px]">Share</span>
            </div>
          </div>
        </div>

        {/* customer details */}
        <div className="mt-[23px]">
          <h3 className="text-[#000929] text-[20px] leading-[150%] tracking-wide mb-4">
            Customer Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[14px] text-[#818181] mb-1">Customer Name</label>
              <input
                type="text"
                value={data ? `${data?.username}` : ''}
                disabled
                className="w-full px-4 py-2  text-[14px] border border-[#656565] rounded-md bg-[#FFFFFF] text-[#000929]"
              />
            </div>

            <div>
              <label className="block text-[14px] text-[#818181] mb-1">Contact Number</label>
              <input
                type="text"
                value={data ? `${data?.phone_number}` : ''}
                disabled
                className="w-full px-4 py-2  text-[14px] border border-[#656565] rounded-md bg-[#FFFFFF] text-[#000929]"
              />
            </div>

            <div>
              <label className="block text-[14px] text-[#818181] mb-1">Date of Join</label>
              <input
                type="text"
                value={
                  data?.created_at
                    ? new Date(data?.created_at).toLocaleString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })
                    : ''
                }
                disabled
                className="w-full px-4 py-2  text-[14px] border border-[#656565] rounded-md bg-[#FFFFFF] text-[#000929]"
              />
            </div>

            <div>
              <label className="block text-[14px] text-[#818181] mb-1">Email</label>
              <input
                type="text"
                value={data?.email ? data?.email : ''}
                disabled
                className="w-full px-4 py-2 bg-[#FFFFFF] border border-[#656565] text-[14px] rounded-md  text-[#000929]"
              />
            </div>
          </div>
        </div>

        {/* customer liked property */}
        <CustomerLikedPropCard />

        {/* <CustomerPurPropCard /> */}

        <CustomerQueryCard />

        <DeleteConfirmationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onConfirm={() => {
            dispatch(deleteCustomer(id));
            setIsModalOpen(false);
            router.push('/customer-list');
          }}
          entityType="Customer"
          entity="customer"
        />

        <CustomerShareModal
          isOpen={isShareModalOpen}
          onClose={handleCloseShareModal}
          selectedCustomer={data}
          id={id}
        />
      </div>
    </div>
  );
};

export default Page;