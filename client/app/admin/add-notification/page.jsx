'use client';
import React, { useEffect, useState } from 'react';
import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
import Image from 'next/image';
import { X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import NotificationInformation from '@/components/notification/NotificationInformation';
import {
  getNotificationById,
  uploadAssets,
} from '@/redux/store/features/notification/notificationSlice';
import { useSearchParams } from 'next/navigation';

const Page = () => {
  const [imageUrl, setImageUrl] = useState('');
  const [assetUploadLoading, setAssetUploadLoading] = useState(false);
  const [notificationId, setNotificationId] = useState(null);
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const { notificationDetail } = useSelector((state) => state.notification);

  useEffect(() => {
    const id = searchParams.get('notification_id');
    if (id) {
      dispatch(getNotificationById(id));
      setNotificationId(id);
    } else {
      setNotificationId(null);
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    if (notificationId && notificationDetail) {
      // Initialize with existing image
      if (notificationDetail.image_url) {
        setImageUrl(notificationDetail?.image_url);
      }
    }
  }, [notificationId, notificationDetail]);

  const handleImageUpload = async (e) => {
   const file = e.target.files[0];
  if (!file) return;
  
  setAssetUploadLoading(true);
  
  try {
    const data = new FormData();
    data.append('image', file);
    
    // Use Sonner's promise API for automatic loading state
    await toast.promise(
      dispatch(uploadAssets(data)).then((result) => {
        if (uploadAssets.fulfilled.match(result)) {
          setImageUrl(result.payload.imageUrl);
          return result;
        } else {
          throw new Error('Upload failed');
        }
      }),
      {
        loading: 'Uploading image, please wait...',
        success: 'Image uploaded successfully',
        error: 'Image upload failed',
      }
    );
    } catch (error) {
      toast.error('Image upload failed');
    } finally {
      setAssetUploadLoading(false);
    }
  };

  const removeImage = () => {
    setImageUrl('');
    toast.success('Image removed');
  };

  return (
    <div className="py-8 pl-4 pr-4 w-full overflow-x-hidden">
      <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px] ">
        <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
          {notificationId ? 'Edit Notification' : 'Create Notification'}
        </h1>

        <div className="min-h-screen pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[#000929] font-medium text-[16px]">
              {notificationId ? 'Edit notification image' : 'Add notification image'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 mt-3">
            <div className="space-y-6">
              {/* Image Upload */}
              <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer">
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/gif"
                  className="hidden"
                  id="imageUpload"
                  onChange={handleImageUpload}
                  disabled={assetUploadLoading}
                />
                <label htmlFor="imageUpload" className="cursor-pointer w-full">
                  <div className="w-full flex justify-center pb-[21px]">
                    <Image src={ImageUploadIcon} alt="ImageUploadIcon" />
                  </div>
                  <p className="text-2xl font-medium pb-[8px]">
                    Drop your image here, or <span className="text-[#7065F0]">click to browse</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
                  </p>
                </label>
              </div>

              {/* Image Preview */}
              {imageUrl && (
                <div className="mt-4">
                  <h3 className="text-[#000929] font-medium text-[16px] mb-2">
                    {notificationId ? 'Current Image' : 'Uploaded Image'}
                  </h3>
                  <div className="relative inline-block group">
                    <img
                      src={imageUrl}
                      alt="Notification image"
                      className="w-42 h-42 object-cover rounded-md border"
                    />
                    <button
                      onClick={removeImage}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <NotificationInformation 
            imageUrl={imageUrl} 
            setImageUrl={setImageUrl}
            notificationDetail={notificationDetail} 
            notificationId={notificationId}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;