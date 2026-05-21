'use client';

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import axiosClient from '@/lib/utils/axiosClient';
import { useDispatch, useSelector } from 'react-redux';
import {
  addConstructionItem,
  clearConstructionMessages,
  editConstructionItem,
  getSingleConstructionItem,
} from '@/redux/store/features/construction/constructionSlice';
import { toast } from 'sonner';
import { useRouter, useSearchParams } from 'next/navigation';

const page = () => {
  const [selectedTab, setSelectedTab] = useState('Painting');
  const [BrandDescription, setBrandDescription] = useState('');
  const [isBrandOpen, setIsBrandOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState('');
  const [title, setTitle] = useState('');
  const [pricingType, setPricingType] = useState('percentage'); // 'default' or 'percentage'
  const [price, setPrice] = useState('');
  const [brandNames, setBrandNames] = useState([]);
  const [constructionId, setConstructionId] = useState(null);
  const [brandSearch, setBrandSearch] = useState('');

  const tabs = ['Painting', 'Wiring', 'Sanitary', 'Flooring', 'Kitchen', 'Outdoor'];
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  const { singleItem } = useSelector((state) => state.construction);

  // remove duplicate brand name
  const uniqueBrandNames = [...new Set(brandNames)];

  useEffect(() => {
    const id = searchParams.get('item_id');
    dispatch(getSingleConstructionItem(id));
    if (id) {
      setConstructionId(id);
    } else {
      dispatch(clearConstructionMessages());
    }
  }, [searchParams]);

  // populate form when singleItem is fetched
  useEffect(() => {
    if (constructionId && singleItem) {
      setSelectedTab(singleItem.construction_item || 'Painting');
      setTitle(singleItem.title || '');
      setSelectedBrand(singleItem.brand_selection || '');
      setBrandDescription(singleItem.description || '');

      if (Number(singleItem.percentage) === 0) {
        setPricingType('default');
        setPrice('');
      } else {
        setPricingType('percentage');
        setPrice(singleItem.percentage?.toString() || '');
      }
    } else {
      // reset form if no ID
      setSelectedTab('Painting');
      setTitle('');
      setSelectedBrand('');
      setBrandDescription('');
      setPricingType('percentage');
      setPrice('');
    }
  }, [singleItem, constructionId]);

  // axios to hit the api
  useEffect(() => {
    const fetchtBrandNames = async () => {
      try {
        const response = await axiosClient.get('/brands/get-all-brand-name');
        setBrandNames(response?.data?.data);
        console.log('brand name list', response.data);
      } catch (error) {}
    };

    fetchtBrandNames();
  }, []);

  const payload = {
    construction_item: selectedTab,
    title: title,
    brand_selection: selectedBrand,
    description: BrandDescription,
    percentage: pricingType === 'default' ? '0' : Number(price),
  };

  // const handleAddConstructionItem = async () => {
  //   console.log('payload', payload);
  //   dispatch(addConstructionItem(payload))
  //     .unwrap()
  //     .then(() => {
  //       toast.success('Construction item added successfully');
  //       router.push('/admin/construction-item-list');
  //     })
  //     .catch((err) => {
  //       toast.error(err?.message || 'Something went wrong');
  //     });
  // };

  const handleAddConstructionItem = async () => {

    if (constructionId) {
      // update existing item
      dispatch(editConstructionItem({ id: constructionId, payload }))
        .unwrap()
        .then(() => {
          toast.success('Construction item updated successfully');
          router.push('/admin/construction-item-list');
        })
        .catch((err) => {
          toast.error(err?.message || 'Something went wrong while updating');
        });
    } else {
      // add new item
      dispatch(addConstructionItem(payload))
        .unwrap()
        .then(() => {
          toast.success('Construction item added successfully');
          router.push('/admin/construction-item-list');
        })
        .catch((err) => {
          toast.error(err?.message || 'Something went wrong while adding');
        });
    }
  };

  return (
    <div className="w-full py-3 px-6 ">
      <div className="flex flex-col mt-[16px] w-full h-full px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA]">
        <div className="flex justify-between">
          <div>
            <h1 className=" text-black text-[24px] md:text-[32px] font-[600] leading-none tracking-[-0.32px] whitespace-nowrap ">
              {constructionId ? 'Edit Construction Item' : 'Add Construction Item'}
            </h1>
          </div>
        </div>

        <div className=" py-4 ">
          {/* Tabs */}
          <div className="flex overflow-x-auto md:overflow-hidden gap-2 border-gray-200 bg-[#F1F0FE] w-full md:fit lg:w-fit xl:w-fit rounded-l-[6px] rounded-r-[6px] whitespace-nowrap scrollbar-hide ">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-3 text-sm font-medium transition bg-[#F1F0FE] ${
                  selectedTab === tab
                    ? 'text-[#4E4E4E] border-b border-[#6C5CE7]'
                    : 'text-gray-500 hover:text-[#4E4E4E]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="mt-6 space-y-5">
            {/* Title & Brand */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#4E4E4E] mb-1">Title</label>
                <input
                  type="text"
                  placeholder="Enter Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-0 focus:ring-none"
                />
              </div>

              {/* <div>
                <label className="text-sm text-[#4E4E4E] font-medium mb-1 block">
                  Brand Selection
                </label>
                <div className="relative w-full cursor-pointer">
                  <button
                    type="button"
                    onClick={() => setIsBrandOpen(!isBrandOpen)}
                    className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
                  >
                    {selectedBrand || 'Select brand for this item'}
                    <span
                      className={`absolute cursor-pointer right-4 top-1/2 transform -translate-y-1/2 ${
                        isBrandOpen
                          ? 'rotate-180 text-[#7065F0] duration-200 '
                          : 'rotate-0 text-[#818181] duration-200'
                      }`}
                    >
                      <ChevronDown size={20} className="cursor-pointer" />
                    </span>
                  </button>
                  {isBrandOpen && (
                    <ul className="absolute cursor-pointer z-10 border-b mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                      {uniqueBrandNames?.map((link, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            setSelectedBrand(link);
                            setIsBrandOpen(false);
                          }}
                          className={`px-4 py-2 text-sm cursor-pointer border-[1px] border-b hover:bg-[#F1F0FE] ${
                            selectedBrand === link ? 'bg-gray-100' : ''
                          }`}
                        >
                          {link}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div> */}

              <div>
                <label className="text-sm text-[#4E4E4E] font-medium mb-1 block">
                  Brand Selection
                </label>

                <div className="relative w-full cursor-pointer">
                  <button
                    type="button"
                    onClick={() => setIsBrandOpen(!isBrandOpen)}
                    className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
                  >
                    {selectedBrand || 'Select brand for this item'}
                    <span
                      className={`absolute cursor-pointer right-4 top-1/2 transform -translate-y-1/2 ${
                        isBrandOpen
                          ? 'rotate-180 text-[#7065F0] duration-200 '
                          : 'rotate-0 text-[#818181] duration-200'
                      }`}
                    >
                      <ChevronDown size={20} className="cursor-pointer" />
                    </span>
                  </button>

                  {isBrandOpen && (
                    <ul className="absolute cursor-pointer z-10 mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                      {/* SEARCH INPUT  */}
                      <li className="sticky top-0 bg-white px-2 py-2 border-b">
                        <input
                          type="text"
                          placeholder="Search brand..."
                          className="w-full px-2 py-1  border-gray-300 rounded text-sm focus:outline-none"
                          value={brandSearch}
                          onChange={(e) => setBrandSearch(e.target.value)}
                        />
                      </li>

                      {/* FILTERED BRANDS LIST */}
                      {uniqueBrandNames
                        ?.filter((name) => name.toLowerCase().includes(brandSearch.toLowerCase()))
                        .map((link, index) => (
                          <li
                            key={index}
                            onClick={() => {
                              setSelectedBrand(link);
                              setIsBrandOpen(false);
                              setBrandSearch(''); // clear search after select
                            }}
                            className={`px-4 py-2 text-sm cursor-pointer border-b hover:bg-[#F1F0FE] ${
                              selectedBrand === link ? 'bg-gray-100' : ''
                            }`}
                          >
                            {link}
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[#4E4E4E] mb-1">Description</label>
              <textarea
                maxLength={200}
                rows={4}
                value={BrandDescription}
                onChange={(e) => setBrandDescription(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm text-[#4E4E4E] focus:outline-none focus:ring-0 focus:ring-none"
                placeholder="Enter Description"
              ></textarea>
              <div
                className={`text-sm text-right mt-1 ${
                  BrandDescription.length >= 200
                    ? 'text-red-500'
                    : BrandDescription.length >= 180
                      ? 'text-yellow-500'
                      : 'text-gray-400'
                }`}
              >
                {BrandDescription.length}/200
              </div>
            </div>

            {/* Pricing */}
            <div>
              <label className="block text-sm font-medium text-[#4E4E4E] mb-2">Pricing</label>
              <div className="space-y-3">
                {/* Default Pricing */}
                <label className="flex items-center gap-2 text-sm text-[#4E4E4E]">
                  <input
                    type="radio"
                    name="pricing"
                    className="text-[#6C5CE7] accent-[#6C5CE7]"
                    checked={pricingType === 'default'}
                    onChange={() => setPricingType('default')}
                  />
                  Set as Default
                </label>

                {/* Percentage Pricing */}
                <label className="flex items-center gap-2 text-sm text-[#4E4E4E]">
                  <input
                    type="radio"
                    name="pricing"
                    className="text-[#6C5CE7] accent-[#6C5CE7]"
                    checked={pricingType === 'percentage'}
                    onChange={() => setPricingType('percentage')}
                  />
                  Set Percentage
                </label>

                {/* Input field that enables/disables */}
                {/* <input
                  type="number"
                  placeholder="0000"
                  value={price}
                  min={0}
                  onChange={(e) => setPrice(e.target.value)}
                  disabled={pricingType === 'default'} // disabled if default is selected
                  className={`w-full sm:w-1/2 rounded-md border px-3 py-2 text-sm 
                      ${pricingType === 'default' ? 'bg-gray-100 cursor-not-allowed hidden' : 'border-gray-300'}
                    `}
                /> */}
                <input
                  type="text"
                  placeholder="00"
                  value={price}
                  onChange={(e) => {
                    let value = e.target.value;

                    // Block anything that is not a number
                    value = value.replace(/[^0-9]/g, '');

                    // Optional: ensure percentage does not exceed 100
                    if (value > 100) value = '100';

                    setPrice(value);
                  }}
                  disabled={pricingType === 'default'}
                  className={`w-full sm:w-1/2 rounded-md border px-3 py-2 text-sm 
    ${pricingType === 'default' ? 'bg-gray-100 cursor-not-allowed hidden' : 'border-gray-300'}
  `}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row lg:flex-row xl:flex-row gap-4 pt-4 w-full md:w-1/2 lg:w-1/2 xl:w-1/2">
              {/* <button className="px-6 py-2 w-full border border-red-400 text-red-500 rounded-md text-sm font-medium hover:bg-red-50 transition">
                Save as Draft
              </button> */}
              <button
                className="px-6 py-2 w-full md:w-1/2 lg:w-1/2 xl:w-1/2 bg-[#6C5CE7] text-white rounded-md text-sm font-medium hover:bg-[#5a4cd4] transition"
                onClick={handleAddConstructionItem}
              >
                {constructionId ? 'Update' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default page;
