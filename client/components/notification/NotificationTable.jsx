'use client';

import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import Image from 'next/image';
import Spinner from '../common/Spinner';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import NotificationIcon from '@/public/sendNotificationIcon.svg';
import editIcon from '@/public/citylogos/edit_icon.svg';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import { deleteNotification } from '@/redux/store/features/notification/notificationSlice';

const NotificationTable = ({ headers, notifications }) => {
  const [selectedId, setSelectedId] = React.useState(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [sendingNotificationId, setSendingNotificationId] = useState(null);

  const loading = false;
  const dispatch = useDispatch();
  const router = useRouter();
  const toastShownRef = useRef(false);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  // Function to send notification
  const handleSendNotification = async (notification) => {
    try {
      setSendingNotificationId(notification.notification_id); // set active row only

      const response = await fetch(`${API_BASE_URL}/notifications/send-notification`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: notification.title,
          body: notification.body,
          image_url: notification.image_url || '',
          notification_link: notification.notification_link || '',
        }),

        // body: JSON.stringify({
        //   /* --- common fields you already have --- */
        //   title: notification.title,
        //   body: notification.body,
        //   image: notification.image_url || undefined,

        //   /* --- let the OS open the URL --- */
        //   android: {
        //     notification: {
        //       clickAction: notification.notification_link || undefined, // Android
        //     },
        //   },
        //   apns: {
        //     payload: {
        //       aps: {
        //         category: 'OPEN_LINK', // optional
        //         'thread-id': 'default',
        //       },
        //       fcm_options: {
        //         link: notification.notification_link || undefined, // iOS
        //       },
        //     },
        //   },
        //   webpush: {
        //     fcm_options: {
        //       link: notification.notification_link || undefined, // web
        //     },
        //   },

        //   /* --- fallback: put it in data so client code can read it --- */
        //   data: {
        //     link: notification.notification_link || '',
        //   },
        // }),
      });

      const result = await response.json();

      if (result.success) {
        // toast.success('Notification sent successfully!', {
        //   description: `Sent to ${result.data?.successCount || 0} devices`,
        // });
        toast.success('Notification sent successfully!');
      } else {
        toast.error('Failed to send notification', {
          description: result.message || 'Unknown error occurred',
        });
      }
    } catch (error) {
      toast.error('Error sending notification');
    } finally {
      setSendingNotificationId(null); // reset
    }
  };

  let Notification = [];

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
                {notifications?.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length}
                      className="text-center text-gray-500 py-6 text-[18px]"
                    >
                      No Notification Items Found.
                    </td>
                  </tr>
                ) : (
                  notifications?.map((notification, ind) => {
                    const {
                      locality_id,
                      body,
                      image_url,
                      notification_id,
                      created_at,
                      notification_link,
                      title,
                    } = notification;

                    const shortBody = body.length > 20 ? `${body.slice(0, 20)}...` : body;

                    return (
                      <tr key={ind} className="">
                        <td className="px-1 whitespace-nowrap text-[14px] text-[#656565]">
                          {image_url ? (
                            <Image src={image_url} alt="localityImage" width={60} height={2} />
                          ) : (
                            'image'
                          )}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {title}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {shortBody}
                        </td>
                        <td className="px-4 sm:px-4 py-4 max-w-[200px] truncate text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          <a
                            href={notification_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={notification_link}
                            className="text-blue-600 underline break-all"
                          >
                            {notification_link}
                          </a>
                        </td>

                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {new Date(created_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}{' '}
                        </td>

                        <td className="align-middle whitespace-nowrap text-xs sm:text-sm text-[#7065F0] pl-2 py-3">
                          <div className="flex flex-col sm:flex-row gap-3 items-center">
                            <Image
                              src={deleteIcon}
                              alt="deleteIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => handleDeleteClick(notification_id)}
                            />

                            <Image
                              src={editIcon}
                              alt="editIcon"
                              width={18}
                              height={18}
                              className="cursor-pointer"
                              onClick={() =>
                                router.push(
                                  `/admin/add-notification?notification_id=${notification_id}`
                                )
                              }
                            />

                            <button
                              disabled={sendingNotificationId === notification_id}
                              onClick={() => handleSendNotification(notification)}
                              className="p-1 rounded transition-colors cursor-pointer"
                              title="Send Push Notification"
                            >
                              {sendingNotificationId === notification_id ? (
                                <div className="w-5 h-5 cursor-pointer border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                              ) : (
                                <Image
                                  src={NotificationIcon}
                                  alt="pushNotificationIcon"
                                  width={20}
                                  height={20}
                                />
                              )}
                            </button>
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
          dispatch(deleteNotification(selectedId));
          setIsModalOpen(false);
        }}
        entityType="Notification"
        entity="notification"
      />
    </div>
  );
};

export default NotificationTable;
