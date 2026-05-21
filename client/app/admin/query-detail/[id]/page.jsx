// 'use client';
// import React, { useEffect, useState } from 'react';
// import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
// import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
// import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
// import Image from 'next/image';
// import SingleQueryChat from '@/components/queryComponent/SingleQueryChat';
// import { useParams, useRouter } from 'next/navigation';
// import whatsappImage from '@/public/logos/queryIcon/whatsappImage.svg';
// import gmailIcon from '@/public/logos/queryIcon/gmail_icon.svg';
// import Spinner from '@/components/common/Spinner';
// import { useDispatch, useSelector } from 'react-redux';
// import {
//   deleteQuery,
//   getQueryDetails,
//   updateQueryStatus,
// } from '@/redux/store/features/queries/queriesSlice';
// import {
//   sendQueryReply,
//   fetchQueryReplies,
// } from '@/redux/store/features/queries/queryRepliesSlice';
// import { toast } from 'sonner';
// import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
// import QueryShareModal from '@/components/queryComponent/QueryShareModal';

// const Page = () => {
//   const [replyText, setReplyText] = useState('');
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const { id } = useParams();
//   const [loadingType, setLoadingType] = useState('');
//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [isShareModalOpen, setIsShareModalOpen] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   // share modal methods
//   // const handleOpenShareModal = () => {
//   //   setIsShareModalOpen(true);
//   // };

//   const handleCloseShareModal = () => {
//     setIsShareModalOpen(false);
//   };

//   useEffect(() => {
//     if (id) {
//       dispatch(getQueryDetails({ id: id }));
//       dispatch(fetchQueryReplies(id));
//     }

//     // Set a 2-second loading timer
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 2000);

//     return () => clearTimeout(timer);
//   }, [id, dispatch]);

//   const { singleQuery } = useSelector((state) => state.queries);

//   const statusValue = singleQuery?.is_resolved === 1 ? 'Open' : 'Close';

//   const handleDeleteClick = () => {
//     setIsDeleteModalOpen(true);
//   };

//   const handleConfirmDelete = () => {
//     dispatch(deleteQuery(id));
//     setIsDeleteModalOpen(false);
//     router.push('/admin/queries');
//   };

//   const handleCancelDelete = () => {
//     setIsDeleteModalOpen(false);
//   };

//   const handleSendReply = async (type) => {
//     if (!replyText.trim()) {
//       toast.error('Reply text cannot be empty');
//       return;
//     }

//     setLoadingType(type);
//     try {
//       await dispatch(
//         sendQueryReply({
//           query_id: id,
//           reply: replyText,
//           type,
//           email: singleQuery?.customer?.email,
//           subject: `Reply to your query #${singleQuery?.query_id}`,
//           query: singleQuery?.query_text,
//         })
//       ).unwrap();

//       // Refresh both query details and replies after sending
//       dispatch(getQueryDetails({ id: id }));
//       dispatch(fetchQueryReplies(id));

//       setReplyText('');
//       toast.success(`Reply sent via ${type}`);
//     } catch (error) {
//       toast.error(`Failed to send reply: ${error.message || 'Unknown error'}`);
//     } finally {
//       setLoadingType('');
//     }
//   };

//   const handleStatusChange = async (e) => {
//     const newStatus = e.target.value;
//     const statusNumber = newStatus === 'Close' ? 0 : 1;

//     try {
//       await dispatch(
//         updateQueryStatus({
//           id: id,
//           status: statusNumber,
//         })
//       ).unwrap();

//       // Refresh the query details after status update
//       dispatch(getQueryDetails({ id: id }));
//       toast.success(`Query status updated to ${newStatus}`);
//     } catch (error) {
//       toast.error(error.message || 'Failed to update status');
//     }
//   };

//   const formatDateTime = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleString('en-US', {
//       month: 'short',
//       day: 'numeric',
//       year: 'numeric',
//       hour: 'numeric',
//       minute: '2-digit',
//       hour12: false,
//     });
//   };

//   // Loading screen
//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="flex justify-center mb-4">
//             <Spinner />
//           </div>
//           <p className="text-lg text-gray-600">Loading query details...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <div className="mt-4 flex w-full pl-9 items-center gap-2">
//         <span
//           className="font-medium text-[20px] text-[#8E8E8E] cursor-pointer"
//           onClick={() => router.push('/admin/queries')}
//         >
//           Query List
//         </span>
//         <div className="flex gap-2">
//           <Image src={strackTraceIcon} alt="BackIcon" />
//           <span className="text-[#000929] text-[20px] font-medium cursor-pointer">
//             Query Detail
//           </span>
//         </div>
//       </div>
//       <div
//         className="w-[95%] mx-auto  mt-3 bg-[#FFFFFF]
//         rounded-[34px] p-8 flex flex-col border-[0.5px] border-[#D3CFFA]"
//       >
//         {/* head */}
//         <div className="flex w-full justify-end md:justify-between">
//           <h1 className="font-semibold hidden whitespace-nowrap text-[#000000] md:text-[32px] md:block -tracking-[1%]">
//             Query Detail
//           </h1>

//           <div className="flex  gap-[18px] ">
//             <div
//               className="flex h-fit border border-[#FF3B30] items-center bg-[#FCE6E6]
//                          px-[18px] py-[10px] rounded-[11px] gap-[10px] whitespace-nowrap cursor-pointer"
//               onClick={handleDeleteClick}
//             >
//               <Image src={deleteIcon} alt="deleteIcon" className="w-[22px] h-[22px]" />
//               <span className="text-[#FF3B30] text-[16px]">Delete</span>
//             </div>
//             <div
//               className="flex h-fit items-center border border-[#9F98F5]
//                        bg-[#F9FBFF] px-[18px] py-[10px] rounded-[11px] gap-[10px] whitespace-nowrap cursor-pointer"
//               // onClick={handleOpenShareModal}
//             >
//               <Image src={shareIcon} alt="shareIcon" className="w-[22px] h-[22px]" />
//               <span className="text-[#7065F0] text-[16px]">Share</span>
//             </div>
//           </div>
//         </div>

//         {/* stack trace */}
//         <div className="mt-[24px]">
//           <span className="font-medium text-[20px] leading-[150%] ">Stack Trace</span>
//           <div className="flex gap-[8.69px] text-[16px] leading-[150%] mt-[8px]">
//             <span>Homepage</span>
//             <Image src={strackTraceIcon} alt="dropdownIcon" />
//             <span>Homepage</span>
//           </div>
//         </div>

//         {/* query information */}
//         <div className="mt-[30px] w-full">
//           <h2 className="font-medium text-[20px] text-[#000929] mb-[8px]">Query Information</h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             {/* Customer Name */}
//             <div className="flex flex-col">
//               <label className="text-[#818181] text-sm font-medium mb-[6px]">Customer Name</label>
//               <input
//                 type="text"
//                 value={singleQuery?.customer?.username || ''}
//                 disabled
//                 className="border border-[#656565] rounded-[8px] px-4 py-2 text-sm text-[#141D3A] bg-[#FFFFFF] shadow-xs"
//               />
//             </div>

//             {/* Query Number */}
//             <div className="flex flex-col">
//               <label className="text-[#818181] text-sm font-medium mb-[6px]">Query Number</label>
//               <input
//                 type="text"
//                 value={`#${singleQuery?.query_id}` || ''}
//                 disabled
//                 className="border border-[#656565] rounded-[8px] px-4 py-2 text-sm text-[#141D3A] bg-[#FFFFFF] shadow-xs"
//               />
//             </div>

//             {/* Date & Time */}
//             <div className="flex flex-col">
//               <label className="text-[#818181] text-sm font-medium mb-[6px]">Date & Time</label>
//               <input
//                 type="text"
//                 value={formatDateTime(singleQuery?.created_at) || ''}
//                 disabled
//                 className="border border-[#656565] rounded-[8px] px-4 py-2 text-sm text-[#141D3A] bg-[#FFFFFF] shadow-xs"
//               />
//             </div>

//             {/* Query Status */}
//             <div className="flex flex-col relative">
//               <label className="text-[#818181] text-sm font-medium mb-[6px]">Query Status</label>

//               <select
//                 value={statusValue}
//                 onChange={handleStatusChange}
//                 className="border border-[#656565] rounded-[8px] px-4 py-2 text-sm text-[#141D3A] bg-[#FFFFFF]
//                           shadow-xs appearance-none pr-10"
//               >
//                 <option value="Open">Open</option>
//                 <option value="Close">Close</option>
//               </select>

//               {/* Custom Dropdown Icon */}
//               <div className="pointer-events-none absolute right-3 bottom-[10px]">
//                 <svg
//                   className="w-4 h-4 text-[#656565]"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M6 9l6 6 6-6" />
//                 </svg>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* query chat */}
//         <SingleQueryChat queryid={id} query={singleQuery} />

//         <div className="">
//           <label className="text-[#17181C] text-[16px] font-medium mb-[8px] block pl-1">
//             Reply
//           </label>
//           <textarea
//             placeholder="Reply Query"
//             value={replyText}
//             onChange={(e) => setReplyText(e.target.value)}
//             className="w-full h-[122px] pl-[14px] pt-[6px] text-[14px] text-[#000]
//              border rounded-[12px] resize-none bg-[#F4F5F5]"
//           />
//           <div className="flex items-center gap-[12px] mt-[24px] justify-end">
//             <button
//               onClick={() => handleSendReply('EMAIL')}
//               disabled={loadingType === 'EMAIL'}
//               className="flex items-center gap-[12px] px-[16px] py-[3px]
//                 border border-[#BDB8F8] rounded-[24px] bg-[#EEEBFD] text-[16px] text-[#17181C] cursor-pointer"
//             >
//               Send
//               {loadingType === 'EMAIL' ? (
//                 <Spinner />
//               ) : (
//                 <Image src={gmailIcon} alt="Gmail" width={22} height={22} />
//               )}
//             </button>
//             <button
//               onClick={() => handleSendReply('WHATSAPP')}
//               disabled={loadingType === 'WHATSAPP'}
//               className="flex items-center gap-2 px-[16px]
//                 border border-[#BDB8F8] py-[3px] rounded-[24px] bg-[#EEEBFD] text-[16px] text-[#17181C] cursor-pointer"
//             >
//               Send
//               {loadingType === 'WHATSAPP' ? (
//                 <Spinner />
//               ) : (
//                 <Image src={whatsappImage} alt="WhatsApp" width={23} height={23} />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* <QueryShareModal
//         isOpen={isShareModalOpen}
//         onClose={handleCloseShareModal}
//         selectedRow={singleQuery}
//       /> */}

//       <DeleteConfirmationModal
//         isOpen={isDeleteModalOpen}
//         onClose={handleCancelDelete}
//         onConfirm={handleConfirmDelete}
//         entityType="Query"
//         entity="query"
//       />
//     </div>
//   );
// };

// export default Page;

'use client';
import React, { useEffect, useState } from 'react';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
import Image from 'next/image';
import SingleQueryChat from '@/components/queryComponent/SingleQueryChat';
import { useParams, useRouter } from 'next/navigation';
import whatsappImage from '@/public/logos/queryIcon/whatsappImage.svg';
import gmailIcon from '@/public/logos/queryIcon/gmail_icon.svg';
import Spinner from '@/components/common/Spinner';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteQuery,
  getQueryDetails,
  updateQueryStatus,
} from '@/redux/store/features/queries/queriesSlice';
import {
  sendQueryReply,
  fetchQueryReplies,
} from '@/redux/store/features/queries/queryRepliesSlice';
import { toast } from 'sonner';
import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
import QueryShareModal from '@/components/queryComponent/QueryShareModal';

const Page = () => {
  const [replyText, setReplyText] = useState('');
  const dispatch = useDispatch();
  const router = useRouter();
  const { id } = useParams();
  const [loadingType, setLoadingType] = useState('');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleCloseShareModal = () => {
    setIsShareModalOpen(false);
  };

  useEffect(() => {
    if (id) {
      dispatch(getQueryDetails({ id: id }));
      dispatch(fetchQueryReplies(id));
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [id, dispatch]);

  const { singleQuery } = useSelector((state) => state.queries);

  // ✅ Fix: ensure correct Open/Close mapping
  const statusValue = singleQuery?.is_resolved === 1 ? 'Open' : 'Close';

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  // share modal methods
  const handleOpenShareModal = () => {
    setIsShareModalOpen(true);
  };

  const handleConfirmDelete = () => {
    dispatch(deleteQuery(id));
    setIsDeleteModalOpen(false);
    router.push('/admin/queries');
  };

  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
  };

  // ✅ UPDATED: prevent reply if status is "Close"
  const handleSendReply = async (type) => {
    if (singleQuery?.is_resolved === 0) {
      toast.error('This query is closed. You cannot send a reply.');
      return;
    }

    if (!replyText.trim()) {
      toast.error('Reply text cannot be empty');
      return;
    }

    setLoadingType(type);
    try {
      await dispatch(
        sendQueryReply({
          query_id: id,
          reply: replyText,
          type,
          email: singleQuery?.customer?.email,
          subject: `Reply to your query #${singleQuery?.query_id}`,
          query: singleQuery?.query_text,
        })
      ).unwrap();

      dispatch(getQueryDetails({ id: id }));
      dispatch(fetchQueryReplies(id));

      setReplyText('');
      toast.success(`Reply sent via ${type}`);
    } catch (error) {
      toast.error(`Failed to send reply: ${error.message || 'Unknown error'}`);
    } finally {
      setLoadingType('');
    }
  };

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    const statusNumber = newStatus === 'Close' ? 0 : 1;

    try {
      await dispatch(
        updateQueryStatus({
          id: id,
          status: statusNumber,
        })
      ).unwrap();

      dispatch(getQueryDetails({ id: id }));
      toast.success(`Query status updated to ${newStatus}`);
    } catch (error) {
      toast.error(error.message || 'Failed to update status');
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: false,
    });
  };

  // ✅ check if query is closed
  const isClosed = singleQuery?.is_resolved === 0;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <Spinner />
          </div>
          <p className="text-lg text-gray-600">Loading query details...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mt-4 flex w-full pl-9 items-center gap-2">
        <span
          className="font-medium text-[20px] text-[#8E8E8E] cursor-pointer"
          onClick={() => router.push('/admin/queries')}
        >
          Query List
        </span>
        <div className="flex gap-2">
          <Image src={strackTraceIcon} alt="BackIcon" />
          <span className="text-[#000929] text-[20px] font-medium cursor-pointer">
            Query Detail
          </span>
        </div>
      </div>

      <div
        className="w-[95%] mx-auto mt-3 bg-[#FFFFFF] 
        rounded-[34px] p-8 flex flex-col border-[0.5px] border-[#D3CFFA]"
      >
        {/* Header */}
        <div className="flex w-full justify-end md:justify-between">
          <h1 className="font-semibold hidden whitespace-nowrap text-[#000000] md:text-[32px] md:block -tracking-[1%]">
            Query Detail
          </h1>

          <div className="flex gap-[18px]">
            <div
              className="flex h-fit border border-[#FF3B30] items-center bg-[#FCE6E6]
                         px-[18px] py-[10px] rounded-[11px] gap-[10px] whitespace-nowrap cursor-pointer"
              onClick={handleDeleteClick}
            >
              <Image src={deleteIcon} alt="deleteIcon" className="w-[22px] h-[22px]" />
              <span className="text-[#FF3B30] text-[16px]">Delete</span>
            </div>
            {/* <div
              className="flex h-fit items-center border border-[#9F98F5] 
                       bg-[#F9FBFF] px-[18px] py-[10px] rounded-[11px] gap-[10px] whitespace-nowrap cursor-pointer"
              onClick={handleOpenShareModal}
            >
              <Image src={shareIcon} alt="shareIcon" className="w-[22px] h-[22px]" />
              <span className="text-[#7065F0] text-[16px]">Share</span>
            </div> */}
          </div>
        </div>

        {/* Query Info */}
        <div className="mt-[30px] w-full">
          <h2 className="font-medium text-[20px] text-[#000929] mb-[8px]">Query Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col">
              <label className="text-[#818181] text-sm font-medium mb-[6px]">Customer Name</label>
              <input
                type="text"
                value={singleQuery?.customer?.username || ''}
                disabled
                className="border border-[#656565] rounded-[8px] px-4 py-2 text-sm text-[#141D3A] bg-[#FFFFFF] shadow-xs"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[#818181] text-sm font-medium mb-[6px]">Query Number</label>
              <input
                type="text"
                value={`#${singleQuery?.query_id}` || ''}
                disabled
                className="border border-[#656565] rounded-[8px] px-4 py-2 text-sm text-[#141D3A] bg-[#FFFFFF] shadow-xs"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[#818181] text-sm font-medium mb-[6px]">Date & Time</label>
              <input
                type="text"
                value={formatDateTime(singleQuery?.created_at) || ''}
                disabled
                className="border border-[#656565] rounded-[8px] px-4 py-2 text-sm text-[#141D3A] bg-[#FFFFFF] shadow-xs"
              />
            </div>

            <div className="flex flex-col relative">
              <label className="text-[#818181] text-sm font-medium mb-[6px]">Query Status</label>
              <select
                value={statusValue}
                onChange={handleStatusChange}
                className="border border-[#656565] rounded-[8px] px-4 py-2 text-sm text-[#141D3A] bg-[#FFFFFF] 
                          shadow-xs appearance-none pr-10"
              >
                <option value="Open">Open</option>
                <option value="Close">Close</option>
              </select>
              <div className="pointer-events-none absolute right-3 bottom-[10px]">
                <svg
                  className="w-4 h-4 text-[#656565]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Section */}
        <SingleQueryChat queryid={id} query={singleQuery} />

        {/* ✅ Reply Section */}
        <div className="">
          <label className="text-[#17181C] text-[16px] font-medium mb-[8px] block pl-1">
            Reply
          </label>
          <textarea
            placeholder={isClosed ? 'This query is closed. Replies are disabled.' : 'Reply Query'}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            className="w-full h-[122px] pl-[14px] pt-[6px] text-[14px] text-[#000]
             border rounded-[12px] resize-none bg-[#F4F5F5]"
            disabled={isClosed}
          />
          <div className="flex items-center gap-[12px] mt-[24px] justify-end">
            <button
              onClick={() => handleSendReply('EMAIL')}
              disabled={loadingType === 'EMAIL' || isClosed}
              className="flex items-center gap-[12px] px-[16px] py-[3px]
                border border-[#BDB8F8] rounded-[24px] bg-[#EEEBFD] text-[16px] text-[#17181C] cursor-pointer disabled:opacity-50"
            >
              Send
              {loadingType === 'EMAIL' ? (
                <Spinner />
              ) : (
                <Image src={gmailIcon} alt="Gmail" width={22} height={22} />
              )}
            </button>
            <button
              onClick={() => handleSendReply('WHATSAPP')}
              disabled={loadingType === 'WHATSAPP' || isClosed}
              className="flex items-center gap-2 px-[16px]
                border border-[#BDB8F8] py-[3px] rounded-[24px] bg-[#EEEBFD] text-[16px] text-[#17181C] cursor-pointer disabled:opacity-50"
            >
              Send
              {loadingType === 'WHATSAPP' ? (
                <Spinner />
              ) : (
                <Image src={whatsappImage} alt="WhatsApp" width={23} height={23} />
              )}
            </button>
          </div>
        </div>
      </div>

      <QueryShareModal
        isOpen={isShareModalOpen}
        onClose={handleCloseShareModal}
        selectedRow={singleQuery}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        entityType="Query"
        entity="query"
      />
    </div>
  );
};

export default Page;
