'use client';
import React, { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
import VideoIcon from '@/public/citylogos/ViedoIcon.svg';
import VideoUploadIcon from '@/public/citylogos/viedoUploadIcon.svg';
import CityInformationForm from '@/components/city-components/CityInformationForm';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { X } from 'lucide-react';

import {
  clearCityState,
  getCityDetail,
  uploadAssets,
} from '@/redux/store/features/city/citySlices';
import { useSearchParams } from 'next/navigation';

const Page = () => {
  const [videoFile, setVideoFile] = useState(null);
  const [assetUploadLoading, setAssetUploadLoading] = useState(false);
  const [imageUrls, setImageUrls] = useState([]);
  const [videoUrl, setVideoUrl] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [disableViedoBtn, setDisableViedoBtn] = useState(false);
  const [cityId, setCityId] = useState(null);
  const [formData, setFormData] = useState({
    cityName: '',
    category: '',
    description: '',
    features: [],
  });
  const fileInputRef = useRef(null);

  const dispatch = useDispatch();
  const searchParams = useSearchParams();

  const { singleCity } = useSelector((state) => state.city);

  useEffect(() => {
    if (cityId && singleCity) {
      // Initialize with existing images
      if (singleCity.image_urls && Array.isArray(singleCity.image_urls)) {
        setImageUrls(singleCity.image_urls);
      } else if (singleCity.image_url) {
        setImageUrls([singleCity.image_url]);
      }
      if (singleCity.video_url) setVideoUrl(singleCity.video_url);
    }
  }, [cityId, singleCity]);

  useEffect(() => {
    const id = searchParams.get('city_id');
    if (id) {
      dispatch(getCityDetail(id));
      setCityId(id);
    } else {
      dispatch(clearCityState());
      setCityId(null);
    }
  }, [searchParams, dispatch]);

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setAssetUploadLoading(true);

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const data = new FormData();
        data.append('image', file);

        const result = await dispatch(uploadAssets(data));
        if (uploadAssets.fulfilled.match(result)) {
          return result.payload.imageUrl;
        } else {
          throw new Error('Image upload failed');
        }
      });

      const newImageUrls = await Promise.all(uploadPromises);
      setImageUrls((prev) => [...prev, ...newImageUrls]);
      toast.success('Images uploaded successfully');
    } catch (error) {
      toast.error('Some images failed to upload');
    } finally {
      setAssetUploadLoading(false);
    }
  };

  const handleVideoUpload = async () => {
    if (!videoFile) return toast.error('No video selected');

    setDisableViedoBtn(true);
    setAssetUploadLoading(true);

    const data = new FormData();
    data.append('video', videoFile);

    try {
      const result = await dispatch(uploadAssets(data));
      if (uploadAssets.fulfilled.match(result)) {
        toast.success('Video uploaded successfully');
        setVideoUrl(result.payload.videoUrl);
      } else {
        toast.error('Video upload failed');
      }
    } finally {
      setAssetUploadLoading(false);
      setDisableViedoBtn(false);
    }
  };

  const removeImage = (index) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== index));
    toast.success('Image removed');
  };

  // Memoize the form data update function
  const handleFormDataChange = useCallback((data) => {
    setFormData((prev) => {
      if (JSON.stringify(prev) !== JSON.stringify(data)) {
        return data;
      }
      return prev;
    });
  }, []);

  return (
    <div className="pt-8 px-5 w-full overflow-x-hidden">
      <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px]">
        <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
          {cityId ? 'Edit City' : 'Add City'}
        </h1>

        <div className="min-h-screen pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[#000929] font-medium text-[16px]">
              {cityId ? 'Edit city photos' : 'Add city photos'}
            </span>
          </div>

          <div className={`w-full`}>
            <div className={`space-y-6 ${showPreview ? 'lg:col-span-2' : ''}`}>
              {/* Image Upload */}
              <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer w-full">
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/gif"
                  className="hidden"
                  id="imageUpload"
                  onChange={handleImageUpload}
                  multiple
                />
                <label htmlFor="imageUpload" className="cursor-pointer w-full">
                  <div className="w-full flex justify-center pb-[21px]">
                    <Image src={ImageUploadIcon} alt="ImageUploadIcon" />
                  </div>
                  <p className="text-2xl font-medium pb-[8px]">
                    Drop your images here, or{' '}
                    <span className="text-[#7065F0]">click to browse</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
                  </p>
                </label>
              </div>

              {/* Image Previews */}
              {imageUrls.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-[#000929] font-medium text-[16px] mb-2">
                    {cityId ? 'Current Images' : 'Uploaded Images'}
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {imageUrls.map((url, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={url}
                          alt={`City image ${index + 1}`}
                          className="w-24 h-24 object-cover rounded-md border"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Video Upload */}
              <div className="mt-11">
                <label className="text-[#000929] text-[16px] font-medium pb-[6px] mb-2">
                  Add Video (Mp4)
                </label>
                <div className="flex gap-2 w-full">
                  {/* <div className="relative w-[70%]">
                    <input
                      type="file"
                      accept="video/mp4"
                      onChange={(e) => setVideoFile(e.target.files[0])}
                      className="border pl-10 border-gray-300 rounded-md px-4 py-[10px] text-sm w-full z-10 "
                    />
                    <span className="absolute left-3.5 bottom-[16px]">
                      <Image src={VideoIcon} alt="VideoIcon" />
                    </span>
                    <span className="absolute right-0 rounded-tr-md rounded-br-md overflow-hidden h-full">
                      <Image src={VideoUploadIcon} alt="VideoUploadIcon" height={40} width={40} />
                    </span>
                  </div> */}
                  <div className="relative w-[70%]">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/mp4"
                      // placeholder='Choose a viedo'
                      onChange={(e) => setVideoFile(e.target.files[0])}
                      className="border pl-10 border-gray-300 rounded-md px-4 py-[10px] text-sm w-full"
                    />

                    {/* Left Icon */}
                    <span className="absolute left-3.5 bottom-[16px]">
                      <Image src={VideoIcon} alt="VideoIcon" />
                    </span>

                    {/* Right Upload Icon (Clickable → opens file picker) */}
                    <span
                      className="absolute right-0 rounded-tr-md rounded-br-md overflow-hidden h-full cursor-pointer"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Image src={VideoUploadIcon} alt="VideoUploadIcon" height={40} width={40} />
                    </span>
                  </div>

                  <button
                    disabled={disableViedoBtn || assetUploadLoading}
                    onClick={handleVideoUpload}
                    className="text-[#7065F0] px-8 py-2 cursor-pointer rounded-md text-sm border border-[#7065F0] bg-[#F1F0FE] ml-3 disabled:opacity-50"
                  >
                    Upload
                  </button>
                </div>

                {/* Video Preview */}
                {videoUrl && (
                  <div className="mt-4">
                    <h3 className="text-[#000929] font-medium text-[16px] mb-2">Video Preview</h3>
                    <div className="relative">
                      <video
                        src={videoUrl}
                        controls
                        className="w-full max-w-md rounded-md border"
                      />
                      <button
                        onClick={() => setVideoUrl(null)}
                        className="absolute -top-2 left-0 bg-red-500 text-white rounded-full p-1 cursor-pointer"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* City Form with asset URLs passed down */}
          <CityInformationForm
            cityId={cityId}
            setFormData={setFormData}
            singleCity={singleCity}
            imageUrls={imageUrls}
            videoUrl={videoUrl}
            onFormDataChange={handleFormDataChange}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;
