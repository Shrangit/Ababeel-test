  'use client';
  import Image from 'next/image';
  import React, { useEffect, useState, useRef } from 'react';
  import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
  import gmailIcon from '../../public/logos/queryIcon/gmail_icon.svg';
  import whatsappImage from '../../public/logos/queryIcon/whatsappImage.svg';
  import Avatar1 from '../common/Avater';
  import axiosClient from '@/lib/utils/axiosClient';
  import { toast } from 'sonner';
  import Spinner from '../common/Spinner';
import Avatar from 'react-avatar';
import { getCurrentUser } from '@/utils/permissions';

  const ReplyModal = ({ isOpen, onClose, query, time, name, userid, replyEmail }) => {
    const [replyText, setReplyText] = useState('');
    const [type, setType] = useState('');
    const [loadingType, setLoadingType] = useState(null);
    const [replies, setReplies] = useState([]);
    const [loadingReplies, setLoadingReplies] = useState(false);
    const [loginUser, setLoginUser] = useState(null);
    const messagesEndRef = useRef(null);


    const user = getCurrentUser()

    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
      scrollToBottom();
    }, [replies]);

    const fetchReplies = async () => {
      setLoadingReplies(true);
      try {
        const res = await axiosClient.post('/query/get-replies', { query_id: userid });
        setReplies(res.data.data || []);
      } catch (err) {
        console.error('Error fetching replies:', err);
        toast.error('Failed to load previous replies.');
      } finally {
        setLoadingReplies(false);
      }
    };
    useEffect(() => {
      if (isOpen) {
        fetchReplies();
      }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSendReply = async (selectedType) => {
      if (!replyText.trim()) {
        toast.error('Please enter a reply before sending.');
        return;
      }

      setLoadingType(selectedType);

      try {
        setType(selectedType);

        const response = await axiosClient.post('/query/reply', {
          email: replyEmail,
          subject: `Re: Query #${userid}`,
          query: query,
          reply: replyText,
          query_id: userid,
          type: selectedType,
        });

        toast.success(`Reply sent via ${selectedType}`);
        setReplyText('');
        setLoadingType(null);
        fetchReplies(); // Refresh replies after sending
      } catch (error) {
        console.error('Error sending reply:', error);
        toast.error('Failed to send reply. Please try again.');
      }
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[0.1px] p-3 md:p-0">
        <div className="w-[350px] h-[540px] md:w-[454px] lg:w-[454px] xl:w-[454px] md:h-[540px] lg:h-[540px] xl:h-[540px] bg-white relative rounded-[16px] shadow-lg pt-[40px] px-[40px]">
          {/* Close Icon */}
          <Image
            src={crossIcon}
            alt="Close"
            className="w-[28px] cursor-pointer absolute right-[16px] top-[16px]"
            onClick={onClose}
          />

          {/* Title */}
          <h2 className="text-[#000929] font-semibold text-[24px] mb-[24px] -tracking-[1%]">Reply Query</h2>

          {/* Chat Container - Only added overflow and height */}
          <div className="flex gap-[8px] mb-[16px] max-h-[300px] overflow-y-auto scrollbar-hide">
            <Avatar
            name={name}
            className='rounded-full'
                              size={30}
             />
            <div className="flex flex-col w-[340px]">
              <div className="flex items-center gap-1 mb-[4px] text-[12px] text-[#7065F0] font-medium">
                <span>{name}</span>
                <span className="w-[4px] h-[4px] bg-[#000] rounded-full"></span>
                <span className="text-[#A5A5A5] font-normal">
                  {new Date(time).toLocaleString('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                  })}
                </span>
              </div>
              <p className="text-[#000929] text-[12px] leading-[16px] text-justify">{query}</p>
              {replies.map((reply, ind) => {
                return (
                  <div
                    key={ind}
                    className={`flex gap-[8px] justify-end ${ind !== 0 ? '' : ''}`}
                  >
                    <div className="flex">
                      <div className="text-[12px]">
                        <div className="flex items-center gap-1 justify-end mt-[7px]">
                          <span className="text-[12px] text-[#7065F0] font-medium">
                            {user?.name || 'root'}
                          </span>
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
                              className='rounded-full'
                              size={30}
                              name={user?.name || 'root'}
                            /> 
                            {/* add here avatar */}
                          </div>
                        </div>
                      <div className={`-mt-1 pr-7 ${ind ===replies.length-1 && 'mb-3'} `}>{reply.reply_text}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Reply Input and Buttons - Exactly the same */}
          <div className="absolute bottom-[24px] left-[40px] right-[40px]">
            <label className="text-[#17181C] text-[16px] font-medium mb-[8px] block pl-1">
              Reply
            </label>
            <textarea
              placeholder="Reply Query"
              className="w-full h-[69px] pl-[14px] pt-[6px] text-[14px] text-[#000]
              border rounded-[7px] resize-none bg-[#F4F5F5]"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
            />
            <div className="flex items-center gap-[12px] mt-[12px] justify-end">
              <button
                onClick={() => handleSendReply('EMAIL')}
                disabled={loadingType === 'EMAIL'}
                className="flex items-center gap-[12px] px-[16px] py-[3px]
                  border border-[#BDB8F8] rounded-[24px] bg-[#EEEBFD] text-[16px] text-[#17181C] cursor-pointer"
              >
                Send
                {loadingType === 'EMAIL' ? (
                  <Spinner />
                ) : (
                  <Image src={gmailIcon} alt="Gmail" width={22} height={22} />
                )}
              </button>
              <button
                onClick={() => handleSendReply('WHATSAPP')}
                disabled={loadingType === 'WHATSAPP'}
                className="flex items-center gap-2 px-[16px]
                  border border-[#BDB8F8] py-[3px] rounded-[24px] bg-[#EEEBFD] text-[16px] text-[#17181C] cursor-pointer"
              >
                Send
                {loadingType === 'WHATSAPP' ? (
                  <Spinner />
                ) : (
                  <Image src={whatsappImage} alt="WhatsApp" width={23} height={23} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default ReplyModal;