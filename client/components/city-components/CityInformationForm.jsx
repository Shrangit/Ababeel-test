'use client';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronDown, X } from 'lucide-react'; // Added X icon for removal
import { FiPlusCircle } from 'react-icons/fi';
import * as FaIcons from 'react-icons/fa';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import AddcityFeaturesIcon from '@/public/citylogos/addCityFeaturesIcon.svg';
import CityDropdown from './CityDropdown';
import { useRouter } from 'next/navigation';
import { addCity, updateCity } from '@/redux/store/features/city/citySlices';
import { fetchAllCities } from '@/redux/store/features/allCities/allCities';
import { getCurrentUser } from '@/utils/permissions';

const CityInformationForm = ({ imageUrls, videoUrl, onFormDataChange, singleCity, cityId }) => {
  const [features, setFeatures] = useState([]);
  const [featureInput, setFeatureInput] = useState('');
  const [selectedTier, setSelectedTier] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [iconPopupOpen, setIconPopupOpen] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [iconSearch, setIconSearch] = useState('');
  const [openUpward, setOpenUpward] = useState(false);
  const [description, setDescription] = useState('');
  const [cityName, setCityName] = useState('');

  const dispatch = useDispatch();
  const iconButtonRef = useRef(null);
  const popupRef = useRef(null);
  const router = useRouter();
  const [placeholder, setPlaceholder] = useState('Enter Feature of City');

  const tiers = ['Tier 1', 'Tier 2', 'Tier 3', 'Tier 4'];

  useEffect(() => {
    if (cityId && singleCity) {
      setCityName(singleCity?.name || '');
      setSelectedTier(singleCity?.category || '');
      setDescription(singleCity?.description || '');

      // Map features: convert { text, icon: { name: "FaAdjust" } }
      // back into usable feature objects with React components
      const mappedFeatures = (singleCity?.features || []).map((f) => {
        const IconComponent = FaIcons[f.icon?.name] || FiPlusCircle;
        return {
          text: f.text,
          icon: { name: f.icon?.name, icon: IconComponent },
        };
      });
      setFeatures(mappedFeatures);
    }
  }, [cityId, singleCity]);

  const iconKeys = Object.keys(FaIcons).filter((name) =>
    name.toLowerCase().includes(iconSearch.toLowerCase())
  );

  // Create a stable reference for the form data
  const formDataRef = useRef({
    cityName,
    category: selectedTier,
    description,
    features,
  });

  // placeholder
  useEffect(() => {
    const checkMobile = () => {
      if (window.matchMedia('(max-width: 640px)').matches) {
        
        setPlaceholder('Enter Feature');
      } else {
        setPlaceholder('Enter Feature of City');
      }
    };

    checkMobile(); // initial load
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Update the ref whenever form data changes
  useEffect(() => {
    formDataRef.current = {
      cityName,
      category: selectedTier,
      description,
      features,
    };

    // Debounce the parent update
    const timeoutId = setTimeout(() => {
      onFormDataChange?.(formDataRef.current);
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [cityName, selectedTier, description, features, onFormDataChange]);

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

  // Handle city change from dropdown
  const handleCityChange = (cityData) => {
    if (typeof cityData === 'string') {
      // If it's just a string (from dropdown selection)
      setCityName(cityData);
    } else if (cityData && typeof cityData === 'object') {
      // If it's a city object with city_name or name
      const name = cityData.city_name || cityData.name || '';
      setCityName(name);
    }
  };

  const handleSubmit = async () => {
    // Validation
    if (!cityName.trim()) {
      return toast.error('Please select a city');
    }
    if (!selectedTier.trim() || selectedTier === 'Select City Category') {
      return toast.error('Please select city category');
    }
    if (!description.trim()) {
      return toast.error('Please enter city description');
    }
    if (features.length === 0) {
      return toast.error('Please add at least one feature');
    }

    // Prepare the data for API
    const formData = {
      name: cityName,
      category: selectedTier,
      description,
      features: features.map((feature) => ({
        text: feature.text,
        icon: { name: feature.icon.name },
      })),
      created_by: loginUser?.id,
      image_urls: imageUrls, // Make sure this is plural
      video_url: videoUrl,
    };

    console.log(formData);

    let result;

    if (cityId) {
      // Update existing city - use the original city_id
      const updateData = {
        city_id: parseInt(cityId),
        ...formData,
      };
      result = await dispatch(updateCity(updateData));
    } else {
      // Create new city
      result = await dispatch(addCity(formData));
    }

    if (result.type.endsWith('/fulfilled')) {
      const message = cityId ? 'City updated successfully' : 'City added successfully';
      toast.success(message);
      router.push('/admin/city-list');
    } else {
      const message = cityId ? 'Failed to update city' : 'Failed to add city';
      toast.error(message);
    }
  };

  const { cities } = useSelector((state) => state.allcities);

  // get all cities
  useEffect(() => {
    dispatch(fetchAllCities());
  }, []);

  return (
    <div className="mt-8 space-y-4 relative">
      <h2 className="text-[#000929] font-medium text-[16px]">Add City Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CityDropdown
          cityList={cities}
          setCityName={setCityName}
          onChange={handleCityChange}
          singleCity={singleCity}
          cityId={cityId}
          readOnly={!!cityId} // Make dropdown read-only when editing
        />

        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">City Category</label>
          <div className="relative w-full">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white"
            >
              {selectedTier || 'Select City Category'}
              <span
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'}`}
              >
                <ChevronDown size={20} />
              </span>
            </button>
            {isOpen && (
              <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto">
                {tiers.map((tier, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedTier(tier);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-b ${selectedTier === tier ? 'bg-gray-100' : ''}`}
                  >
                    {tier}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div>
        <label className="text-sm text-[#818181] font-medium mb-1 block">City Description</label>
        <textarea
          placeholder="Enter city description"
          className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm h-32 resize-none"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="w-[70%] relative">
        <label className="text-sm text-[#818181] font-medium mb-1 block">
          Additional Features (Optional)
        </label>
        <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            value={featureInput}
            onChange={(e) => setFeatureInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddFeature()}
            placeholder={placeholder}
            className="flex-1 border pl-[44px] pr-20 border-gray-300 rounded-md px-4 py-2 text-sm"
          />
          <button
            ref={iconButtonRef}
            type="button"
            onClick={() => setIconPopupOpen(true)}
            className="absolute right-4 text-[#7065F0] text-sm font-medium underline top-2"
          >
            Add Icon
          </button>

          {/* Show selected icon or default image */}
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
          className="rounded-[5.6px] w-[50%] text-white text-sm px-6 py-1 bg-[#7065F0] cursor-pointer"
        >
          {cityId ? 'Update City' : 'Add City'}
        </button>
        <button
          className="rounded-[5.6px] w-[50%] text-[#DC362E] text-sm px-6 py-1 bg-red-100 border border-[#DC362E]"
          onClick={() => window.history.back()}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default CityInformationForm;