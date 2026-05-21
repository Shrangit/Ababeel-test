'use client';
import React from 'react';
import Image from 'next/image';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import defaultProfile from '@/public/default-profile.png';

const ViewStaffDetails = ({ isOpen, onClose, staffDetail }) => {
  if (!isOpen || !staffDetail) return null;

  const { image_url, name, email, permissions = [], contact_info = {} } = staffDetail;

  const { contact_email, phone_no, linked_in, whatsapp_no } = contact_info;

  console.log('link -> ');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="relative bg-white rounded-2xl shadow-2xl w-[90%] max-w-lg px-6 py-7 animate-fadeIn">
        {/* Close Icon */}
        <Image
          src={crossIcon}
          alt="close"
          width={22}
          height={22}
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer hover:scale-110 transition"
        />

        {/* Profile Section */}
        <div className="flex flex-col items-center">
          <div className="w-[90px] h-[90px] rounded-full overflow-hidden bg-gray-200 mb-3">
            {image_url ? (
              <Image
                src={image_url}
                alt="staff"
                width={90}
                height={90}
                className="object-cover w-full h-full"
              />
            ) : (
             
                <Image
                  src={defaultProfile}
                  alt="cityImage"
                  width={100}
                  height={100}
                  className="rounded-full object-cover aspect-square"
                />
             
            )}
          </div>
          <p className="text-xl font-semibold text-[#111827]">{name}</p>
          <p className="text-sm text-gray-500">{email}</p>
        </div>

        {/* Divider */}
        <hr className="my-5 border-gray-200" />

        {/* Permissions */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-[#374151] mb-2">Permissions</h4>
          {permissions.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {permissions.map((perm, index) => (
                <span
                  key={index}
                  className="px-3 py-[4px] bg-[#EEF2FF] text-[#4F46E5] text-xs font-medium rounded-full"
                >
                  {perm}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No permissions assigned.</p>
          )}
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-sm font-semibold text-[#374151] mb-2">Contact Information</h4>
          <div className="space-y-1 text-sm text-gray-600">
            {contact_email && (
              <div>
                <span className="font-medium text-gray-700">Email:</span> {contact_email}
              </div>
            )}
            {phone_no && (
              <div>
                <span className="font-medium text-gray-700">Phone:</span> {phone_no}
              </div>
            )}
            {linked_in && (
              <div>
                <span className="font-medium text-gray-700">LinkedIn:</span>{' '}
                <a
                  href={linked_in.startsWith('http') ? linked_in : `https://${linked_in}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline hover:text-blue-700"
                >
                  {linked_in}
                </a>
              </div>
            )}
            {whatsapp_no && (
              <div>
                <span className="font-medium text-gray-700">WhatsApp:</span> {whatsapp_no}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewStaffDetails;
