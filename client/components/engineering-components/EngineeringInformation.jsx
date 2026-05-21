'use client';

import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaEnvelope, FaLinkedin, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import UploadCaseStudy from './UploadCaseStudy';
import { useDispatch, useSelector } from 'react-redux';
import { getAllSiteNames } from '@/redux/store/features/sites/siteSlice';
import SiteDropdown from '../popertyComponents/SiteDropdown';
import {
  createEngineer,
  getSingleEngineer,
  updateEngineer,
} from '@/redux/store/features/engineers/engineerSlice';
import { toast } from 'sonner';
import { useRouter, useSearchParams } from 'next/navigation';
import { getCurrentUser } from '@/utils/permissions';

export default function EngineeringInformation({ imageUrl, existingImageUrl, engineer_id }) {
  // Site Link Section
  const [siteId, setSiteId] = useState('');
  const [selectedProperty, setSelectedProperty] = useState('');
  const [isPropertyOpen, setIsPropertyOpen] = useState(false);

  // Engineer Section
  const [selectedEngineers, setSelectedEngineer] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [isSpecializationOpen, setIsSpecializationOpen] = useState(false);
  const [Mail, setMail] = useState('');
  const [Phone, setPhone] = useState('');
  const [LinkedIn, setLinkedIn] = useState('');
  const [Whatsapp, setWhatsapp] = useState('');
  const [experiance, setExperiance] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [pdfUrl, setPdfUrl] = useState([]);
  const [Id, setId] = useState('');
  const [price, setPrice] = useState({ min: '', max: '' });

  const { siteNames } = useSelector((state) => state?.site);
  const { selectedEngineer } = useSelector((state) => state?.engineers);
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  const siteStatus = ['Ongoing', 'Upcoming', 'Completed'];
  const specialization = ['Lawyer', 'Civil', 'Architecture', 'Interior Designer'];

  console.log('Selected Engineer -> ', selectedEngineer);
  const currentLoginUser = getCurrentUser();

  const payload = {
    site_id: siteId,
    property_id: 3,
    site_status: selectedProperty,
    engineer_name: selectedEngineers,
    specialization: selectedSpecialization,
    description,
    location,
    experiance,
    is_active: 1,
    min_price: price.min || 0,
    max_price: price.max || 0,
    email: Mail,
    phone: Phone,
    linkedIn: LinkedIn,
    whatsapp_no: Whatsapp,
    image_url: imageUrl || existingImageUrl || null,
    video_url: null,
    pdf_url: pdfUrl || null,
    created_by: currentLoginUser?.id,
  };

  useEffect(() => {
    const id = searchParams.get('engineer_id');
    setId(id);
  }, [Id]);

  const handleUploadEngineer = () => {
    if (engineer_id) {
      const updatePayload = {
        ...payload,
        image_url: imageUrl || existingImageUrl,
        video_url: null || selectedEngineer?.video_url,
      };

      dispatch(updateEngineer({ engineerId: engineer_id, updateData: updatePayload }))
        .unwrap()
        .then(() => {
          toast.success('Engineer updated successfully');
          router.push('/admin/engineering-list');
        })
        .catch(() => {
          toast.error('Failed to update engineer');
        });
    } else {
      dispatch(createEngineer(payload))
        .unwrap()
        .then(() => {
          toast.success('Engineer created successfully');
          router.push('/admin/engineering-list');
        })
        .catch(() => {
          toast.error('Failed to create engineer');
        });
    }
  };

  // Contact link validation functions
  const validateAndOpenEmail = () => {
    if (!Mail) {
      toast.error('Email address not provided');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Mail)) {
      toast.error('Invalid email address');
      return;
    }
    window.open(`mailto:${Mail}`, '_blank');
  };

  const validateAndOpenPhone = () => {
    if (!Phone) {
      toast.error('Phone number not provided');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(Phone)) {
      toast.error('Invalid phone number');
      return;
    }
    window.open(`tel:${Phone}`, '_blank');
  };

  const validateAndOpenLinkedIn = () => {
    if (!LinkedIn) {
      toast.error('LinkedIn URL not provided');
      return;
    }
    if (!LinkedIn.startsWith('https://www.linkedin.com/')) {
      toast.error('Invalid LinkedIn URL');
      return;
    }
    window.open(LinkedIn, '_blank');
  };

  const validateAndOpenWhatsApp = () => {
    if (!Whatsapp) {
      toast.error('WhatsApp number not provided');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(Whatsapp)) {
      toast.error('Invalid WhatsApp number');
      return;
    }
    const formattedWhatsapp = Whatsapp.startsWith('+') ? Whatsapp : `+91${Whatsapp}`;
    window.open(`https://wa.me/${formattedWhatsapp}`, '_blank');
  };

  // Initialize form with engineer data when in edit mode
  useEffect(() => {
    if (engineer_id && selectedEngineer) {
      // Set site ID from the first site in the sites array (0th index)
      const sites = selectedEngineer?.sites || [];
      const lastSiteId = sites.length > 0 ? sites[sites.length - 1]?.site_id : '';
      setSiteId(lastSiteId);

      setSelectedProperty(selectedEngineer?.site_status || '');
      setSelectedEngineer(selectedEngineer?.engineer_name || '');
      setSelectedSpecialization(selectedEngineer?.specialization || '');
      setDescription(selectedEngineer?.description || '');
      setLocation(selectedEngineer?.location || '');
      setExperiance(selectedEngineer?.experiance || '');
      setPrice({
        min: selectedEngineer?.min_price || '',
        max: selectedEngineer?.max_price || '',
      });
      setMail(selectedEngineer?.email || '');
      setPhone(selectedEngineer?.phone_no || '');
      setLinkedIn(selectedEngineer?.linkedIn || '');
      setWhatsapp(selectedEngineer?.whatsapp_no || '');
      setPdfUrl(selectedEngineer?.pdfUrls || []);
    }
    if (!engineer_id) {
      setSiteId('');
      setSelectedProperty('');
      setSelectedEngineer('');
      setSelectedSpecialization('');
      setDescription('');
      setLocation('');
      setExperiance('');
      setPrice({ min: '', max: '' });
      setMail('');
      setPhone('');
      setLinkedIn('');
      setWhatsapp('');
      setPdfUrl([]);
    }
  }, [selectedEngineer, engineer_id, Id]);

  // Fetch site names and engineer data
  useEffect(() => {
    dispatch(getAllSiteNames());
    if (engineer_id) {
      dispatch(getSingleEngineer(engineer_id));
    }
  }, [dispatch, engineer_id]);

  // ---------- VALIDATIONS ---------- //
  const isEngineerNameValid = /^[A-Z][a-zA-Z\s]{0,29}$/.test(selectedEngineers);
  const isExperienceValid = /^\d+$/.test(experiance);

  // Contact field validations
  const isEmailValid = Mail ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Mail) : true;
  const isPhoneValid = Phone ? /^[6-9]\d{9}$/.test(Phone) : true;
  const isLinkedInValid = LinkedIn ? LinkedIn.startsWith('https://www.linkedin.com/') : true;
  const isWhatsappValid = Whatsapp ? /^[6-9]\d{9}$/.test(Whatsapp) : true;

  // Mandatory fields check
  const isFormValid =
    siteId &&
    selectedProperty &&
    selectedEngineers &&
    selectedSpecialization &&
    description &&
    location &&
    experiance &&
    price.min &&
    price.max &&
    isEngineerNameValid &&
    isExperienceValid;

  return (
    <div className="">
      <h2 className="text-[16px] font-[500] mb-4 text-[#000929] mt-8">Link Site</h2>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* site name */}
        <div>
          <SiteDropdown
            siteList={siteNames}
            setSiteId={setSiteId}
            onChange={(siteId) => setSiteId(siteId)}
            selectedValue={siteId}
          />
        </div>
        {/* site status*/}
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Site Status</label>
          <div className="relative w-full">
            <button
              type="button"
              onClick={() => setIsPropertyOpen(!isPropertyOpen)}
              className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
            >
              {selectedProperty || 'Select Site Status'}
              <span
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${
                  isPropertyOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
                }`}
              >
                <ChevronDown size={20} />
              </span>
            </button>
            {isPropertyOpen && (
              <ul className="absolute z-10 border-b mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {siteStatus.map((link, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedProperty(link);
                      setIsPropertyOpen(false);
                    }}
                    className={`px-4 py-2 text-sm cursor-pointer border-[1px] border-b hover:bg-[#F1F0FE] ${
                      selectedProperty === link ? 'bg-gray-100' : ''
                    }`}
                  >
                    {link}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <p className="text-[16px] font-[500] mb-4 text-[#000929]"> Add Engineer Information </p>
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* engineer name */}
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Engineer Name</label>
          <div className="relative w-full">
            <input
              type="text"
              value={selectedEngineers}
              onChange={(e) => setSelectedEngineer(e.target.value)}
              maxLength={30}
              className={`w-full p-[6.5px] pl-4 border-1 rounded-md ${
                selectedEngineers && !isEngineerNameValid ? 'border-red-500' : 'border-[#D0D5DD]'
              }`}
              placeholder="Enter Engineer Name"
              required
            />
            {selectedEngineers && !isEngineerNameValid && (
              <span className="text-xs text-red-500 mt-1 block">
                Must start with a capital letter, max 30 characters
              </span>
            )}
          </div>
        </div>

        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">
            Experience (in years)
          </label>
          <div className="relative w-full">
            <input
              type="text"
              value={experiance}
              onChange={(e) => setExperiance(e.target.value)}
              className={`w-full p-[6.5px] pl-4 border-1 rounded-md ${
                experiance && !isExperienceValid ? 'border-red-500' : 'border-[#D0D5DD]'
              }`}
              placeholder="Enter Experience years"
              required
            />
            {experiance && !isExperienceValid && (
              <span className="text-xs text-red-500 mt-1 block">Enter a valid number</span>
            )}
          </div>
        </div>
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Location</label>
          <div className="relative w-full">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-[6.5px] pl-4 border-1 border-[#D0D5DD] rounded-md"
              placeholder="Enter Location"
              required
            />
          </div>
        </div>

        {/* Price range */}
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Charges</label>
          <div className="flex items-center gap-2 w-full">
            <input
              type="number"
              value={price.min}
              onChange={(e) => setPrice({ ...price, min: e.target.value })}
              className="w-1/2 p-[6.5px] pl-4 border-1 border-[#D0D5DD] rounded-md"
              placeholder="Min"
              required
            />
            <span className="text-[#818181]">-</span>
            <input
              type="number"
              value={price.max}
              onChange={(e) => setPrice({ ...price, max: e.target.value })}
              className="w-1/2 p-[6.5px] pl-4 border-1 border-[#D0D5DD] rounded-md"
              placeholder="Max"
              required
            />
          </div>
        </div>

        {/* Specialization */}
        <div>
          <label className="text-sm text-[#818181] font-medium mb-1 block">Specialization</label>
          <div className="relative w-full">
            <button
              type="button"
              onClick={() => setIsSpecializationOpen(!isSpecializationOpen)}
              className="w-full text-left border border-gray-300 rounded-md px-4 py-2 text-sm bg-white relative"
            >
              {selectedSpecialization || 'Select Specialization'}
              <span
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${
                  isSpecializationOpen ? 'rotate-180 text-[#7065F0]' : 'rotate-0 text-[#818181]'
                }`}
              >
                <ChevronDown size={20} />
              </span>
            </button>
            {isSpecializationOpen && (
              <ul className="absolute z-10 border-b mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {specialization.map((spec, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedSpecialization(spec);
                      setIsSpecializationOpen(false);
                    }}
                    className={`px-4 py-2 text-sm cursor-pointer border-[1px] border-b hover:bg-[#F1F0FE] ${
                      selectedSpecialization === spec ? 'bg-gray-100' : ''
                    }`}
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Engineer Description */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Engineer Description</label>
        <textarea
          maxLength={200}
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={`w-full border rounded-md px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-indigo-200 ${
            description.length >= 200 ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter Description"
        ></textarea>
        <div
          className={`text-sm text-right mt-1 ${
            description.length >= 200
              ? 'text-red-500'
              : description.length >= 180
                ? 'text-yellow-500'
                : 'text-gray-400'
          }`}
        >
          {description.length}/200
        </div>
      </div>

      {/* Contact Links */}
      <label className="block text-[16px] font-[500] mb-1">
        Add Contact Link <span className="text-xs text-[#A5A5A5] font-light">(Optional)</span>
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mail ID */}
        <div>
          <label className="block text-sm text-[#000929] mb-1">Mail ID</label>
          <div className="relative">
            <div className="flex items-center">
              <FaEnvelope 
                className={`absolute left-3 top-3 transform cursor-pointer ${
                  Mail && isEmailValid ? 'text-[#7062FF] hover:text-[#5a52d4]' : 'text-gray-400'
                }`}
                onClick={validateAndOpenEmail}
                title={Mail && isEmailValid ? "Click to send email" : "Email not available"}
              />
              <input
                disabled={engineer_id}
                type="email"
                value={Mail}
                onChange={(e) => setMail(e.target.value)}
                placeholder="Enter Mail"
                className={`w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                  Mail && !isEmailValid ? 'border-red-500' : ''
                }`}
              />
            </div>
            {Mail && !isEmailValid && (
              <span className="text-xs text-red-500 mt-1 block">Enter a valid email address</span>
            )}
          </div>
        </div>

        {/* Phone No. */}
        <div>
          <label className="block text-sm text-[#000929] mb-1">Phone No.</label>
          <div className="relative">
            <div className="flex items-center">
              <FaPhoneAlt 
                className={`absolute left-3 top-3 transform cursor-pointer ${
                  Phone && isPhoneValid ? 'text-[#7062FF] hover:text-[#5a52d4]' : 'text-gray-400'
                }`}
                onClick={validateAndOpenPhone}
                title={Phone && isPhoneValid ? "Click to call" : "Phone number not available"}
              />
              <input
                type="text"
                value={Phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="00000 00000"
                className={`w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                  Phone && !isPhoneValid ? 'border-red-500' : ''
                }`}
              />
            </div>
            {Phone && !isPhoneValid && (
              <span className="text-xs text-red-500 mt-1 block">
                Enter a valid 10-digit phone number
              </span>
            )}
          </div>
        </div>

        {/* LinkedIn */}
        <div>
          <label className="block text-sm text-[#000929] mb-1">LinkedIn</label>
          <div className="relative">
            <div className="flex items-center">
              <FaLinkedin 
                className={`absolute left-3 top-3 cursor-pointer ${
                  LinkedIn && isLinkedInValid ? 'text-[#7062FF] hover:text-[#5a52d4]' : 'text-gray-400'
                }`}
                onClick={validateAndOpenLinkedIn}
                title={LinkedIn && isLinkedInValid ? "Click to open LinkedIn profile" : "LinkedIn URL not available"}
              />
              <input
                type="url"
                value={LinkedIn}
                onChange={(e) => setLinkedIn(e.target.value)}
                placeholder="Enter LinkedIn Profile URL"
                className={`w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                  LinkedIn && !isLinkedInValid ? '' : ''
                }`}
              />
            </div>
            {LinkedIn && !isLinkedInValid && (
              <span className="text-xs text-red-500 mt-1 block">
                Must start with https://www.linkedin.com/
              </span>
            )}
          </div>
        </div>

        {/* WhatsApp No. */}
        <div>
          <label className="block text-sm text-[#000929] mb-1">WhatsApp No.</label>
          <div className="relative">
            <div className="flex items-center">
              <FaWhatsapp 
                className={`absolute left-3 top-3 cursor-pointer ${
                  Whatsapp && isWhatsappValid ? 'text-[#7062FF] hover:text-[#5a52d4]' : 'text-gray-400'
                }`}
                onClick={validateAndOpenWhatsApp}
                title={Whatsapp && isWhatsappValid ? "Click to open WhatsApp chat" : "WhatsApp number not available"}
              />
              <input
                type="text"
                value={Whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="00000 00000"
                className={`w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                  Whatsapp && !isWhatsappValid ? '' : ''
                }`}
              />
            </div>
            {Whatsapp && !isWhatsappValid && (
              <span className="text-xs text-red-500 mt-1 block">
                Enter a valid 10-digit WhatsApp number
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Uploads + Buttons */}
      <UploadCaseStudy setPdfUrl={setPdfUrl} initialUrls={pdfUrl} />

      <div className="flex flex-col sm:flex-row items-center justify-start w-full gap-4 sm:gap-6 mt-10 mb-4">
        <button
          className={`rounded-[5.6px] text-sm px-6 py-2 border transition-all w-full sm:w-[213px] whitespace-nowrap text-white cursor-pointer ${
            isFormValid ? 'bg-[#7065F0]' : 'bg-gray-400 cursor-not-allowed'
          }`}
          onClick={handleUploadEngineer}
          disabled={!isFormValid}
        >
          {engineer_id ? 'Update details' : 'Add engineer'}
        </button>
        <button
          className="rounded-[5.6px] text-sm px-6 py-2 border transition-all w-full sm:w-[213px] whitespace-nowrap cursor-pointer text-[#DC362E] bg-red-100  border-[#DC362E]"
          onClick={() => router.push('/admin/engineering-list')}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}