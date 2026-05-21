'use client';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronDown, X } from 'lucide-react';
import * as FaIcons from 'react-icons/fa';
import { toast } from 'sonner';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import AddcityFeaturesIcon from '@/public/citylogos/addCityFeaturesIcon.svg';
import { createLocality, updateLocality } from '@/redux/store/features/locality/localitySlice';
import { getCurrentUser } from '@/utils/permissions';

const LocalityInformation = ({
  formData,
  setFormData,
  onFormDataChange,
  imageUrls,
  videoUrl,
  selectedCityId,
  singleLocality,
  localityId,
}) => {
  const [features, setFeatures] = useState([]);
  const [featureInput, setFeatureInput] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [iconPopupOpen, setIconPopupOpen] = useState(false);
  const [iconSearch, setIconSearch] = useState('');
  const [openUpward, setOpenUpward] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState('');
  const [minPrice, setMinPrice] = useState('');

  const dispatch = useDispatch();
  const router = useRouter();
  const iconButtonRef = useRef(null);
  const popupRef = useRef(null);

  // console.log('single locality detail in information', singleLocality);
  const [placeholder, setPlaceholder] = useState('Enter Feature of City');

  useEffect(() => {
    const checkMobile = () => {
      if (window.matchMedia('(max-width: 640px)').matches) {
        setPlaceholder('Enter Feature');
      } else {
        setPlaceholder('Enter Feature of Locality.');
      }
    };

    checkMobile(); // initial load
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (singleLocality && localityId) {
      setFormData((prev) => ({
        ...prev,
        localityName: singleLocality?.name || '',
        category: singleLocality?.category || '',
        description: singleLocality?.description || '',
      }));

      setMinPrice(singleLocality?.min_price || '');
      setMaxPrice(singleLocality?.max_price || '');

      // 👇 initialize features properly
      const featuresWithIcons =
        singleLocality.features?.map((f) => {
          const IconComponent = f.icon?.name ? FaIcons[f.icon.name] : null;
          return {
            text: f.text,
            icon: {
              name: f.icon?.name,
              icon: IconComponent,
            },
          };
        }) || [];

      setFeatures(featuresWithIcons);
    }
  }, [singleLocality, localityId]);

  const tiers = [
    'Residential',
    'Commercial',
    'Industrial',
    'Infrastructure',
    'Institutional',
    'Recreational / Hospitality',
  ];
  const iconKeys = Object.keys(FaIcons).filter((name) =>
    name.toLowerCase().includes(iconSearch.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target) &&
        !iconButtonRef.current.contains(e.target)
      ) {
        setIconPopupOpen(false);
      }
    };

    if (iconPopupOpen) {
      const rect = iconButtonRef.current.getBoundingClientRect();
      setOpenUpward(window.innerHeight - rect.bottom < 300);
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [iconPopupOpen]);

  const handleAddFeature = useCallback(() => {
    if (features.length >= 5) return toast.error('Max 5 features allowed');
    if (!featureInput.trim()) return toast.error('Feature text is required');
    if (!selectedIcon) return toast.error('Please select an icon to add feature');

    const newFeature = {
      text: featureInput.trim(),
      icon: selectedIcon,
    };

    setFeatures((prev) => [...prev, newFeature]);
    setFeatureInput('');
    setSelectedIcon(null);
    setIconSearch('');
    setIconPopupOpen(false);
  }, [features, featureInput, selectedIcon]);

  const removeFeature = (index) => {
    const newFeatures = [...features];
    newFeatures.splice(index, 1);
    setFeatures(newFeatures);
  };

  // get current login user
  const loginUser = getCurrentUser();

  const handleSubmit = async () => {
    const payload = {
      name: formData.localityName,
      category: formData.category,
      description: formData.description,
      features,
      image_urls: imageUrls,
      video_url: videoUrl,
      city_name: formData.city_name,
      zipcode: formData.zip_code,
      city_id: singleLocality?.city_id || parseInt(selectedCityId),
      min_price: minPrice,
      max_price: maxPrice,
      created_by: loginUser?.id,
    };

    // If updating, include locality_id
    if (localityId) {
      payload.locality_id = parseInt(localityId);
    }

    console.log('payload', payload);

    try {
      let result;

      if (localityId) {
        // 🔥 UPDATE LOCALITY
        result = await dispatch(updateLocality(payload));
        if (updateLocality.fulfilled.match(result)) {
          toast.success('Locality updated successfully');
          router.push('/admin/locality-list');
        } else {
          toast.error('Failed to update locality');
        }
      } else {
        // 🆕 CREATE LOCALITY
        result = await dispatch(createLocality(payload));
        if (createLocality.fulfilled.match(result)) {
          toast.success('Locality added successfully');
          router.push('/admin/locality-list');
        } else {
          toast.error('Failed to add locality');
        }
      }
    } catch (err) {
      toast.error(localityId ? 'Failed to update locality' : 'Failed to add locality');
      console.error('Locality submit failed', err);
    }
  };

  return (
    <div className="mt-8 space-y-4">
      <h2 className="text-[#000929] font-medium text-[16px] -tracking-[1%]">
        Add Locality Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Locality Name</label>
          <input
            type="text"
            value={formData.localityName}
            onChange={(e) => onFormDataChange({ ...formData, localityName: e.target.value })}
            placeholder="Search Locality Name"
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">
            Locality Categories
          </label>
          <div className="relative w-full">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white"
            >
              {formData.category || 'Select Locality Category'}
              <span
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
                  isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
                }`}
              >
                <ChevronDown size={20} />
              </span>
            </button>
            {isOpen && (
              <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto cursor-pointer">
                {tiers.map((tier, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      onFormDataChange({ ...formData, category: tier });
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-b ${
                      formData.category === tier ? 'bg-gray-100' : ''
                    }`}
                  >
                    {tier}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">
            Price Range (Per Square Fit)
          </label>
          <div className="flex items-center gap-2 w-full">
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-1/2 p-[6.5px] pl-4 border-1 border-[#D0D5DD] rounded-md"
              placeholder="Min"
              min={0}
              required
            />
            <span className="text-[#818181]">-</span>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-1/2 p-[6.5px] pl-4 border-1 border-[#D0D5DD] rounded-md"
              placeholder="Max"
              min={0}
              required
            />
          </div>
        </div> */}

        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">
            Price Range (Per Square Feet)
          </label>
          <div className="flex items-center gap-2 w-full">
            <input
              type="number"
              value={minPrice}
              onChange={(e) => {
                const value = e.target.value;
                // Prevent negative numbers
                if (value === '' || (parseFloat(value) >= 0 && !isNaN(parseFloat(value)))) {
                  setMinPrice(value);
                }
              }}
              onKeyDown={(e) => {
                // Prevent minus sign and 'e' character typing
                if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                  e.preventDefault();
                }
              }}
              className={`w-1/2 p-[6.5px] pl-4 border-1 rounded-md ${
                minPrice && maxPrice && parseFloat(minPrice) > parseFloat(maxPrice)
                  ? 'border-red-500'
                  : 'border-[#D0D5DD]'
              }`}
              placeholder="Min"
              min={0}
              required
            />
            <span className="text-[#818181]">-</span>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => {
                const value = e.target.value;
                // Prevent negative numbers
                if (value === '' || (parseFloat(value) >= 0 && !isNaN(parseFloat(value)))) {
                  setMaxPrice(value);
                }
              }}
              onKeyDown={(e) => {
                // Prevent minus sign and 'e' character typing
                if (e.key === '-' || e.key === 'e' || e.key === 'E') {
                  e.preventDefault();
                }
              }}
              className={`w-1/2 p-[6.5px] pl-4 border-1 rounded-md ${
                minPrice && maxPrice && parseFloat(minPrice) > parseFloat(maxPrice)
                  ? 'border-red-500'
                  : 'border-[#D0D5DD]'
              }`}
              placeholder="Max"
              min={0}
              required
            />
          </div>
          {minPrice && maxPrice && parseFloat(minPrice) > parseFloat(maxPrice) && (
            <p className="text-red-500 text-xs mt-1">Min price cannot be greater than max price</p>
          )}
        </div>
      </div>

      <div>
        <label className="text-sm text-[#818181] font-medium mb-1 block">
          Locality Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => onFormDataChange({ ...formData, description: e.target.value })}
          placeholder="Enter Description of Your Property"
          className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm h-32 resize-none focus:outline-none"
        />
      </div>

      <div className="w-[70%] relative">
        <label className="text-sm text-[#818181] font-medium mb-1 block">
          Additional Features (6) (Optional)
        </label>
        <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddFeature()}
            placeholder={placeholder}
            className="flex-1 border pl-[44px] pr-20 border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none"
          />
          <button
            ref={iconButtonRef}
            type="button"
            onClick={() => setIconPopupOpen(true)}
            className="text-[#7065F0] text-sm font-medium underline absolute right-4 top-2"
          >
            Add Icon
          </button>
          <div className="absolute left-4 bottom-2.5">
            {selectedIcon ? (
              <selectedIcon.icon className="text-[#7065F0] text-lg" />
            ) : (
              <Image src={AddcityFeaturesIcon} alt="addCityFeaturesIcon" width={20} height={20} />
            )}
          </div>
        </div>

        {iconPopupOpen && (
          <div
            ref={popupRef}
            className={`absolute z-50 w-[350px] max-h-[350px] overflow-y-auto bg-white border border-gray-300 shadow-md p-4 rounded-lg ${
              openUpward ? 'bottom-full mb-2' : 'mt-2'
            }`}
          >
            <input
              type="text"
              placeholder="Search icons..."
              value={iconSearch}
              onChange={(e) => setIconSearch(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm w-full mb-3"
            />
            <div className="grid grid-cols-5 gap-3">
              {iconKeys.slice(0, 40).map((name) => {
                const IconComponent = FaIcons[name];
                return (
                  <div
                    key={name}
                    className="cursor-pointer p-2 rounded hover:bg-[#F1F0FE] flex justify-center"
                    onClick={() => {
                      setSelectedIcon({ name, icon: IconComponent });
                      setIconPopupOpen(false);
                    }}
                  >
                    <IconComponent className="text-[#7065F0] text-lg" />
                  </div>
                );
              })}
              {iconKeys.length === 0 && (
                <p className="text-center col-span-5 text-xs text-gray-400">No icons found.</p>
              )}
            </div>
          </div>
        )}

        <ul className="mt-5 space-y-[4px] text-sm text-[#000929]">
          {features.map((feature, index) => {
            const Icon = feature.icon?.icon || FiPlusCircle;
            return (
              <li key={index} className="flex items-center justify-between gap-2 group">
                <div className="flex items-center gap-2">
                  <Icon className="text-[#7065F0] text-lg" />
                  {feature.text}
                </div>
                <button
                  onClick={() => removeFeature(index)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X size={16} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-[32px] mt-6 mb-[34px] w-[456px]">
        <button
          onClick={handleSubmit}
          className="rounded-[5.6px] w-[50%] text-white text-sm px-6 py-1 bg-[#7065F0]
          cursor-pointer"
        >
          {localityId ? 'Update Locality' : 'Add Locality'}
        </button>
        <button
          onClick={() => window.history.back()}
          className="rounded-[5.6px] w-[50%] text-[#DC362E] text-sm px-6 py-1 bg-red-100 border border-[#DC362E]"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default LocalityInformation;
