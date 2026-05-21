'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Image from 'next/image';
import Spinner from '../common/Spinner';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import editIcon from '@/public/citylogos/edit_icon.svg';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import {
  deleteConstructionItem,
  getSingleConstructionItem,
} from '@/redux/store/features/construction/constructionSlice';
import SingleConstructionView from './SingleConstructionView';

const ConstructionItemListTable = ({ headers, items }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [isModalSingleOpen, setIsModalSingleOpen] = useState(false);
  // const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const loading = false;
  const dispatch = useDispatch();
  const router = useRouter();
  const toastShownRef = useRef(false);

  console.log('items', items);

  const { singleItem } = useSelector((state) => state.construction);
  console.log(singleItem);

 
  const handleDetailClick = (id) => {
    setSelectedId(id);
    setIsModalSingleOpen(true); // open the detail modal
  };

  useEffect(() => {
    if (selectedId) {
      dispatch(getSingleConstructionItem(selectedId));
    }
  }, [selectedId, dispatch]);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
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
                {items?.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length}
                      className="text-center text-gray-500 py-6 text-[18px]"
                    >
                      No Construction Items Found.
                    </td>
                  </tr>
                ) : (
                  items?.map((item, ind) => {
                    const {
                      item_id,
                      construction_item,
                      brand_selection,
                      created_at,
                      percentage,
                      title,
                    } = item;

                    return (
                      <tr key={ind} className="">
                        <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {title}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {construction_item}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50 ">
                          {brand_selection}
                        </td>
                        <td className="px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {percentage === '0.00' ? 'Default' : `${percentage}%`}
                        </td>
                        <td className="w-[113px] px-4 sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565] hover:bg-gray-50">
                          {new Date(created_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}{' '}
                        </td>

                        <td className=" py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
                          <div className="flex flex-col sm:flex-row gap-2 items-center">
                            <Image
                              src={deleteIcon}
                              alt="deleteIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => handleDeleteClick(item_id)}
                            />
                            <Image
                              src={detailEyeIcon}
                              alt="detailEyeIcon"
                              width={26}
                              height={26}
                              className="cursor-pointer"
                              onClick={() => handleDetailClick(item_id)}
                              // onClick={() => router.push(`/admin/locality-details/${item_id}`)}
                            />

                            <Image
                              src={editIcon}
                              alt="editIcon"
                              width={18}
                              height={18}
                              className="cursor-pointer"
                              onClick={() =>
                                router.push(`/admin/add-construction?item_id=${item_id}`)
                              }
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
          dispatch(deleteConstructionItem(selectedId))
            .unwrap()
            .then(() => {
              toast.success('Item deleted successfully!');
              setIsModalOpen(false);
            })
            .catch(() => {
              toast.error('Failed to delete item.');
            });
        }}
        entityType="Item"
        entity="item"
      />

      <SingleConstructionView
        isOpen={isModalSingleOpen}
        onClose={() => setIsModalSingleOpen(false)}
        singleConstructionDetail={singleItem}
      />
    </div>
  );
};

export default ConstructionItemListTable;
