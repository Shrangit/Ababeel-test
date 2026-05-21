'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
// import CityToggleSwitch from './CityToggleSwitch';
import Spinner from '../common/Spinner';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import editIcon from '@/public/citylogos/edit_icon.svg';
import { toast } from 'sonner';
import TestimonialStatusDropdown from './TestimonialStatusDropdown';
import StarRatingDisplay from './StarRatingDisplay';
import {
  deleteTestimonial,
  toggleTestimonialStatus,
} from '@/redux/store/features/testimonial/testimonialSlice';
import defaultProfile from '@/public/default-profile.png';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import ViewTestimonialDetails from './ViewTestimonialDetails';

const TestimonialTable = ({ headers, testimonials, loading, page }) => {
  const [statusMap, setStatusMap] = useState({});
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const router = useRouter();
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [isViewDetailOpen, setIsViewDetailOpen] = useState(false);


  useEffect(() => {
    const initialMap = {};
    testimonials.forEach((t) => {
      initialMap[t.id] = t.is_approved === 1 ? 'Approved' : 'Draft';
    });
    setStatusMap(initialMap);
  }, [testimonials]);

  const handleStatusChange = async (id, newStatus) => {
    const is_approved = newStatus === 'Approved' ? 1 : 0;

    dispatch(toggleTestimonialStatus({ id, is_approved }))
      .unwrap()
      .then((res) => {
        setStatusMap((prev) => ({
          ...prev,
          [id]: newStatus,
        }));
        toast.success(`Testimonial marked as ${newStatus}`);
      })
      .catch((err) => {
        toast.error('Failed to update testimonial status');
        console.error(err);
      });
  };

  const handleDeleteTestimonial = (id) => {
    setIsModalOpen(true);
    setSelectedId(id);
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
              {testimonials?.length === 0 ? (
                <tr>
                  <td
                    colSpan={headers.length}
                    className="text-center text-gray-500 py-6 text-[18px]"
                  >
                    No Testimonial Found.
                  </td>
                </tr>
              ) : (
                testimonials?.map((testimonial) => {
                  const { id, image_url, customer_name, property_name, created_at, rating } =
                    testimonial;

                  return (
                    <tr key={id}>
                      <td className="whitespace-nowrap px-2 py-0.5 md:px-0 text-[14px] text-[#656565]">
                        {image_url ? (
                          <Image
                            src={image_url}
                            alt="cityImage"
                            width={50}
                            height={50}
                            className="rounded-full object-cover aspect-square h-12"
                          />
                        ) : (
                          <Image
                            src={defaultProfile}
                            alt="cityImage"
                            width={50}
                            height={50}
                            className="rounded-full object-cover aspect-square"
                          />
                        )}
                      </td>
                      <td className="sm:px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        {customer_name}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        {property_name}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        <StarRatingDisplay rating={rating} />
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                        {new Date(created_at).toLocaleString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}{' '}
                      </td>
                      <td className="pl-[10px]">
                        <TestimonialStatusDropdown
                          status={statusMap[testimonial.id] || 'Draft'}
                          onChange={(newStatus) => handleStatusChange(testimonial.id, newStatus)}
                        />
                      </td>
                      <td className="px-2 sm:px-3 py-3 align-center whitespace-nowrap text-xs sm:text-sm text-[#7065F0] w-[12%]">
                        <div className="flex flex-col md:flex-wrap lg:flex-row items-center gap-2">
                          <Image
                            src={deleteIcon}
                            alt="deleteIcon"
                            width={26}
                            height={26}
                            className="cursor-pointer"
                            onClick={() => handleDeleteTestimonial(id)}
                          />
                          <Image
                            src={detailEyeIcon}
                            alt="detailEyeIcon"
                            width={26}
                            height={26}
                            className="cursor-pointer"
                            onClick={() => {
                              setSelectedTestimonial(testimonial);
                              setIsViewDetailOpen(true);
                            }}
                          />
                          <Image
                            src={editIcon}
                            alt="editIcon"
                            width={18}
                            height={18}
                            onClick={() =>
                              router.push(`/admin/add-testimonial/?testimonial_id=${id}`)
                            }
                            className="cursor-pointer"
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
      )}

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteTestimonial(selectedId));
          toast.success('Testimonial deleted');
          setIsModalOpen(false);
        }}
        entityType="Testimonial"
        entity="testimonial"
      />

      <ViewTestimonialDetails
        isOpen={isViewDetailOpen}
        onClose={() => setIsViewDetailOpen(false)}
        testimonial={selectedTestimonial}
      />
    </div>
  );
};

export default TestimonialTable;
