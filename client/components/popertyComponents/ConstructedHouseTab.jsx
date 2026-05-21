'use client';
import React, { useState } from 'react';
import ImageUploadIcon from '@/public/citylogos/imageUpload.svg';
import Image from 'next/image';
import viedoIcon from '@/public/citylogos/ViedoIcon.svg';
import viedoUploadIcon from '@/public/citylogos/viedoUploadIcon.svg';
import AddHouseInformation from './AddHouseInformation';
import ConstructedHouseLinkSite from './ConstructedHouseLinkSite';
import { uploadPropertyAssets } from '@/redux/store/features/admin-property/propertySlice';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { X } from 'lucide-react';

const ConstructedHouseTab = ({ category, setSiteId, siteId, user }) => {
  const [imageUrls, setImageUrls] = useState([]); // Changed to array
  const [videoUrl, setVideoUrl] = useState(null);
  const [assetUploadLoading, setAssetUploadLoading] = useState(false);
  const [videoFile, setVideoFile] = useState(null);
  const [disableViedoBtn, setDisableViedoBtn] = useState(false);
  const [siteName, setSiteName] = useState(null);
  const [siteStatus, setSiteStatus] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [formData, setFormData] = useState({
    propertyName: '',
    category: '',
    price: '',
    squareFoot: '',
    floors: '',
    bathroom: '',
    bedroom: '',
    maxRoom: '',
    facing: '',
    address: '',
    features: [],
  });
  const dispatch = useDispatch();

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setAssetUploadLoading(true);
    
    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        const form = new FormData();
        form.append('image', file);
        
        const result = await dispatch(uploadPropertyAssets(form));
        if (uploadPropertyAssets.fulfilled.match(result)) {
          return result.payload.imageUrl;
        } else {
          throw new Error('Image upload failed');
        }
      });
      
      const newImageUrls = await Promise.all(uploadPromises);
      setImageUrls(prev => [...prev, ...newImageUrls]);
      toast.success('Images uploaded successfully');
    } catch (error) {
      toast.error('Some images failed to upload');
    } finally {
      setAssetUploadLoading(false);
    }
  };

  const handleVideoUpload = async () => {
    if (!videoFile) {
      toast.error('No video selected');
      return;
    }
    
    setDisableViedoBtn(true);
    setAssetUploadLoading(true);

    const form = new FormData();
    form.append('video', videoFile);

    try {
      const result = await dispatch(uploadPropertyAssets(form));
      if (uploadPropertyAssets.fulfilled.match(result)) {
        setVideoUrl(result.payload.videoUrl);
        toast.success('Video uploaded successfully');
        setVideoFile(null);
      } else {
        toast.error('Video upload failed');
      }
    } catch (err) {
      toast.error('Video upload failed');
      console.error('Video upload failed', err);
    } finally {
      setAssetUploadLoading(false);
      setDisableViedoBtn(false);
    }
  };

  const removeImage = (index) => {
    setImageUrls(prev => prev.filter((_, i) => i !== index));
    toast.success('Image removed');
  };

  // Check if form has enough data to show preview
  const isFormComplete = () => {
    return (
      formData.propertyName &&
      formData.category &&
      formData.price &&
      formData.squareFoot &&
      formData.floors &&
      formData.bathroom &&
      formData.bedroom
    );
  };

  return (
    <div className="min-h-screen bg-white text-black rounded-[34px]">
      <div className="flex justify-between items-center mb-3">
        <span className="text-[#000929] text-[16px] font-medium leading-none tracking-[-0.16px]">
          Add House photos
        </span>
      </div>

      <div className={`grid grid-cols-1 gap-6 mt-3 ${showPreview ? 'lg:grid-cols-3' : ''}`}>
        {/* Left Side - Upload Image and Video */}
        <div className={`space-y-6 ${showPreview ? 'lg:col-span-2' : ''}`}>
          <div className="border-2 border-dashed border-[#CBCBCB] bg-[#F7F7F7] rounded-xl flex flex-col items-center justify-center h-[370px] p-6 text-center cursor-pointer">
            <input
              type="file"
              accept="image/png, image/jpeg, image/gif"
              className="hidden"
              id="imageUpload"
              required
              onChange={handleImageUpload}
              multiple // Allow multiple file selection
            />
            <label htmlFor="imageUpload" className="cursor-pointer">
              <div className="w-full flex justify-center pb-[21px]">
                <Image src={ImageUploadIcon} alt="ImageUploadIcon" />
              </div>
              <p className="text-2xl font-medium pb-[8px]">
                Drop your images here, or <span className="text-[#7065F0]">click to browse</span>
              </p>
              <p className="text-xs text-gray-500">
                1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
              </p>
            </label>
          </div>

          {/* Image Previews */}
          {imageUrls.length > 0 && (
            <div className="mt-4">
              <h3 className="text-[#000929] font-medium text-[16px] mb-2">Uploaded Images</h3>
              <div className="flex flex-wrap gap-4">
                {imageUrls.map((url, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={url}
                      
                      alt={`House image ${index + 1}`}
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

          {/* Upload Video */}
          <div className="mt-11">
            <label className="text-[#000929] text-[16px] font-medium pb-[6px] mb-2">
              Add Video (Mp4)
            </label>
            <div className="flex gap-2 w-full">
              <div className="relative w-[70%]">
                <input
                  type="file"
                  accept="video/mp4"
                  onChange={(e) => setVideoFile(e.target.files[0])}
                  className="border pl-10 border-gray-300 rounded-md px-4 py-[10px] text-sm w-full"
                />
                <span className="absolute left-3.5 bottom-[16px]">
                  <Image src={viedoIcon} alt="ViedoIcon" />
                </span>
                <span className="absolute right-0 rounded-tr-md rounded-br-md overflow-hidden h-full">
                  <Image src={viedoUploadIcon} alt="viedoUploadIcon" height={40} width={40} />
                </span>
              </div>
              <button
                className="text-[#7065F0] px-8 py-2 cursor-pointer rounded-md text-sm border border-[#7065F0] bg-[#F1F0FE] ml-3 disabled:opacity-50"
                disabled={disableViedoBtn || assetUploadLoading}
                onClick={handleVideoUpload}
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

      {/* Link with site */}
      <ConstructedHouseLinkSite
        setSiteId={setSiteId}
        siteStatus={siteStatus}
        setSiteName={setSiteName}
        setSiteStatus={setSiteStatus}
      />

      {/* House information - pass formData and setFormData */}
      <AddHouseInformation
        siteId={siteId}
        siteName={siteName}
        videoUrl={videoUrl}
        imageUrls={imageUrls} // Changed to array
        siteStatus={siteStatus}
        category={category}
        formData={formData}
        setFormData={setFormData}
        user={user}
      />
    </div>
  );
};

export default ConstructedHouseTab;