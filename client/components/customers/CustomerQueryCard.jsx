'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import replyIcon from '@/public/logos/queryIcon/reply_icon.svg';
import { useSelector } from 'react-redux';
import ReplyModal from '../modal/ReplyModal';

const CustomerQueryCard = () => {
  const { data } = useSelector((state) => state.customerDetails);
  const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
  const [selectedQuery, setSelectedQuery] = useState(null);

  const handleOpenReplyModal = (query) => {
    setSelectedQuery(query);
    setIsReplyModalOpen(true);
  };

  const handleCloseReplyModal = () => {
    setIsReplyModalOpen(false);
    setSelectedQuery(null);
  };

  return (
    <div className="mt-[49px]">
      <h2 className="text-[#000929] text-[14px] md:text-xl font-semibold mb-4">
        Customer Queries <span className='text-[#AEAEAE] font-weight-five'>({data?.queries?.length})</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[8px]">
        {data?.queries.map((item, index) => (
          <div
            key={index}
            className="bg-[#F4F4F4] rounded-xl border border-[#B3B3B3] flex flex-col justify-between min-h-[280px]"
          >
            <div className="p-[16px]">
              <p className="text-sm whitespace-nowrap text-[#000929]">
                Customer Name:{" "}
                <span className="font-normal text-[#656565]">
                  {data ? `${data?.username}` : ''}
                </span>
              </p>
              <p className="text-sm text-[#000929] text-justify">
                Query No.:{' '}
                <span className="font-normal text-[#656565]">{data ? item?.query_id : ''}</span>
              </p>
              <p className="text-sm text-[#000929]">
                Date:{' '}
                <span className="font-normal text-[#656565]">
                  {data
                    ? new Date(item?.created_at).toLocaleString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })
                    : ''}
                </span>
              </p>
              <div className="mt-6">
                <p className="text-sm text-[#000929]">Query :</p>
                <p className="text-sm mt-1 text-[#656565]">
                  {item && item?.query_text
                    ? item.query_text.length > 160
                      ? item.query_text.slice(0, 160) + '...'
                      : item.query_text
                    : ''}
                </p>
              </div>
            </div>
            <div 
              className="flex justify-end mt-4 pb-2 pr-2 cursor-pointer"
              onClick={() => handleOpenReplyModal(item)}
            >
              <Image src={replyIcon} alt="share" width={25} height={20} />
            </div>
          </div>
        ))}
      </div>

      {selectedQuery && (
        <ReplyModal
          isOpen={isReplyModalOpen}
          onClose={handleCloseReplyModal}
          query={selectedQuery.query_text}
          time={selectedQuery.created_at}
          name={data?.username}
          userid={selectedQuery.query_id}
          replyEmail={data?.email}
        />
      )}
    </div>
  );
};

export default CustomerQueryCard;