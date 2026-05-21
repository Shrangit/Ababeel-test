

'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import ServiceForm from '../../../components/service-Management/ServiceComponent';
import { useSearchParams } from 'next/navigation';
import { clearSingleService, getSingleService } from '@/redux/store/features/services/serviceSlice';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoryTitles } from '@/redux/store/features/category/categorySlice';
import CategoryModal from '@/components/category-components/AddCategory';

const AddServices = () => {
  const [purchaseType, setPurchaseType] = useState('Pre Purchase');
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [description, setDescription] = useState('');
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [serviceId, setServiceId] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const [categorySearch, setCategorySearch] = useState('');

  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const { categoryTitles } = useSelector((state) => state.category);

  const { singleService } = useSelector((state) => state.services);

  useEffect(() => {
    dispatch(fetchCategoryTitles());
  }, [categorySearch]);

  useEffect(() => {
    if (serviceId && singleService) {
      setPurchaseType(singleService.purchase || 'Pre Purchase');
      setSelectedCategory(singleService.category || '');
      setTitle(singleService.title || '');
      setTags(singleService.tags || []);
      setDescription(singleService.description || '');
    }
  }, [singleService, serviceId]);

  useEffect(() => {
    const id = searchParams.get('service_id');
    dispatch(getSingleService(id));
    if (id) {
      setServiceId(id);
    } else {
      dispatch(clearSingleService());
    }
  }, [searchParams]);

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (tags.length < 6 && !tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
        setTagInput('');
      }
    }
  };

  const removeTag = (indexToRemove) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  return (
    <section>
      <div className="pt-6 pl-4 pr-4 w-full overflow-x-hidden">
        <div className="bg-white border-[0.5px] border-[#D3CFFA] rounded-[34px]">
          <h1 className="text-[32px] text-[#000929] font-[600] pl-8 pt-8 mb-3">
            {serviceId ? 'Edit Services' : 'Add Services'}
          </h1>
          <div className="p-6">
            {/* Purchase Type */}
            <div className="flex gap-6 mb-6">
              <label className="flex items-center gap-2 text-[16px] font-medium">
                <input
                  type="radio"
                  name="purchaseType"
                  value="Pre Purchase"
                  checked={purchaseType === 'Pre Purchase'}
                  onChange={() => setPurchaseType('Pre Purchase')}
                  className="accent-[#7065F0]"
                />
                Pre Purchase
              </label>
              <label className="flex items-center gap-2 text-[16px] font-medium">
                <input
                  type="radio"
                  name="purchaseType"
                  value="Post Purchase"
                  checked={purchaseType === 'Post Purchase'}
                  onChange={() => setPurchaseType('Post Purchase')}
                  className="accent-[#7065F0]"
                />
                Post Purchase
              </label>
            </div>

            {/* Service Info Header */}
            <div className="mb-4 flex justify-between items-center">
              <h2 className="text-[16px] font-[500] text-[#000929]">Service Information</h2>
            </div>

            {/* Category Dropdown */}
            {/* <div className="mb-6">
              <div className="flex justify-between items-center mb-[6px]">
                <label className="text-[14px] text-[#4E4E4E ] font-medium mb-1 block">
                  Category
                </label>
                <button className="cursor-pointer text-sm text-[#7065F0] font-medium hover:underline"
                onClick={() => setModalOpen(true)}
                >
                  Add Category
                </button>
              </div>
              <div className="relative w-full">
                <button
                  type="button"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
                >
                  {selectedCategory || 'Select Category'}
                  <span
                    className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
                      isCategoryOpen ? 'rotate-180 text-[#7065F0]' : 'rotate[14px] text-[#4E4E4E]'
                    }`}
                  >
                    <ChevronDown size={20} />
                  </span>
                </button>
                {isCategoryOpen && (
                  <ul className="absolute z-10 mt-2 w-full border-b bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {categoryTitles.map((name, index) => (
                      <li
                        key={index}
                        onClick={() => {
                          setSelectedCategory(name);
                          setIsCategoryOpen(false);
                        }}
                        className={`px-4 py-2 text-sm cursor-pointer border-b hover:bg-[#F1F0FE] ${
                          selectedCategory === name ? 'bg-gray-100' : ''
                        }`}
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div> */}

            {/* Category Dropdown */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-[6px]">
                <label className="text-[14px] text-[#4E4E4E ] font-medium mb-1 block">
                  Category
                </label>
                <button
                  className="cursor-pointer text-sm text-[#7065F0] font-medium hover:underline"
                  onClick={() => setModalOpen(true)}
                >
                  Add Category
                </button>
              </div>

              <div className="relative w-full">
                <button
                  type="button"
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
                >
                  {selectedCategory || 'Select Category'}

                  <span
                    className={`absolute right-4 top-1/2 transform -translate-y-1/2 transition-transform ${
                      isCategoryOpen ? 'rotate-180 text-[#7065F0]' : 'rotate[14px] text-[#4E4E4E]'
                    }`}
                  >
                    <ChevronDown size={20} />
                  </span>
                </button>

                {isCategoryOpen && (
                  <div className="absolute z-10 mt-2 w-full border bg-white border-gray-300 rounded-md shadow-lg">
                    {/*  Search Input */}
                    <div className="p-2 border-b">
                      <input
                        type="text"
                        placeholder="Search category..."
                        className="w-full focus:outline-none rounded-md px-3 py-1 text-sm"
                        value={categorySearch}
                        onChange={(e) => setCategorySearch(e.target.value)}
                      />
                    </div>

                    {/* List */}
                    <ul className="max-h-60 overflow-y-auto">
                      {categoryTitles
                        .filter((name) => name.toLowerCase().includes(categorySearch.toLowerCase()))
                        .map((name, index) => (
                          <li
                            key={index}
                            onClick={() => {
                              setSelectedCategory(name);
                              setIsCategoryOpen(false);
                            }}
                            className={`px-4 py-2 text-sm cursor-pointer border-b hover:bg-[#F1F0FE] ${
                              selectedCategory === name ? 'bg-gray-100' : ''
                            }`}
                          >
                            {name}
                          </li>
                        ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Title and Tags */}
            <div className="flex flex-col md:flex-row gap-4 mb-3">
              <div className="w-full">
                <label className="text-sm text-[#4E4E4E] font-medium mb-1 block">Title</label>
                <div className="w-full">
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    maxLength={20}
                    placeholder="Enter Service Title"
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700"
                  />
                  <div className="text-xs text-right text-gray-400 mt-1">{title.length}/20</div>
                </div>
              </div>
              <div className="w-full">
                <label className="text-[14px] text-[#4E4E4E] font-medium mb-1 block">
                  Tags ({tags.length}/6)
                </label>
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  placeholder="Add Tags (Press Enter to add)"
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700"
                  disabled={tags.length >= 6}
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map((tag, index) => (
                    <div
                      key={index}
                      className="flex relative items-center bg-[#F1F0FE] text-[#7065F0] px-2.5 py-1 rounded-full text-sm group"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(index)}
                        className="ml-1 cursor-pointer text-red-500 absolute -right-0.5 -top-1 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="">
              <label className="text-[14px] text-[#4E4E4E] font-medium mb-1 block">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={200}
                placeholder="Enter Description"
                rows={4}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-700 resize-none"
              />
              <div className="text-xs text-right text-gray-400 mt-1">{description.length}/200</div>
            </div>
          </div>
          <ServiceForm
            serviceId={serviceId}
            purchaseType={purchaseType}
            selectedCategory={selectedCategory}
            title={title}
            tags={tags}
            description={description}
            singleService={singleService}
          />

          <CategoryModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
        </div>
      </div>
    </section>
  );
};

export default AddServices;
