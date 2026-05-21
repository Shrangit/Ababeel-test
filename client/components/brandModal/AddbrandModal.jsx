
'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  addBrand,
  fetchBrands,
  updateBrand,
  uploadBrandImage,
} from '@/redux/store/features/brands/brandSlice';
import { X, Upload, ChevronDown } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';

const AddBrandModal = ({ isOpen, onClose, disabled, itemNames, brandToEdit, brandId}) => {
  if (!isOpen) return null;

  const [preview, setPreview] = useState(null);
  const [selected, setSelected] = useState('Painting');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [assetUploadLoading, setAssetUploadLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
  const [dropUp, setDropUp] = useState(false);
  const buttonRef = useRef(null);
  const [brandName, setBrandName] = useState('');
  const dispatch = useDispatch();

  // const handleFileChange = (e) => {
  //   const file = e.target.files[0];
  //   console.log(file)
  //   if (file) {
  //     setPreview(URL.createObjectURL(file));
  //   }
  // };

  useEffect(() => {
    if (brandToEdit) {
      setBrandName(brandToEdit.brand_name);
      setImageUrl(brandToEdit.image_url);
      setSelected(brandToEdit.link_item);
      if (brandToEdit.image_url) {
        setPreview(brandToEdit.image_url);
      }
    } else {
      // Reset form for new brand
      setBrandName('');
      setImageUrl('');
      setSelected(itemNames[0] || '');
      setPreview(null);
    }
  }, [brandToEdit, itemNames]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    }

    if (!file) return;
    if (assetUploadLoading) {
      toast.warning('Please wait logo uploads....');
    }

    const data = new FormData();
    data.append('image', file);

    const result = await dispatch(uploadBrandImage(data));

    if (uploadBrandImage.fulfilled.match(result)) {
      console.log('logo image result -> ', result);
      setImageUrl(result.payload);
      setAssetUploadLoading(false);
      toast.success('Logo uploaded successfully');
    } else {
      toast.error('Logo upload failed');
    }
  };

  const handleSelect = (item) => {
    setSelected(item);
    setIsDropdownOpen(false);
  };

  const toggleDropdown = () => {
    if (disabled) return;

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;

      // If not enough space below but enough space above → open upwards
      if (spaceBelow < 150 && spaceAbove > spaceBelow) {
        setDropUp(true);
      } else {
        setDropUp(false);
      }
    }

    setIsDropdownOpen((prev) => !prev);
  };

  // add new brand
  const handleAddBrand = () => {
    const payload = {
      brand_name: brandName,
      image_url: imageUrl,
      link_item: selected,
    };

    if (brandToEdit) {
      // Update existing brand
      payload.brand_id = brandToEdit.brand_id;
      dispatch(updateBrand( {id:brandId,payload}))
        .unwrap()
        .then(() => {
          toast.success('Brand updated successfully');
          onClose();
        })
        .catch((err) => {
          toast.error(err?.message || 'Failed to update brand');
        });
    } else {
      // Add new brand
      dispatch(addBrand(payload))
        .unwrap()
        .then(() => {
          toast.success('Brand added successfully');
          onClose();
        })
        .catch((err) => {
          toast.error(err?.message || 'Failed to add brand');
        });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-[6.61px] w-full max-w-md p-6 relative">
        {/* Close Icon */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 cursor-pointer">
          <X size={20} />
        </button>

        {/* Brand Name Input */}
        <h2 className="text-[20px] font-medium mb-2">Brand Name</h2>
        <input
          type="text"
          placeholder="Enter Category Title"
          value={brandName}
          onChange={(e) => setBrandName(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm mb-4 focus:outline-none focus:ring-0"
        />

        {/* Brand Logo Upload */}
        <div className="mb-6">
          <label className="block text-[20px] font-medium mb-2 text-gray-700">Brand Logo</label>
          <div className="flex items-center gap-4">
            <label className="w-[56px] h-[56px] border border-dashed border-gray-300 rounded-md flex items-center justify-center cursor-pointer relative">
              <Upload className="w-6 h-6 text-gray-400" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </label>

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-[56px] h-[56px] object-cover rounded-md border border-gray-300"
              />
            )}
          </div>
        </div>

        {/* Dropdown */}
        <div className="mb-6 relative">
          <label className="block text-[20px] font-medium mb-2 text-gray-700">Link Items</label>

          <button
            ref={buttonRef}
            type="button"
            disabled={disabled}
            onClick={toggleDropdown}
            className={`w-full px-3 py-2 text-left border rounded-md text-sm flex items-center justify-between transition ${
              disabled
                ? 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
            }`}
          >
            {selected}
            <ChevronDown className="w-4 h-4 ml-2" />
          </button>

          {isDropdownOpen && !disabled && (
            <ul
              className={`absolute z-10 w-full bg-white border border-gray-200 rounded-md shadow-md text-sm max-h-[200px] overflow-auto ${
                dropUp ? 'bottom-full mb-1' : 'top-full mt-1'
              }`}
            >
              {itemNames?.map((item) => (
                <li
                  key={item}
                  onClick={() => handleSelect(item)}
                  className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            className="w-[120px] cursor-pointer py-2 text-sm font-medium text-white bg-[#7C5CFC] rounded-md hover:bg-[#6b4de0] transition"
            onClick={handleAddBrand}
          >
            {brandToEdit ? 'Update' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddBrandModal;
