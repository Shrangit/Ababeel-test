'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import CityToggleSwitch from '../city-components/CityToggleSwitch';
import {
  deleteTextReview,
  toggleIsApproved,
} from '@/redux/store/features/textReview/textReviewSlice';
import { toast } from 'sonner';

const TextReviewTable = ({ headers, reviews, onDelete }) => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReviewId, setSelectedReviewId] = useState(null);

  // Inside your component
  const handleToggle = (review) => {
    // Determine the new status (flip current status)
    const newStatus = review.is_approved === 1 ? 0 : 1;

    dispatch(toggleIsApproved({ textReview_id: review.textReview_id, is_approved: newStatus }))
      .unwrap()
      .then(() => {
        toast.success(`Review ${newStatus === 1 ? 'approved' : 'disapproved'} successfully`);
      })
      .catch((err) => {
        toast.error(err?.message || 'Failed to toggle approval');
      });
  };

  const handleDeleteClick = (id) => {
    setSelectedReviewId(id);
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedReviewId) return;

    try {
      await dispatch(deleteTextReview(selectedReviewId)).unwrap();
      toast.success('Review deleted successfully!');
    } catch (err) {
      toast.error(err?.message || 'Failed to delete review');
    } finally {
      setIsModalOpen(false);
      setSelectedReviewId(null);
    }
  };

  if(reviews.length === 0) return <div className='w-full h-full flex pt-[30px] items-center justify-center
  text-gray-600 text-2xl md:text-3xl
  '>No reviews found!</div>

  return (
    <div className="mt-[30px]">
      <div className="w-full overflow-x-auto">
        <div className="w-full inline-block align-middle">
          <div className="">
            <table className="w-full">
              <thead>
                <tr>
                  {headers.map((item, index) => (
                    <th
                      key={index}
                      className="px-2 sm:px-3 py-3 text-left text-xs sm:text-sm font-medium
                       text-[#000929] whitespace-nowrap border-b-2 "
                    >
                      {item}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {reviews.map((review) => (
                  <tr key={review.textReview_id} className="hover:bg-gray-50">
                    {/* Customer Name */}
                    <td className="px-2 w-[16%] sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                      {/* {review.first_name} {review.last_name} */}
                      {review.username}
                    </td>

                    <td className="px-2 sm:px-3 py-3 text-xs sm:text-sm text-[#656565] break-words">
                      {review.email}
                    </td>

                    {/* Description */}
                    <td className="px-2 sm:px-3 py-3 text-xs sm:text-sm text-[#656565] break-words">
                      {review.description}
                    </td>
                    {/* Title */}
                    <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                      {new Date(review.created_at).toLocaleString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}{' '}
                    </td>

                    {/* Status Toggle */}
                    <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                      <CityToggleSwitch
                        isActive={review.is_approved === 1}
                        onToggle={() => handleToggle(review)}
                      />
                    </td>

                    {/* Action: Delete */}
                    <td className="px-2 sm:px-3 py-3 whitespace-nowrap text-xs sm:text-sm">
                      <div className="flex justify-start">
                        <Image
                          src={deleteIcon}
                          alt="deleteIcon"
                          width={23}
                          height={23}
                          className="cursor-pointer min-w-[20px]"
                          onClick={() => handleDeleteClick(review.textReview_id)}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        entityType="Review"
        entity="review"
      />
    </div>
  );
};

export default TextReviewTable;
