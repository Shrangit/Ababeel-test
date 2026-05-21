'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import Image from 'next/image';
import Spinner from '../common/Spinner';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import editIcon from '@/public/citylogos/edit_icon.svg';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import { deleteCategory, getSingleCategory } from '@/redux/store/features/category/categorySlice';
import CategoryModal from './AddCategory';

const CategoryTable = ({ headers, categories }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const loading = false;
  const dispatch = useDispatch();
  const router = useRouter();
  const toastShownRef = useRef(false);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const handleEditClick = async (category) => {
    try {
      // Fetch the full category details
      const result = await dispatch(getSingleCategory(category.category_id)).unwrap();
      setSelectedCategory(result);
      setIsEditModalOpen(true);
    } catch (error) {
      toast.error('Failed to fetch category details');
    }
  };

  return (
    <div className="mt-[30px]">
      {loading ? (
        <div className="p-6 text-gray-500">
          <div className="w-full h-full flex items-center justify-center">
            <Spinner />
          </div>
        </div>
      ) : (
        <>
          <div className="w-full overflow-x-auto">
            <table className="min-w-[600px] w-full">
              <thead>
                <tr>
                  {headers.map((item, index) => (
                    <th
                      key={index}
                      className="px-2 sm:px-4 py-3 text-left text-[14px] font-medium leading-none tracking-[-0.14px] text-[#000929] whitespace-nowrap border-b-2"
                    >
                      {item}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {categories?.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length}
                      className="text-center text-gray-500 py-6 text-[18px]"
                    >
                      No Category Items Found.
                    </td>
                  </tr>
                ) : (
                  categories?.map((category, ind) => {
                    const { category_id, category_title, created_at } = category;

                    return (
                      <tr key={ind} className="">
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {category_title}
                        </td>

                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {new Date(created_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}{' '}
                        </td>

                        <td className="py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
                          <div className="flex flex-col sm:flex-row gap-4 items-center">
                            <Image
                              src={deleteIcon}
                              alt="deleteIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => handleDeleteClick(category_id)}
                            />

                            <Image
                              src={editIcon}
                              alt="editIcon"
                              width={18}
                              height={18}
                              className="cursor-pointer"
                              onClick={() => handleEditClick(category)}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteCategory(selectedId));
          // add toast that category deleted
          if (!toastShownRef.current) {
            toast.success('Category deleted successfully.');
            toastShownRef.current = true;
          }
          setIsModalOpen(false);
        }}
        entityType="Category"
        entity="category"
      />

      <CategoryModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedCategory(null);
        }}
        categoryData={selectedCategory}
        isEditMode={true}
      />

      {/* <CustomerShareModal
        isOpen={isShareModalOpen}
        onClose={() => {
          setIsShareModalOpen(false);
          setSelectedCustomer(null);
        }}
        selectedCustomer={selectedCustomer}
      /> */}
    </div>
  );
};

export default CategoryTable;
