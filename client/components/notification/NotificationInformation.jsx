'use client';
import { addNotification, updateNotification } from '@/redux/store/features/notification/notificationSlice';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';

export default function NotificationForm({ imageUrl, notificationDetail, notificationId, setImageUrl}) {
  const dispatch = useDispatch();
  const router = useRouter();

  const [notificationLink, setNotificationLink] = useState('');
  const [body, setBody] = useState('');
  const [title, setTitle] = useState('');
  // const [localImageUrl, setLocalImageUrl] = useState(imageUrl);

  // Prefill data if editing
  useEffect(() => {
    if (notificationDetail && notificationId) {
      setTitle(notificationDetail.title || '');
      setBody(notificationDetail.body || '');
      setNotificationLink(notificationDetail.notification_link || '');
      setImageUrl(notificationDetail.image_url || '');
    }
  }, [notificationDetail, notificationId]);

  const payload = {
    notification_id: notificationDetail?.notification_id, // required for update
    image_url: imageUrl,
    title,
    notification_link: notificationLink,
    body,
  };

  const handleSave = () => {
    if (notificationDetail) {
      // Update existing
      dispatch(updateNotification(payload)).then((res) => {
        if (updateNotification.fulfilled.match(res)) {
          toast.success('Notification updated successfully');
          router.push('/admin/notification-list');
        }
      });
    } else {
      // Create new
      dispatch(addNotification(payload)).then((res) => {
        if (addNotification.fulfilled.match(res)) {
          toast.success('Notification added successfully');
          router.push('/admin/notification-list');
        }
      });
    }
  };

  return (
    <div className="">
      <p className="text-[16px] font-[500] mb-2 text-[#000929] mt-8"> Notification Information </p>
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* Title */}
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter Title here"
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-indigo-200"
          />
        </div>

        {/* Notification Link */}
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Notification Link</label>
          <input
            type="text"
            value={notificationLink}
            onChange={(e) => setNotificationLink(e.target.value)}
            placeholder="Enter Notification Link"
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-indigo-200"
          />
        </div>
      </div>

      {/* Body */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">Body </label>
        <textarea
          maxLength={200}
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className={`w-full border rounded-md px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-indigo-200 ${
            body.length >= 200 ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter Description"
        ></textarea>
        <div
          className={`text-sm text-right mt-1 ${
            body.length >= 200
              ? 'text-red-500'
              : body.length >= 180
                ? 'text-yellow-500'
                : 'text-gray-400'
          }`}
        >
          {body.length}/200
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end items-center w-full gap-6 mt-8 mb-4">
        <button
          className="rounded-[5.6px] w-[213px] text-white text-sm px-6 py-1 bg-[#7065F0] cursor-pointer"
          onClick={handleSave}
        >
          {notificationDetail ? 'Update' : 'Save'}
        </button>
        <button
          className="rounded-[5.6px] w-[213px] text-[#DC362E] text-sm px-6 py-1 bg-red-100 border border-[#DC362E] cursor-pointer"
          onClick={() => router.push('/admin/notification-list')}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
