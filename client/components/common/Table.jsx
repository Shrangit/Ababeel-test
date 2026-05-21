'use client';
import React, { useEffect, useState } from 'react';
import Spinner from './Spinner';
import StatusDropdown from '../queryComponent/StatusDropdown';
import Image from 'next/image';
import replyIcon from '@/public/logos/queryIcon/reply_icon.svg';
import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import detailEyeIcon from '@/public/logos/queryIcon/detail_eye_icon.svg';
import DeleteConfirmationModal from '../modal/DeleteConfirmationModal';
import axiosClient from '@/lib/utils/axiosClient';
import { toast } from 'sonner';
import ShareModal from '../modal/ShareModal';
import ReplyModal from '../modal/ReplyModal';
import { useRouter } from 'next/navigation';
import Pagination from './Pagination';

const Table = ({
  headers = [],
  endpoint,
  searchTerm,
  statusFilter,
  sortOption,
  fromDate,
  toDate,
}) => {
  const [fullData, setFullData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);

  // selected query data show in the modal
  const [selectedQuery, setSelectedQuery] = useState('');
  const [username, setUserName] = useState('');
  const [time, setTime] = useState('');
  const [userId, setUserId] = useState('');
  const [replyEmail, setreplyEmail] = useState('');

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      const fetchData = async () => {
        try {
          setLoading(true);
          const res = await axiosClient.get(endpoint, {
            params: {
              search: searchTerm,
              ...statusFilter,
              dateFilter: sortOption,
              fromDate: fromDate,
              toDate: toDate,
            },
          });

          const rawData = res?.data?.data || [];
          setFullData(rawData);
          setCurrentPage(1);
          setTotalPages(Math.ceil(rawData.length / limit));
          setFilteredData(rawData.slice(0, limit));
        } catch (err) {
          console.error('Error loading table data:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, 1000);

    return () => clearTimeout(delayDebounce);
  }, [endpoint, searchTerm, statusFilter, sortOption, fromDate, toDate]);

  const router = useRouter();

  useEffect(() => {
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    setFilteredData(fullData.slice(startIndex, endIndex));
    setTotalPages(Math.ceil(fullData.length / limit));
  }, [currentPage, fullData]);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  return (
    <div>
      {loading ? (
        <div className="p-6 text-gray-500">
          <div className="w-full h-full flex items-center justify-center">
            <Spinner />
          </div>
        </div>
      ) : (
        <>
          <div className="w-full overflow-x-auto scrollbar-hide">
            <table className="min-w-[600px] w-full">
              <thead className="boder border-b-2">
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
                {filteredData?.length === 0 ? (
                  <tr>
                    <td
                      colSpan={headers.length}
                      className="text-center text-gray-500 py-6 text-[18px]"
                    >
                      No query found.
                    </td>
                  </tr>
                ) : (
                  filteredData?.map((item, ind) => {
                    const { query_id, query_text, is_resolved, created_at, username } = item;

                    return (
                      <tr key={ind} className="hover:bg-gray-50 scrollbar-hide">
                        <td className="px-4 py-4 align-top whitespace-nowrap text-[14px] text-[#656565]">
                          {query_id}
                        </td>
                        <td className="px-4 sm:px-4 py-4 align-top whitespace-nowrap text-xs sm:text-sm text-[#656565]">
                          {username}
                        </td>
                        <td className="px-4 py-4 text-[14px] text-[#656565] flex flex-col">
                          <span className="max-w-[450px] min-w-[350px] break-words whitespace-normal">
                            {query_text}
                          </span>
                          <span className="flex justify-end pt-2 cursor-pointer">
                            {/* <Image
                              src={replyIcon}
                              alt="replyIcon"
                              className="w-[28px]"
                              onClick={() => {
                                setSelectedQuery(query_text);
                                setUserName(username);
                                setTime(created_at);
                                setUserId(query_id);
                                setreplyEmail(item.email);
                                setIsReplyModalOpen(true);
                              }}
                            /> */}
                            
                            <Image
                              src={replyIcon}
                              alt="replyIcon"
                              className="w-[28px]"
                              onClick={() => {
                                // consider is_resolved could be number, string or boolean
                                const resolved =
                                  item?.is_resolved === 1 ||
                                  item?.is_resolved === '1' ||
                                  item?.is_resolved === true;

                                if (!resolved) {
                                  // query is closed
                                  toast.error('This query is closed');
                                  return;
                                }

                                setSelectedQuery(query_text);
                                setUserName(username);
                                setTime(created_at);
                                setUserId(query_id);
                                setreplyEmail(item.email);
                                setIsReplyModalOpen(true);
                              }}
                            />
                          </span>
                        </td>
                        <td className="px-4 py-4 align-top whitespace-nowrap text-[14px] text-[#656565]">
                          {new Date(created_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: false,
                          })}
                        </td>
                        <td className="px-4 py-4 align-top whitespace-nowrap">
                          <StatusDropdown
                            currentStatus={is_resolved}
                            id={query_id}
                            onUpdate={(newStatus) => {
                              setFullData((prevData) =>
                                prevData.map((row) =>
                                  row.query_id === query_id
                                    ? { ...row, is_resolved: newStatus }
                                    : row
                                )
                              );
                            }}
                          />
                        </td>
                        <td className="w-[130px] px-2 sm:px-3 py-3 align-top whitespace-nowrap text-xs sm:text-sm text-[#7065F0]">
                          <div className="flex flex-col md:flex-wrap lg:flex-row items-center gap-2">
                            <Image
                              src={shareIcon}
                              alt="shareIcon"
                              className="cursor-pointer w-[24px] h-[24px] items-center mt-[0.9px]"
                              onClick={() => {
                                setSelectedId(query_id);
                                setIsShareModalOpen(true);
                              }}
                            />
                            <Image
                              src={deleteIcon}
                              alt="deleteIcon"
                              className="cursor-pointer w-[26px] h-[26px]"
                              onClick={() => handleDeleteClick(query_id)}
                            />
                            <Image
                              src={detailEyeIcon}
                              alt="detailEyeIcon"
                              className="cursor-pointer w-[26px] h-[26px]"
                              onClick={() => router.push(`/admin/query-detail/${query_id}`)}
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

          {/* Pagination */}
          <div className="mb-4">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              limit={limit}
              totalItems={fullData.length}
            />
          </div>
        </>
      )}

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={async () => {
          try {
            await axiosClient.post('/query/delete-query', {
              id: selectedId,
            });
            const updatedFullData = fullData.filter((item) => item.query_id !== selectedId);
            setFullData(updatedFullData);
            setTotalPages(Math.ceil(updatedFullData.length / limit));
            const startIndex = (currentPage - 1) * limit;
            const endIndex = startIndex + limit;
            setFilteredData(updatedFullData.slice(startIndex, endIndex));
            // Adjust current page if necessary
            if (
              updatedFullData.length > 0 &&
              currentPage > Math.ceil(updatedFullData.length / limit)
            ) {
              setCurrentPage(Math.ceil(updatedFullData.length / limit));
            }
            toast.success(`Query deleted`);
            setIsModalOpen(false);
          } catch (err) {
            toast.error('Server error');
            console.error('Failed to delete:', err);
          }
        }}
        entityType="Query"
        entity="query"
      />

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        selectedRow={filteredData.find((item) => item.query_id === selectedId)}
      />

      <ReplyModal
        isOpen={isReplyModalOpen}
        onClose={() => setIsReplyModalOpen(false)}
        query={selectedQuery}
        name={username}
        time={time}
        userid={userId}
        replyEmail={replyEmail}
      />
    </div>
  );
};

export default Table;
