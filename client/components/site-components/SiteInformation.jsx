'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddcityFeaturesIcon from '@/public/citylogos/addCityFeaturesIcon.svg';
import Image from 'next/image';
import { ChevronDown, X, Check } from 'lucide-react';
import SearchIcon from '@/public/citylogos/search_icon.svg';
import PolicestationIcon from '@/public/siteLogos/police-station.svg';
import HospitalIcon from '@/public/siteLogos/hospital.svg';
import RailwayIcon from '@/public/siteLogos/railway.svg';
import SchoolIcon from '@/public/siteLogos/school.svg';
import SearchBlueIcon from '@/public/siteLogos/gis_search.svg';
import EngineerIcon from '@/public/siteLogos/engineer_icon.svg';
import BlueSearch from '@/public/siteLogos/blueSearch.svg';
import { FiPlusCircle } from 'react-icons/fi';
import * as FaIcons from 'react-icons/fa';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { createSite, editSite } from '@/redux/store/features/sites/siteSlice';
import { useRouter } from 'next/navigation';
import {
  fetchArchitectureEngineers,
  fetchCivilEngineers,
  fetchInteriorDesigners,
  fetchLawyers,
} from '@/redux/store/features/engineers/engineerSlice';

import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { getCurrentUser } from '@/utils/permissions';
const libraries = ['places'];

// Engineer Tags Component
const EngineerTags = ({ engineers, onRemove }) => (
  <div className="flex flex-wrap gap-2 mt-2">
    {engineers.map((eng) => (
      <div
        key={eng.engineer_id}
        className="bg-[#F1F0FE] text-[#7065F0] px-3 py-1 rounded-full flex items-center gap-2 text-sm"
      >
        {eng.engineer_name}
        <button
          type="button"
          onClick={() => onRemove(eng.engineer_id)}
          className="text-[#7065F0] hover:text-red-500"
        >
          <X size={14} />
        </button>
      </div>
    ))}
  </div>
);

const SiteInformation = ({
  imageUrls, // MULTIPLE IMAGES: Changed from imageUrl to imageUrls (array)
  videoUrl,
  localityName,
  selectedSite,
  singleSite,
  siteId,
  onFormSubmit,
}) => {
  const [features, setFeatures] = useState([]);
  const [featureInput, setFeatureInput] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [iconPopupOpen, setIconPopupOpen] = useState(false);
  const [siteDescription, setSiteDescription] = useState('');
  const [iconSearch, setIconSearch] = useState('');
  const iconKeys = Object.keys(FaIcons).filter((name) =>
    name.toLowerCase().includes(iconSearch.toLowerCase())
  );
  const iconButtonRef = useRef(null);
  const popupRef = useRef(null);
  const [openUpward, setOpenUpward] = useState(false);
  const [siteName, setSiteName] = useState('');
  const [policeStationCoords, setPoliceStationCoords] = useState('');
  const [hospitalCoords, setHospitalCoords] = useState('');
  const [schoolCoords, setSchoolCoords] = useState('');
  const [railwayStationCoords, setRailwayStationCoords] = useState('');
  const dispatch = useDispatch();
  const router = useRouter();

  // Multi-select states for engineers
  const [selectedCivil, setSelectedCivil] = useState([]);
  const [civilDropdownOpen, setCivilDropdownOpen] = useState(false);

  const [selectedInterior, setSelectedInterior] = useState([]);
  const [interiorDropdownOpen, setInteriorDropdownOpen] = useState(false);

  const [selectedArchitecture, setSelectedArchitecture] = useState([]);
  const [architectureDropdownOpen, setArchitectureDropdownOpen] = useState(false);

  const [selectedLawyers, setSelectedLawyers] = useState([]);
  const [lawyerDropdownOpen, setLawyerDropdownOpen] = useState(false);

  const [maxPrice, setMaxPrice] = useState('');
  const [minPrice, setMinPrice] = useState('');

  const [openMap, setOpenMap] = useState(false);
  const [places, setPlaces] = useState([]);
  const [mapCenter, setMapCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [currentSetter, setCurrentSetter] = useState(() => () => {});
  const [currentType, setCurrentType] = useState('');

  const [selectedTier, setSelectedTier] = useState('Select Site Category');
  const [isOpen, setIsOpen] = useState(false);

  const categories = ['Constructed House', 'Plot', 'Flat', 'Commercial Shop'];

  const { architectureEngineers, civilEngineers, interiorDesigners, lawyers } = useSelector(
    (state) => state.engineers
  );

  const [placeholder, setPlaceholder] = useState('Enter Feature of City');

  useEffect(() => {
    const checkMobile = () => {
      if (window.matchMedia('(max-width: 640px)').matches) {
        setPlaceholder('Enter Feature');
      } else {
        setPlaceholder('Enter Feature of Site');
      }
    };

    checkMobile(); // initial load
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // In the SiteInformation component
  useEffect(() => {
    if (singleSite && siteId) {
      // Set basic information
      setSiteName(singleSite.name);
      setSelectedTier(singleSite.category);
      setSiteDescription(singleSite.description);

      // set min and max price
      setMaxPrice(singleSite?.max_price || '');
      setMinPrice(singleSite?.min_price || '');

      // Set coordinates
      setPoliceStationCoords(singleSite.police_station_coords);
      setHospitalCoords(singleSite.hospital_coords);
      setSchoolCoords(singleSite.school_coords);
      setRailwayStationCoords(singleSite.railway_station_coords);

      // Process features with icons
      if (singleSite.additional_features && singleSite.additional_features.length > 0) {
        const processedFeatures = singleSite.additional_features.map((feature) => {
          const iconName = feature.icon?.name;
          const IconComponent = FaIcons[iconName] || FiPlusCircle;
          return {
            text: feature.text,
            icon: {
              name: iconName,
              icon: IconComponent,
            },
          };
        });
        setFeatures(processedFeatures);
      }

      // Process team members by specialization
      if (singleSite.team_members && singleSite.team_members.length > 0) {
        const civilEngineers = singleSite.team_members
          .filter((member) => member.specialization === 'Civil')
          .map((member) => ({
            engineer_id: member.member_id,
            engineer_name: member.member_name,
          }));

        const interiorDesigners = singleSite.team_members
          .filter((member) => member.specialization === 'Interior Designer')
          .map((member) => ({
            engineer_id: member.member_id,
            engineer_name: member.member_name,
          }));

        const architects = singleSite.team_members
          .filter((member) => member.specialization === 'Architecture')
          .map((member) => ({
            engineer_id: member.member_id,
            engineer_name: member.member_name,
          }));

        setSelectedCivil(civilEngineers);
        setSelectedInterior(interiorDesigners);
        setSelectedArchitecture(architects);
      }
    }
  }, [singleSite, siteId]);

  // handle outside click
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
      const hasSpaceBelow = window.innerHeight - rect.bottom > 350;
      setOpenUpward(!hasSpaceBelow);

      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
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

  const handleLawyerSelect = (lawyer) => {
    if (!selectedLawyers.find((l) => l.engineer_id === lawyer.engineer_id)) {
      setSelectedLawyers([...selectedLawyers, lawyer]);
    }
    setLawyerDropdownOpen(false);
  };

  const handleLawyerRemove = (engineerId) => {
    setSelectedLawyers(selectedLawyers.filter((lawyer) => lawyer.engineer_id !== engineerId));
  };

  // fetch civil engineer.
  useEffect(() => {
    dispatch(fetchCivilEngineers());
    dispatch(fetchInteriorDesigners());
    dispatch(fetchArchitectureEngineers());
    dispatch(fetchLawyers());
  }, []);

  // Engineer selection handlers
  const handleCivilSelect = (eng) => {
    if (!selectedCivil.find((e) => e.engineer_id === eng.engineer_id)) {
      setSelectedCivil([...selectedCivil, eng]);
    }
    setCivilDropdownOpen(false);
  };

  const handleCivilRemove = (engineerId) => {
    setSelectedCivil(selectedCivil.filter((eng) => eng.engineer_id !== engineerId));
  };

  const handleInteriorSelect = (eng) => {
    if (!selectedInterior.find((e) => e.engineer_id === eng.engineer_id)) {
      setSelectedInterior([...selectedInterior, eng]);
    }
    setInteriorDropdownOpen(false);
  };

  const handleInteriorRemove = (engineerId) => {
    setSelectedInterior(selectedInterior.filter((eng) => eng.engineer_id !== engineerId));
  };

  const handleArchitectureSelect = (eng) => {
    if (!selectedArchitecture.find((e) => e.engineer_id === eng.engineer_id)) {
      setSelectedArchitecture([...selectedArchitecture, eng]);
    }
    setArchitectureDropdownOpen(false);
  };

  const handleArchitectureRemove = (engineerId) => {
    setSelectedArchitecture(selectedArchitecture.filter((eng) => eng.engineer_id !== engineerId));
  };

  // get current login user
  const loginUser = getCurrentUser();

  // MULTIPLE IMAGES: Updated payload with image_urls array
  const payload = {
    ...(singleSite && { site_id: siteId }), // Add site_id only when editing
    locality_id: localityName?.locality_id || 1,
    locality_name: localityName?.name,
    name: siteName,
    category: selectedTier,
    min_price: minPrice,
    max_price: maxPrice,
    created_by: loginUser.id,
    description: siteDescription,
    additional_features: features,
    police_station_coords: policeStationCoords,
    hospital_coords: hospitalCoords,
    school_coords: schoolCoords,
    railway_station_coords: railwayStationCoords,
    status: selectedSite,
    image_urls: imageUrls, // MULTIPLE IMAGES: Changed to array
    video_url: videoUrl || '',
    members_id: [
      ...selectedCivil.map((eng) => eng.engineer_id),
      ...selectedInterior.map((eng) => eng.engineer_id),
      ...selectedArchitecture.map((eng) => eng.engineer_id),
      ...selectedLawyers.map((lawyer) => lawyer.engineer_id),
    ],
  };

  // const handleSubmitSiteData = async () => {
  //   if (!siteName || selectedTier === 'Select Site Category' || !siteDescription) {
  //     toast.error('Please fill all required fields');
  //     return;
  //   }

  //   try {
  //     if (singleSite) {
  //       // Editing existing site
  //       await dispatch(editSite(payload)).unwrap();
  //       toast.success('Site updated successfully!');
  //     } else {
  //       // Creating new site
  //       await dispatch(createSite(payload)).unwrap();
  //       toast.success('Site created successfully!');
  //     }
  //     router.push('/admin/site-list');
  //   } catch (err) {
  //     const errorMsg =
  //       err?.message || err || (singleSite ? 'Failed to update site' : 'Failed to create site');
  //     toast.error(errorMsg);
  //   }
  // };

  const handleSubmitSiteData = async () => {
    if (!siteName || selectedTier === 'Select Site Category' || !siteDescription) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      // Set submitting flag
      if (!singleSite) {
        localStorage.setItem('isSubmitting', 'true');
      }

      if (singleSite) {
        await dispatch(editSite(payload)).unwrap();
        toast.success('Site updated successfully!');
      } else {
        await dispatch(createSite(payload)).unwrap();
        toast.success('Site created successfully!');
        // Clear form data after successful creation
        if (onFormSubmit) {
          onFormSubmit();
        }
        localStorage.removeItem('isSubmitting');
        localStorage.removeItem('siteFormData');
      }
      router.push('/admin/site-list');
    } catch (err) {
      localStorage.removeItem('isSubmitting');
      const errorMsg =
        err?.message || err || (singleSite ? 'Failed to update site' : 'Failed to create site');
      toast.error(errorMsg);
    }
  };

  const handleOpenMap = (type, setCoords) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const userLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setMapCenter(userLocation);
        setOpenMap(true);
        setCurrentSetter(() => setCoords);
        setCurrentType(type);
      });
    } else {
      alert('Geolocation not supported');
    }
  };

  const handleMapLoad = (map) => {
    const service = new google.maps.places.PlacesService(map);
    const request = {
      location: mapCenter,
      radius: 3000,
      type: currentType,
    };

    service.nearbySearch(request, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK && results && results.length > 0) {
        setPlaces(results);
      } else {
        alert('No nearby ' + currentType + ' found.');
      }
    });
  };

  const handlePlaceSelect = (place) => {
    const coords = `${place.geometry.location.lat()}, ${place.geometry.location.lng()}`;
    currentSetter(coords);
    setOpenMap(false);
  };

  return (
    <div className="mt-8 space-y-4">
      <h2 className="text-[#000929] font-medium text-[16px] -tracking-[1%]">
        Add Site Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Site Name */}
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block ">Site Name</label>
          <div className="relative">
            <input
              type="text"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              placeholder="Search Site Name"
              className=" w-full pl-[44px] border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none"
            />
            <Image src={SearchIcon} alt="SearchIcon" className="absolute top-2.5 left-4" />
          </div>
        </div>

        {/* Site Category */}
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Site Categories</label>
          <div className="relative w-full">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none bg-white"
            >
              {selectedTier}
              <span
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
                  isOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
                }`}
              >
                <ChevronDown size={20} />
              </span>
            </button>
            {isOpen && (
              <ul
                className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-[6px] shadow-lg max-h-60 overflow-y-auto
              cursor-pointer"
              >
                {categories.map((category, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedTier(category);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer border-b ${
                      selectedTier === category ? 'bg-gray-100' : ''
                    }`}
                  >
                    {category}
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
              required
            />
            <span className="text-[#818181]">-</span>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-1/2 p-[6.5px] pl-4 border-1 border-[#D0D5DD] rounded-md"
              placeholder="Max"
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
                // Prevent minus sign typing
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
              min="0"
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
                // Prevent minus sign typing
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
              min="0"
              required
            />
          </div>
          {minPrice && maxPrice && parseFloat(minPrice) > parseFloat(maxPrice) && (
            <p className="text-red-500 text-xs mt-1">Min price cannot be greater than max price</p>
          )}
        </div>
      </div>

      {/* Site Description */}
      <div>
        <label className="text-sm text-[#818181] font-medium mb-1 block">Site Description</label>
        <textarea
          placeholder="Enter Description of Your Property"
          value={siteDescription}
          onChange={(e) => setSiteDescription(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm h-32 resize-none focus:outline-none"
        ></textarea>
      </div>

      {/* Additional Features */}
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
            className="flex-1 border pl-[44px]  pr-20 border-gray-300 rounded-md px-4 py-2 text-sm placeholder:hidden md:placeholder:block"
          />
          <button
            ref={iconButtonRef}
            type="button"
            onClick={() => setIconPopupOpen(true)}
            className="absolute right-4 text-[#7065F0] text-sm font-medium underline md:top-2 top-2"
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

      <div className="mt-8 ">
        <h2 className="text-[#000929] font-medium text-[16px] -tracking-[1%] mb-[12px]">
          Add Site Nearest Points <span className="text-[#A5A5A5]">(Optional)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Police Station */}
          <div>
            <label className="text-sm text-[#818181] font-medium mb-1 block">Police Station</label>
            <div className="relative">
              <input
                type="text"
                value={policeStationCoords}
                onChange={(e) => setPoliceStationCoords(e.target.value)}
                placeholder="Select Nearest Police Station"
                className="w-full border border-gray-300 rounded-md pl-10 pr-10 py-2 text-sm focus:outline-none"
                readOnly
              />
              <span className="absolute left-3 top-2">
                <Image src={PolicestationIcon} alt="police" width={20} height={20} />
              </span>
              <span
                className="absolute right-3 top-2.5 cursor-pointer"
                onClick={() => handleOpenMap('police', setPoliceStationCoords)}
              >
                <Image src={SearchBlueIcon} alt="search" width={20} height={20} />
              </span>
            </div>
          </div>

          {/* Hospital */}
          <div>
            <label className="text-sm text-[#818181] font-medium mb-1 block">Hospital</label>
            <div className="relative">
              <input
                type="text"
                value={hospitalCoords}
                onChange={(e) => setHospitalCoords(e.target.value)}
                placeholder="Select Nearest Hospital"
                className="w-full border border-gray-300 rounded-md pl-10 pr-10 py-2 text-sm focus:outline-none"
                readOnly
              />
              <span className="absolute left-3 top-2">
                <Image src={HospitalIcon} alt="hospital" width={20} height={20} />
              </span>
              <span
                className="absolute right-3 top-2.5 cursor-pointer"
                onClick={() => handleOpenMap('hospital', setHospitalCoords)}
              >
                <Image src={SearchBlueIcon} alt="search" width={20} height={20} />
              </span>
            </div>
          </div>

          {/* School */}
          <div>
            <label className="text-sm text-[#818181] font-medium mb-1 block">School</label>
            <div className="relative">
              <input
                type="text"
                value={schoolCoords}
                onChange={(e) => setSchoolCoords(e.target.value)}
                placeholder="Select Nearest School"
                className="w-full border border-gray-300 rounded-md pl-10 pr-10 py-2 text-sm focus:outline-none"
                readOnly
              />
              <span className="absolute left-3 top-2.5">
                <Image src={SchoolIcon} alt="school" width={20} height={20} />
              </span>
              <span
                className="absolute right-3 top-2.5 cursor-pointer"
                onClick={() => handleOpenMap('school', setSchoolCoords)}
              >
                <Image src={SearchBlueIcon} alt="search" width={20} height={20} />
              </span>
            </div>
          </div>

          {/* Railway Station */}
          <div>
            <label className="text-sm text-[#818181] font-medium mb-1 block">Railway Station</label>
            <div className="relative">
              <input
                type="text"
                value={railwayStationCoords}
                onChange={(e) => setRailwayStationCoords(e.target.value)}
                placeholder="Select Nearest Station"
                className="w-full border border-gray-300 rounded-md pl-10 pr-10 py-2 text-sm focus:outline-none"
                readOnly
              />
              <span className="absolute left-3 top-2.5">
                <Image src={RailwayIcon} alt="railway" width={20} height={20} />
              </span>
              <span
                className="absolute right-3 top-2.5 cursor-pointer"
                onClick={() => handleOpenMap('train_station', setRailwayStationCoords)}
              >
                <Image src={SearchBlueIcon} alt="search" width={20} height={20} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Map Popup */}
      {/* {openMap && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] h-[80%] rounded-lg shadow-lg relative">
            <button
              onClick={() => setOpenMap(false)}
              className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded"
            >
              Close
            </button>
            <GoogleMap
              center={mapCenter}
              zoom={14}
              mapContainerStyle={{ width: '100%', height: '100%' }}
              onLoad={handleMapLoad}
            >
              {places.map((place, idx) => (
                <Marker
                  key={idx}
                  position={{
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng(),
                  }}
                  onClick={() => handlePlaceSelect(place)}
                />
              ))}
            </GoogleMap>
          </div>
        </div>
      )} */}

      {openMap && (
        <div className="fixed inset-0 bg-black/20 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-[60%] h-[80%] rounded-lg shadow-lg relative">
            {/* Close Button - Better Styled */}
            <button
              onClick={() => setOpenMap(false)}
              className="absolute top-4 right-15 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors border border-gray-300"
            >
              <X size={20} className="text-gray-600" />
            </button>
            <GoogleMap
              center={mapCenter}
              zoom={14}
              mapContainerStyle={{ width: '100%', height: '100%' }}
              onLoad={handleMapLoad}
            >
              {places.map((place, idx) => (
                <Marker
                  key={idx}
                  position={{
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng(),
                  }}
                  onClick={() => handlePlaceSelect(place)}
                />
              ))}
            </GoogleMap>
          </div>
        </div>
      )}

      {/* Add site engineer */}
      <div className="mt-[38px] mb-[40px]">
        <h2 className="text-[#000929] font-medium text-[16px] -tracking-[1%] mb-[12px]">
          Add Site Engineers <span className="text-[#A5A5A5]">(Optional)</span>
        </h2>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Civil Engineers Input */}
          <div className="relative">
            <label className="block text-sm font-medium text-[#818181]">Civil Engineers</label>
            <div
              className="relative mt-1 flex items-center border border-[#D0D5DD] rounded-md cursor-pointer"
              onClick={() => setCivilDropdownOpen(!civilDropdownOpen)}
            >
              <Image src={EngineerIcon} alt="EngineerIcon" className="w-5 h-5 absolute left-2.5" />
              <input
                type="text"
                placeholder="Select Civil Engineers"
                className="block w-full py-2 px-3 pl-9 border-0 focus:outline-none focus:ring-0 sm:text-sm"
                readOnly
              />
              <Image src={BlueSearch} alt="SearchIcon" className="absolute right-3 top-[11px]" />
            </div>

            <EngineerTags engineers={selectedCivil} onRemove={handleCivilRemove} />

            {civilDropdownOpen && (
              <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-40 overflow-y-auto">
                {civilEngineers.map((eng) => {
                  const isSelected = selectedCivil.some((e) => e.engineer_id === eng.engineer_id);
                  return (
                    <li
                      key={eng.engineer_id}
                      onClick={() => handleCivilSelect(eng)}
                      className={`px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer ${
                        isSelected ? 'bg-[#F1F0FE] text-[#7065F0]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        {eng.engineer_name}
                        {isSelected && <Check size={16} />}
                      </div>
                    </li>
                  );
                })}
                {civilEngineers.length === 0 && (
                  <li className="px-4 py-2 text-sm text-gray-400">No engineers available</li>
                )}
              </ul>
            )}
          </div>

          {/* Interior Designers Input */}
          <div className="relative">
            <label className="block text-sm font-medium text-[#818181]">Interior Designers</label>
            <div
              className="relative mt-1 flex items-center border border-[#D0D5DD] rounded-md cursor-pointer"
              onClick={() => setInteriorDropdownOpen(!interiorDropdownOpen)}
            >
              <Image src={EngineerIcon} alt="EngineerIcon" className="w-5 h-5 absolute left-2.5" />
              <input
                type="text"
                placeholder="Select Interior Designers"
                className="block w-full py-2 px-3 pl-9 border-0 focus:outline-none focus:ring-0 sm:text-sm"
                readOnly
              />
              <Image src={BlueSearch} alt="SearchIcon" className="absolute right-3 top-[11px]" />
            </div>

            <EngineerTags engineers={selectedInterior} onRemove={handleInteriorRemove} />

            {interiorDropdownOpen && (
              <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-40 overflow-y-auto">
                {interiorDesigners.map((eng) => {
                  const isSelected = selectedInterior.some(
                    (e) => e.engineer_id === eng.engineer_id
                  );
                  return (
                    <li
                      key={eng.engineer_id}
                      onClick={() => handleInteriorSelect(eng)}
                      className={`px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer ${
                        isSelected ? 'bg-[#F1F0FE] text-[#7065F0]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        {eng.engineer_name}
                        {isSelected && <Check size={16} />}
                      </div>
                    </li>
                  );
                })}
                {interiorDesigners.length === 0 && (
                  <li className="px-4 py-2 text-sm text-gray-400">No designers available</li>
                )}
              </ul>
            )}
          </div>

          {/* Architecture Input */}
          <div className="relative">
            <label className="block text-sm font-medium text-[#818181]">Architecture</label>
            <div
              className="relative mt-1 flex items-center border border-[#D0D5DD] rounded-md cursor-pointer"
              onClick={() => setArchitectureDropdownOpen(!architectureDropdownOpen)}
            >
              <Image src={EngineerIcon} alt="EngineerIcon" className="w-5 h-5 absolute left-2.5" />
              <input
                type="text"
                placeholder="Select Architecture"
                className="block w-full py-2 px-3 pl-9 border-0 focus:outline-none focus:ring-0 sm:text-sm"
                readOnly
              />
              <Image src={BlueSearch} alt="SearchIcon" className="absolute right-3 top-[11px]" />
            </div>

            <EngineerTags engineers={selectedArchitecture} onRemove={handleArchitectureRemove} />

            {architectureDropdownOpen && (
              <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-40 overflow-y-auto">
                {architectureEngineers.map((eng) => {
                  const isSelected = selectedArchitecture.some(
                    (e) => e.engineer_id === eng.engineer_id
                  );
                  return (
                    <li
                      key={eng.engineer_id}
                      onClick={() => handleArchitectureSelect(eng)}
                      className={`px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer ${
                        isSelected ? 'bg-[#F1F0FE] text-[#7065F0]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        {eng.engineer_name}
                        {isSelected && <Check size={16} />}
                      </div>
                    </li>
                  );
                })}
                {architectureEngineers.length === 0 && (
                  <li className="px-4 py-2 text-sm text-gray-400">No engineers available</li>
                )}
              </ul>
            )}
          </div>

          {/* Lawyers Input - New Field */}
          <div className="relative">
            <label className="block text-sm font-medium text-[#818181]">Lawyers</label>
            <div
              className="relative mt-1 flex items-center border border-[#D0D5DD] rounded-md cursor-pointer"
              onClick={() => setLawyerDropdownOpen(!lawyerDropdownOpen)}
            >
              <Image src={EngineerIcon} alt="EngineerIcon" className="w-5 h-5 absolute left-2.5" />
              <input
                type="text"
                placeholder="Select Lawyers"
                className="block w-full py-2 px-3 pl-9 border-0 focus:outline-none focus:ring-0 sm:text-sm"
                readOnly
              />
              <Image src={BlueSearch} alt="SearchIcon" className="absolute right-3 top-[11px]" />
            </div>

            <EngineerTags engineers={selectedLawyers} onRemove={handleLawyerRemove} />

            {lawyerDropdownOpen && (
              <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-40 overflow-y-auto">
                {lawyers.map((lawyer) => {
                  const isSelected = selectedLawyers.some(
                    (l) => l.engineer_id === lawyer.engineer_id
                  );
                  return (
                    <li
                      key={lawyer.engineer_id}
                      onClick={() => handleLawyerSelect(lawyer)}
                      className={`px-4 py-2 text-sm hover:bg-[#F1F0FE] cursor-pointer ${
                        isSelected ? 'bg-[#F1F0FE] text-[#7065F0]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        {lawyer.engineer_name}
                        {isSelected && <Check size={16} />}
                      </div>
                    </li>
                  );
                })}
                {lawyers.length === 0 && (
                  <li className="px-4 py-2 text-sm text-gray-400">No lawyers available</li>
                )}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-[32px] mt-6 mb-[34px] w-[456px]">
        <button
          className="rounded-[5.6px] w-[50%] text-white text-sm px-6 py-1.5 bg-[#7065F0] cursor-pointer"
          onClick={handleSubmitSiteData}
        >
          {singleSite ? 'Update Site' : 'Add Site'}
        </button>
        <button
          className="rounded-[5.6px] w-[50%] text-[#DC362E] text-sm px-6 py-1.5 bg-red-100 border border-[#DC362E] cursor-pointer"
          onClick={() => router.push('/admin/site-list')}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default SiteInformation;
