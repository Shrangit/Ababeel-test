'use client';
import React, { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
import VideoIcon from '@/public/citylogos/ViedoIcon.svg';
import VideoUploadIcon from '@/public/citylogos/viedoUploadIcon.svg';

import LocalityInformation from '@/components/locality-components/LocalityInformation';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { X } from 'lucide-react';
import {
  clearLocalityState,
  getSingleLocalityDetail,
  uploadLocalityAssets,
} from '@/redux/store/features/locality/localitySlice';
import LocalityCityDropdown from '@/components/locality-components/LocalityCityDropDown';
import { useRouter, useSearchParams } from 'next/navigation';
import { fetchCityIdNameList } from '@/redux/store/features/city/citySlices';

const Page = () => {
  const dispatch = useDispatch();
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const [loadingAssetUpload, setLoadingAssetUpload] = useState(false);
  const [disableViedoBtn, setDisableViedoBtn] = useState(false);
  const [imageUrls, setImageUrls] = useState([]); // Changed to array
  const [showPreview, setShowPreview] = useState(false);
  const [selectedCityId, setSelectedCityId] = useState(null);
  const [localityId, setLocalityId] = useState(null);
  const [formData, setFormData] = useState({
    localityName: '',
    category: '',
    description: '',
    features: [],
    city_name: '',
    zip_code: '',
  });
  const fileInputRef = useRef(null);


  const { singleLocality } = useSelector((state) => state.locality);
  const { cityIdNameList } = useSelector((state) => state.city);

  // get the locality_id from the url if it is there
  const searchParams = useSearchParams();

  useEffect(() => {
    const id = searchParams.get('locality_id');
    if (id) {
      setLocalityId(id);
    } else {
      dispatch(clearLocalityState());
    }
  }, [searchParams]);

  // fetch single locality details
  useEffect(() => {
    if (localityId) {
      dispatch(getSingleLocalityDetail(localityId));
    }
  }, [localityId]);

  // Initialize with existing images when editing
  useEffect(() => {
    if (localityId && singleLocality?.data) {
      // Initialize with existing images
      if (singleLocality.data.image_urls && Array.isArray(singleLocality.data.image_urls)) {
        setImageUrls(singleLocality.data.image_urls);
      } else if (singleLocality.data.image_url) {
        setImageUrls([singleLocality.data.image_url]);
      }
      if (singleLocality.data.video_url) setVideoUrl(singleLocality.data.video_url);
    }
  }, [localityId, singleLocality]);

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setLoadingAssetUpload(true);

    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const form = new FormData();
        form.append('image', file);

        const result = await dispatch(uploadLocalityAssets(form));
        if (uploadLocalityAssets.fulfilled.match(result)) {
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
      setLoadingAssetUpload(false);
    }
  };

  const handleVideoUpload = async () => {
    if (!videoFile) {
      toast.error('No video selected');
      return;
    }

    setDisableViedoBtn(true);
    setLoadingAssetUpload(true);

    const form = new FormData();
    form.append('video', videoFile);

    try {
      const result = await dispatch(uploadLocalityAssets(form));
      if (uploadLocalityAssets.fulfilled.match(result)) {
        setVideoUrl(result.payload.videoUrl);
        toast.success('Video uploaded successfully');
      } else {
        toast.error('Video upload failed');
      }
    } catch (err) {
      toast.error('Video upload failed');
      console.error('Video upload failed', err);
    } finally {
      setLoadingAssetUpload(false);
      setDisableViedoBtn(false);
    }
  };

  const removeImage = (index) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== index));
    toast.success('Image removed');
  };

  const isFormComplete = useCallback(() => {
    return (
      formData.localityName &&
      formData.category &&
      formData.description &&
      formData.features.length > 0 &&
      formData.city_name &&
      formData.zip_code
    );
  }, [formData]);

  // fetch city list with id and name.
  useEffect(() => {
    dispatch(fetchCityIdNameList());
  }, [dispatch]);

  // patch the values if singleLocality details is there
  useEffect(() => {
    if (singleLocality && localityId) {
      setFormData((prev) => ({
        ...prev,
        zip_code: singleLocality?.data?.zipcode || '',
      }));
    }
  }, [singleLocality, localityId]);

  return (
    <div className="pl-8 pr-4 pt-8 w-full overflow-x-hidden">
      <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px]">
        <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3 ">
          {localityId ? 'Edit Locality' : 'Add Locality'}
        </h1>

        <div className="min-h-screen pr-4 p-4 pl-4 md:p-2 md:pl-8 md:pr-7 bg-white text-black rounded-[34px]">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[#000929] font-medium text-[16px]">
              {localityId ? 'Edit locality photos' : 'Add locality photos'}
            </span>
          </div>

          <div className={`grid grid-cols-1 gap-6 mt-3 ${showPreview ? 'lg:grid-cols-3' : ''}`}>
            <div className={`space-y-6 ${showPreview ? 'lg:col-span-2' : ''}`}>
              {/* Image Upload */}
              <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer">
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
                    {localityId ? 'Current Images' : 'Uploaded Images'}
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {imageUrls.map((url, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={url}
                          alt={`Locality image ${index + 1}`}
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
                      className="border pl-10 border-gray-300 rounded-md px-4 py-[10px] text-sm w-full"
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
                    disabled={disableViedoBtn || loadingAssetUpload}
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
                        className="absolute -top-2 left-0 bg-red-500 text-white rounded-full p-1"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="w-full mt-5">
            <h1 className="text-xl font-semibold text-[#00093C] md:mb-3 md:mt-1 mt-6 mb-4">
              Link City
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LocalityCityDropdown
                setSelectedCityId={setSelectedCityId}
                singleLocality={singleLocality?.data}
                cityList={cityIdNameList}
                formData={formData}
                setFormData={setFormData}
              />
              <div className="flex flex-col">
                <label className="text-sm text-gray-600 mb-1">Zip Code</label>
                <input
                  type="number"
                  placeholder="0000"
                  value={formData.zip_code}
                  onChange={(e) => setFormData({ ...formData, zip_code: e.target.value })}
                  className="w-full border border-gray-300 rounded-md py-2 px-4 text-sm text-gray-800"
                />
              </div>
            </div>
          </div>

          <LocalityInformation
            selectedCityId={selectedCityId}
            setFormData={setFormData}
            localityId={localityId}
            singleLocality={singleLocality?.data}
            formData={formData}
            onFormDataChange={setFormData}
            imageUrls={imageUrls} // Changed to array
            videoUrl={videoUrl}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;
