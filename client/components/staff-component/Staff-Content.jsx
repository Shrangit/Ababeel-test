import React, { useState, useEffect } from 'react';
import { FaEnvelope, FaLinkedin, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

export default function StaffContect({ onDataChange, singleStaff }) {
  const [contact_email, setContact_email] = useState('');
  const [phone_no, setPhone_no] = useState('');
  const [linked_in, setLinked_in] = useState('');
  const [whatsapp_no, setWhatsapp_no] = useState('');

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (singleStaff?.contact_info) {
      setContact_email(singleStaff.contact_info.contact_email || '');
      setPhone_no(singleStaff.contact_info.phone_no || '');
      setLinked_in(singleStaff.contact_info.linked_in || '');
      setWhatsapp_no(singleStaff.contact_info.whatsapp_no || '');
    }

    if (!singleStaff) {
      setContact_email('');
      setPhone_no('');
      setLinked_in('');
      setWhatsapp_no('');
    }
  }, [singleStaff]);

  useEffect(() => {
    const data = {
      contact_email,
      phone_no,
      linked_in,
      whatsapp_no,
    };
    onDataChange(data);
  }, [contact_email, phone_no, linked_in, whatsapp_no]);

  // Validation logic
  const validateEmail = (email) => {
    if (!email) return true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    if (!phone) return true;
    return /^[6-9]\d{9}$/.test(phone);
  };

  const validateLinkedIn = (url) => {
    if (!url) return true;
    return url.startsWith('https://www.linkedin.com/');
  };

  const validateWhatsapp = (phone) => {
    if (!phone) return true;
    return /^[6-9]\d{9}$/.test(phone);
  };

  useEffect(() => {
    setErrors({
      contact_email: !validateEmail(contact_email),
      phone_no: !validatePhone(phone_no),
      linked_in: !validateLinkedIn(linked_in),
      whatsapp_no: !validateWhatsapp(whatsapp_no),
    });
  }, [contact_email, phone_no, linked_in, whatsapp_no]);

  return (
    <div className="w-full mx-auto mt-10">
      <h2 className="text-[16px] font-[600] text-[#000929] mb-6">
        Add Contact Link <span className="text-sm text-gray-400 font-normal">(Optional)</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mail ID */}
        {/* <div className="relative">
          <label className="block text-sm text-[#000929] mb-1">Mail ID</label>
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7062FF]" />
            <input
              type="email"
              value={contact_email}
              onChange={(e) => setContact_email(e.target.value)}
              placeholder="Enter Mail"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          {errors.contact_email && (
            <span className="text-xs text-red-500 mt-1 block">Enter a valid email address</span>
          )}
        </div> */}

        {/* Phone No. */}
        <div className="relative">
          <label className="block text-sm text-[#000929] mb-1">Phone No.</label>
          <div className="relative">
            <FaPhoneAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7062FF]" />
            <input
              type="text"
              value={phone_no}
              onChange={(e) => setPhone_no(e.target.value)}
              placeholder="00000 00000"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          {errors.phone_no && (
            <span className="text-xs text-red-500 mt-1 block">
              Enter a valid 10-digit phone number
            </span>
          )}
        </div>

        {/* LinkedIn */}
        <div className="relative">
          <label className="block text-sm text-[#000929] mb-1">LinkedIn</label>
          <div className="relative">
            <FaLinkedin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7062FF]" />
            <input
              type="url"
              value={linked_in}
              onChange={(e) => setLinked_in(e.target.value)}
              placeholder="Enter LinkedIn Profile URL"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          {errors.linked_in && (
            <span className="text-xs text-red-500 mt-1 block">
              Must start with https://www.linkedin.com/
            </span>
          )}
        </div>

        {/* WhatsApp No. */}
        <div className="relative">
          <label className="block text-sm text-[#000929] mb-1">Whatsapp No.</label>
          <div className="relative">
            <FaWhatsapp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7062FF]" />
            <input
              type="text"
              value={whatsapp_no}
              onChange={(e) => setWhatsapp_no(e.target.value)}
              placeholder="00000 00000"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          {errors.whatsapp_no && (
            <span className="text-xs text-red-500 mt-1 block">
              Enter a valid 10-digit WhatsApp number
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
