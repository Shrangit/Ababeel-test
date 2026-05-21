// 'use client';
// import React, { use, useEffect, useState } from 'react';
// import { ChevronDown } from 'lucide-react';
// import DualRangeSlider from './DualRangeSlider';
// import resetIcon from '@/public/propertyIcons/reset_icon.svg';
// import Image from 'next/image';
// import CityDropdown from './CityDropdown';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchCityIdNameList } from '@/redux/store/features/city/citySlices';
// import { getLocalitiesByCityId } from '@/redux/store/features/locality/localitySlice';
// import LocalityDropdown from './LocalityDropdown';
// import { getSitesByLocalityId } from '@/redux/store/features/sites/siteSlice';
// import SiteDropdownprop from './SiteDropdownprop';
// import { fetchAllProperties, getPriceRange } from '@/redux/store/features/viewProperty/viewPropertySlice';

// const PropertSideFilterCrad = ({ properties }) => {
//   const [selectedCity, setSelectedCity] = useState('Choose a city');
//   const [selectedCityId, setSelectedCityId] = useState(null);
//   const [selectedLocality, setSelectedLocality] = useState('Choose a locality');
//   const [selectedLocalityId, setSelectedLocalityId] = useState(null);
//   const [selectedSite, setSelectedSite] = useState('Choose a Site');
//   const [selectedSiteId, setSelectedSiteId] = useState(null);
//   const [selectedTypes, setSelectedTypes] = useState([]);
//   const [propertyStatus, setPropertyStatus] = useState('all');

//   const [minValue, setMinValue] = useState(6000);
//   const [maxValue, setMaxValue] = useState(100000);

//   const loadingLocalities = useSelector((state) => state.locality.loading);
//   const loadingSites = useSelector((state) => state.site.loading);

//   const { cityIdNameList } = useSelector((state) => state.city);
//   const { cityLocalities } = useSelector((state) => state.locality);
//   const { localitySites } = useSelector((state) => state.site);

//   const {priceRange} = useSelector((state) => state.viewProperty)

//   console.log('selected city id', selectedCity)
//   console.log('selected locality id', selectedLocalityId)
//   console.log('selected site id', selectedSiteId)

//   console.log('price range ', priceRange)

//   const dispatch = useDispatch();

//   // fetch absoluet min and max price
//   useEffect(() => {
//     dispatch(getPriceRange())
//   }, [])

//   useEffect(() => {
//     dispatch(fetchCityIdNameList());
//   }, []);

//   useEffect(() => {
//     if (selectedCityId) {
//       dispatch(getLocalitiesByCityId(selectedCityId));
//     }
//   }, [selectedCityId]);

//   useEffect(() => {
//     if (selectedLocalityId) {
//       console.log('dispatch locality')
//       dispatch(getSitesByLocalityId(selectedLocalityId));
//     }
//   }, [selectedLocalityId]);

//   console.log('selected locality id -> ', localitySites);

//   const handleTypeChange = (type) => {
//     setSelectedTypes((prev) =>
//       prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
//     );
//   };

//   const handleApply = () => {
//     const params = {
//       page: 1,
//       limit: 10,
//       city_id: selectedCityId ,
//       locality_id: selectedLocalityId ,
//       site_id: selectedSiteId ,
//       minPrice: minValue,
//       maxPrice: maxValue,
//       categories: selectedTypes.length ? selectedTypes.join(',') : undefined,
//       sale_status: propertyStatus,
//     };
//     dispatch(fetchAllProperties(params));
//   };

//   const handleReset = () => {
//     setSelectedCityId(null);
//     setSelectedLocalityId(null);
//     setSelectedSiteId(null);
//     setMinValue(6000);
//     setMaxValue(100000);
//     setSelectedTypes([]);
//     setPropertyStatus('all');
//     dispatch(fetchAllProperties({ page: 1, limit: 10 }));
//   };

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="whitespace-nowrap border-b-[#EAEDF1] border-b-[1px] pl-[20px] py-[15px]">
//         <h2 className="text-[14px] font-semibold text-[#3C3C3C]">Properties</h2>
//         <p className="text-[12px] text-[#8E8E8E] font-medium -tracking-[1%]">
//           Show {properties?.length} Properties
//         </p>
//       </div>

//       {/* City Dropdown */}
//       <div className="space-y-4 w-full md:w-full lg:w-[212px] mx-auto">
//         <CityDropdown
//           cityList={cityIdNameList}
//           setSelectedCity={setSelectedCity}
//           selectedCity={selectedCity}
//           setSelectedCityId={setSelectedCityId} // Pass the setter function
//         />
//       </div>

//       {/* Locality Dropdown (still default for now) */}
//       {/* Locality Dropdown */}
//       <div className="space-y-4 w-full md:w-full lg:w-[212px] mx-auto">
//         <LocalityDropdown
//           localityList={cityLocalities}
//           setSelectedLocality={setSelectedLocality}
//           selectedLocality={selectedLocality}
//           setSelectedLocalityId={setSelectedLocalityId}
//           disabled={!selectedCityId || loadingLocalities}
//         />
//         {loadingLocalities && <p className="text-xs text-gray-500">Loading localities...</p>}
//       </div>

//       {/* Site Dropdown */}
//       <div className="space-y-4 w-full md:w-full lg:w-[212px] mx-auto">
//         <SiteDropdownprop
//           siteList={localitySites}
//           setSelectedSite={setSelectedSite}
//           selectedSite={selectedSite}
//           setSelectedSiteId={setSelectedSiteId}
//           disabled={!selectedLocalityId || loadingSites}
//         />
//         {loadingSites && <p className="text-xs text-gray-500">Loading sites...</p>}
//       </div>

//       {/* custom rage slider */}
//       <DualRangeSlider
//         setMinValue={setMinValue}
//         setMaxValue={setMaxValue}
//         minValue={minValue}
//         maxValue={maxValue}
//       />

//       {/* Property Types */}
//       <div className="w-full md:w-full lg:w-[212px] mx-auto mb-[24px]">
//         <label className="block text-[14px] md:text-[16px] text-[#000929] mb-2 whitespace-nowrap">
//           Properties Type :
//         </label>
//         <div className="space-y-2 text-[12px] md:text-[14px] text-[#1A1A1A]">
//           {['All Properties', 'Plot', 'Constructed House', 'Flat', 'Commercial Shops'].map(
//             (type, idx) => (
//               <div className="flex items-center space-x-2" key={idx}>
//                 <input
//                   type="checkbox"
//                   defaultChecked={idx === 0}
//                   onChange={() => handleTypeChange(type)}
//                   className="w-[16px] h-[16px] border border-[#BEBEBE] rounded-[3.5px] appearance-none checked:bg-[#7757F4] checked:border-transparent checked:after:content-['✓']
//                 checked:after:text-white checked:after:text-[12px] checked:after:block checked:after:text-center checked:after:leading-[15px]"
//                 />
//                 <label className="text-[14px] text-[#4E4E4E] font-medium">{type}</label>
//               </div>
//             )
//           )}
//         </div>
//       </div>

//       {/* Property Status */}
//       <div className="w-full md:w-full lg:w-[212px] mx-auto mb-[24px]">
//         <label className="block text-[16px] text-[#000929] mb-2">Property Status</label>
//         <div className="relative">
//           <select className="w-full h-[40px] px-3 pr-8 border border-[#CBCBCB] rounded-[5px] text-[14px] text-[#8E8E8E] appearance-none focus:outline-none">
//             <option>All</option>
//           </select>
//           <ChevronDown className="absolute top-1/2 right-3 -translate-y-1/2 h-4 w-4 text-[#8E8E8E]" />
//         </div>
//       </div>

//       {/* Footer Buttons */}
//       <div className="w-full md:w-full lg:w-[212px] mx-auto">
//         <div className="flex flex-col justify-start w-full md:w-full lg:w-[212px] mt-[111px] mb-[24px]">
//           <button
//             className="flex items-center w-fit space-x-1 mb-[7px] cursor-pointer"
//             onClick={handleReset}
//           >
//             <span className="text-[#4E4E4E]">Reset</span>
//             <Image src={resetIcon} alt="resetIcon" />
//           </button>
//           <button
//             className="bg-[#7065F0] hover:bg-[#5e46c4] text-[#FEFEFE]
//         cursor-pointer text-[14px] rounded-[5px] px-6 py-2"
//             onClick={handleApply}
//           >
//             Apply
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PropertSideFilterCrad;

'use client';
import React, { use, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import DualRangeSlider from './DualRangeSlider';
import resetIcon from '@/public/propertyIcons/reset_icon.svg';
import Image from 'next/image';
import CityDropdown from './CityDropdown';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCityIdNameList } from '@/redux/store/features/city/citySlices';
import { getLocalitiesByCityId } from '@/redux/store/features/locality/localitySlice';
import LocalityDropdown from './LocalityDropdown';
import { getSitesByLocalityId } from '@/redux/store/features/sites/siteSlice';
import SiteDropdownprop from './SiteDropdownprop';
import {
  fetchAllProperties,
  getPriceRange,
} from '@/redux/store/features/viewProperty/viewPropertySlice';

const PropertSideFilterCrad = ({ properties }) => {
  const [selectedCity, setSelectedCity] = useState('Choose a city');
  const [selectedCityId, setSelectedCityId] = useState(null);
  const [selectedLocality, setSelectedLocality] = useState('Choose a locality');
  const [selectedLocalityId, setSelectedLocalityId] = useState(null);
  const [selectedSite, setSelectedSite] = useState('Choose a Site');
  const [selectedSiteId, setSelectedSiteId] = useState(null);
  // default to All Properties selected
  const [selectedTypes, setSelectedTypes] = useState(['All Properties']);

  const [propertyStatus, setPropertyStatus] = useState('all');

  // slider values (controlled)
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(100000);

  const loadingLocalities = useSelector((state) => state.locality.loading);
  const loadingSites = useSelector((state) => state.site.loading);

  const { cityIdNameList } = useSelector((state) => state.city);
  const { cityLocalities } = useSelector((state) => state.locality);
  const { localitySites } = useSelector((state) => state.site);

  const { priceRange, priceLoading } = useSelector((state) => state.viewProperty);

  const dispatch = useDispatch();

  // fetch absolute min and max price once on mount
  useEffect(() => {
    dispatch(getPriceRange());
  }, [dispatch]);

  // when priceRange arrives, initialize slider values and limits
  useEffect(() => {
    if (priceRange && priceRange.min_price !== undefined && priceRange.max_price !== undefined) {
      const minP = Number(priceRange.min_price) || 0;
      const maxP = Number(priceRange.max_price) || 100000;
      // set default controlled values to full range
      setMinValue(minP);
      setMaxValue(maxP);
    }
  }, [priceRange]);

  useEffect(() => {
    dispatch(fetchCityIdNameList());
  }, [dispatch]);

  useEffect(() => {
    if (selectedCityId) {
      dispatch(getLocalitiesByCityId(selectedCityId));
    }
  }, [selectedCityId, dispatch]);

  useEffect(() => {
    if (selectedLocalityId) {
      dispatch(getSitesByLocalityId(selectedLocalityId));
    }
  }, [selectedLocalityId, dispatch]);

  const handleTypeChange = (type) => {
    setSelectedTypes((prev) => {
      // if user clicked "All Properties"
      if (type === 'All Properties') {
        // if All already selected -> keep it (or toggle off? we keep it selected)
        return ['All Properties'];
      }

      // else user clicked a normal type
      // remove "All Properties" if present, then toggle the clicked type
      const withoutAll = prev.filter((p) => p !== 'All Properties');
      if (withoutAll.includes(type)) {
        // toggle off
        const newArr = withoutAll.filter((p) => p !== type);
        // if nothing selected after toggling off, revert to All Properties
        return newArr.length === 0 ? ['All Properties'] : newArr;
      } else {
        // toggle on: add type
        return [...withoutAll, type];
      }
    });
  };

  // const handleApply = () => {
  //   const params = {
  //     page: 1,
  //     limit: 10,
  //     city_id: selectedCityId,
  //     locality_id: selectedLocalityId,
  //     site_id: selectedSiteId,
  //     minPrice: minValue,
  //     maxPrice: maxValue,
  //     categories: selectedTypes.length ? selectedTypes.join(',') : undefined,
  //     sale_status: propertyStatus,
  //   };
  //   dispatch(fetchAllProperties(params));
  // };

  // helper to remove null/undefined keys
  // helper: remove empty values
  const cleanupParams = (obj) => {
    const out = {};
    Object.keys(obj).forEach((k) => {
      const v = obj[k];
      if (v !== null && v !== undefined && v !== '') out[k] = v;
    });
    return out;
  };

  // REPLACE your current handleApply with this:
  const handleApply = () => {
    // base params
    const params = {
      page: 1,
      limit: 10,
    };

    // LOCATION PRIORITY: site_id > locality_id > city_id
    // IMPORTANT: this forces locality_id to be sent when selected (even if city_id exists)
    if (selectedSiteId) {
      params.site_id = selectedSiteId;
    } else if (selectedLocalityId) {
      params.locality_id = selectedLocalityId;
    } else if (selectedCityId) {
      params.city_id = selectedCityId; // controller accepts city_id or cityId
    }

    // PRICE: include only if user changed from absolute server values
    const absMin = priceRange?.min_price ? Number(priceRange.min_price) : 0;
    const absMax = priceRange?.max_price ? Number(priceRange.max_price) : 100000;
    // include only if slider values differ from absolute limits
    if (Number(minValue) !== absMin || Number(maxValue) !== absMax) {
      let minP = Number(minValue);
      let maxP = Number(maxValue);
      if (minP > maxP) [minP, maxP] = [maxP, minP];
      params.minPrice = minP;
      params.maxPrice = maxP;
    }

    // CATEGORIES: send only if user selected (and exclude "All Properties")
    if (selectedTypes && selectedTypes.length > 0) {
      const filteredCats = selectedTypes.filter((c) => c && c !== 'All Properties');
      if (filteredCats.length > 0) params.categories = filteredCats.join(',');
    }

    // SALE STATUS: only if not default 'all'
    if (propertyStatus && propertyStatus !== 'all') {
      params.sale_status = propertyStatus;
    }

    // Optional: send ordering if you use it
    // params.orderBy = 'New to Old' // or whatever the UI provides

    const finalParams = cleanupParams(params);

    // debug: log the exact query you're about to send (copy this to Postman to test)
    console.log('Applying property filters, finalParams ->', finalParams);

    // dispatch thunk
    dispatch(fetchAllProperties(finalParams));
  };

  const handleReset = () => {
    setSelectedCityId(null);
    setSelectedLocalityId(null);
    setSelectedSiteId(null);

    // reset slider to absolute min/max from server if available
    if (priceRange && priceRange.min_price !== undefined && priceRange.max_price !== undefined) {
      setMinValue(Number(priceRange.min_price) || 0);
      setMaxValue(Number(priceRange.max_price) || 100000);
    } else {
      setMinValue(0);
      setMaxValue(100000);
    }

    setSelectedTypes([]);
    setPropertyStatus('all');

    // Hit API with only page + limit (no filters)
    dispatch(fetchAllProperties({ page: 1, limit: 10 }));
  };

  // const handleReset = () => {
  //   setSelectedCityId(null);
  //   setSelectedLocalityId(null);
  //   setSelectedSiteId(null);

  //   // reset slider to absolute min/max from server if available
  //   if (priceRange && priceRange.min_price !== undefined && priceRange.max_price !== undefined) {
  //     setMinValue(Number(priceRange.min_price) || 0);
  //     setMaxValue(Number(priceRange.max_price) || 100000);
  //   } else {
  //     setMinValue(0);
  //     setMaxValue(100000);
  //   }

  //   setSelectedTypes([]);
  //   setPropertyStatus('all');
  //   dispatch(fetchAllProperties({ page: 1, limit: 10 }));
  // };

  // compute absolute limits for the slider
  const absoluteMin = priceRange?.min_price ? Number(priceRange.min_price) : 0;
  const absoluteMax = priceRange?.max_price ? Number(priceRange.max_price) : 100000;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="whitespace-nowrap border-b-[#EAEDF1] border-b-[1px] pl-[20px] py-[15px]">
        <h2 className="text-[14px] font-semibold text-[#3C3C3C]">Properties</h2>
        <p className="text-[12px] text-[#8E8E8E] font-medium -tracking-[1%]">
          Show {properties?.length} Properties
        </p>
      </div>

      {/* City Dropdown */}
      <div className="space-y-4 w-full md:w-full lg:w-[212px] mx-auto">
        <CityDropdown
          cityList={cityIdNameList}
          setSelectedCity={setSelectedCity}
          selectedCity={selectedCity}
          setSelectedCityId={setSelectedCityId}
        />
      </div>

      {/* Locality Dropdown */}
      <div className="space-y-4 w-full md:w-full lg:w-[212px] mx-auto">
        <LocalityDropdown
          localityList={cityLocalities}
          setSelectedLocality={setSelectedLocality}
          selectedLocality={selectedLocality}
          setSelectedLocalityId={setSelectedLocalityId}
          disabled={!selectedCityId || loadingLocalities}
        />
        {loadingLocalities && <p className="text-xs text-gray-500">Loading localities...</p>}
      </div>

      {/* Site Dropdown */}
      <div className="space-y-4 w-full md:w-full lg:w-[212px] mx-auto">
        <SiteDropdownprop
          siteList={localitySites}
          setSelectedSite={setSelectedSite}
          selectedSite={selectedSite}
          setSelectedSiteId={setSelectedSiteId}
          disabled={!selectedLocalityId || loadingSites}
        />
        {loadingSites && <p className="text-xs text-gray-500">Loading sites...</p>}
      </div>

      {/* custom range slider - pass absolute limits and controlled values */}
      <DualRangeSlider
        setMinValue={setMinValue}
        setMaxValue={setMaxValue}
        minValue={minValue}
        maxValue={maxValue}
        minLimit={absoluteMin}
        maxLimit={absoluteMax}
      />

     
      {/* Property Types */}
      <div className="w-full md:w-full lg:w-[212px] mx-auto mb-[24px]">
        <label className="block text-[14px] md:text-[16px] text-[#000929] mb-2 whitespace-nowrap">
          Properties Type :
        </label>
        <div className="space-y-2 text-[12px] md:text-[14px] text-[#1A1A1A]">
          {['All Properties', 'Plot', 'Constructed House', 'Flat', 'Commercial Shop'].map(
            (type, idx) => {
              const checked = selectedTypes.includes(type);
              return (
                <div className="flex items-center space-x-2" key={idx}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleTypeChange(type)}
                    className="w-[16px] h-[16px] border border-[#BEBEBE] rounded-[3.5px] appearance-none checked:bg-[#7757F4] checked:border-transparent checked:after:content-['✓']
            checked:after:text-white checked:after:text-[12px] checked:after:block checked:after:text-center checked:after:leading-[15px]"
                  />
                  <label className="text-[14px] text-[#4E4E4E] font-medium">{type}</label>
                </div>
              );
            }
          )}
        </div>
      </div>

      {/* Property Status */}
      {/* <div className="w-full md:w-full lg:w-[212px] mx-auto mb-[24px]">
        <label className="block text-[16px] text-[#000929] mb-2">Property Status</label>
        <div className="relative">
          <select className="w-full h-[40px] px-3 pr-8 border border-[#CBCBCB] rounded-[5px] text-[14px] text-[#8E8E8E] appearance-none focus:outline-none">
            <option>All</option>
          </select>
          <ChevronDown className="absolute top-1/2 right-3 -translate-y-1/2 h-4 w-4 text-[#8E8E8E]" />
        </div>
      </div> */}

      {/* Footer Buttons */}
      <div className="w-full md:w-full lg:w-[212px] mx-auto">
        <div className="flex flex-col justify-start w-full md:w-full lg:w-[212px] mt-[111px] mb-[24px]">
          <button
            className="flex items-center w-fit space-x-1 mb-[7px] cursor-pointer"
            onClick={handleReset}
          >
            <span className="text-[#4E4E4E]">Reset</span>
            <Image src={resetIcon} alt="resetIcon" />
          </button>
          <button
            className="bg-[#7065F0] hover:bg-[#5e46c4] text-[#FEFEFE]
        cursor-pointer text-[14px] rounded-[5px] px-6 py-2"
            onClick={handleApply}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertSideFilterCrad;
