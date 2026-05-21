'use client';
import React, { useEffect } from 'react';
import Avatar1 from '../common/Avater';
import { useDispatch } from 'react-redux';
import {
  clearQueryReplies,
  fetchQueryReplies,
} from '@/redux/store/features/queries/queryRepliesSlice';
import { getRepliesByQueryId } from '@/redux/store/features/queries/queriesSlice';
import { ChevronDown } from 'lucide-react';
import Avatar from 'react-avatar';

const SingleQueryChat = ({ queryid, query }) => {
  const dispatch = useDispatch();

   const user = JSON.parse(localStorage.getItem('loginUser'));

  // fetch replies
  useEffect(() => {
    if (queryid) dispatch(fetchQueryReplies(queryid));

    return () => {
      dispatch(clearQueryReplies());
    };
  }, [queryid]);

 

  let data = query?.replies;

  useEffect(() => {
    if (queryid) {
      dispatch(getRepliesByQueryId({ id: queryid }));
    }
  }, [queryid]);

console.log('query in query chat -> ', query)

  return (
    <div>
      {/* Query Chats */}
      <div className="mt-10">
        <h2 className="font-medium text-[20px] text-[#000929]">Query Chats</h2>

        <div className="mb-[8px] flex w-full items-center justify-center ">
          {/* <div className='bg-[#F1F0FE] cursor-pointer flex rounded-full px-1 py-1 text-[12px] items-center text-[#7065F0]'>
            <span>See Full</span>
            <ChevronDown size={16} className='text-[#7065F0]'/>
          </div> */}
        </div>

        {/* Chat from user */}
        <div className="flex gap-[8px] mb-[16px] ">
          <Avatar
            name={query?.customer?.username || 'name not get'}
            size={30}
            round={true}
             />

          <div className="flex flex-col w-full">
            <div className="flex items-center gap-1 mb-[4px] text-[16px] text-[#7065F0] font-medium">
              <span className="text-[12px] md:text-[14px] lg:text-[16px]">
                {query?.customer?.username || 'name not get'}
              </span>

              <span className="w-[4px] h-[4px] bg-[#000] rounded-full "></span>

              <span className="text-[#A5A5A5] font-normal text-[12px] md:text-[14px] lg:text-[16px]">
                {new Date(query?.created_at).toLocaleString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                })}{' '}
              </span>
            </div>
            <p className="text-[#000929] w-[70%] text-[12px] md:text-[14px] lg:text-[16px] leading-[16px] md:leading-[20px] text-justify ">
              {query?.query_text || 'query not get'}
            </p>
            {data?.map((reply, ind) => {
              return (
                <div key={ind} className={`flex gap-[8px] justify-end ${ind !== 0 ? '' : ''}`}>
                  <div className="flex">
                    <div className="text-[12px] md:text-[14px] lg:text-[16px]">
                      <div className="flex items-center gap-1 justify-end mt-[16px]">
                        <span className="text-[12px] md:text-[14px] lg:text-[16px] text-[#7065F0] font-medium">
                          {user?.name || 'root'}
                        </span>

                        {/* dot */}
                        <span className="w-[4px] h-[4px] bg-[#000] rounded-full"></span>

                        <span className="text-[#A5A5A5] font-normal">
                          {new Date(reply.sent_at).toLocaleString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: false,
                          })}
                        </span>

                        <div className="relative top-1">
                          <Avatar
                          name={user.name}
                          round={true}
                          size={30}
                           />
                        </div>
                      </div>

                      <div className="-mt-1 pr-7">{reply.reply_text}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleQueryChat;
