'use client';
// import { Trash, Pencil, Share2, Mail, Linkedin, Phone, MessageSquare, MapPin } from 'lucide-react';
import EngineeringList from '@/components/engineering-components/engineering-list';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteEngineer, getSingleEngineer } from '@/redux/store/features/engineers/engineerSlice';
import { useParams, usePathname, useRouter } from 'next/navigation';
import localtionIcon from '@/public/engineerIcon/locationIcon.svg';
import experianceIcon from '@/public/engineerIcon/experianceIcon.svg';
import linkedIn from '@/public/engineerIcon/linkedIn.svg';
import mailIcon from '@/public/engineerIcon/mailIcon.svg';
import phoneIcon from '@/public/engineerIcon/phone.svg';
import whatsapp from '@/public/engineerIcon/whatsapp.svg';
import shareIcon from '@/public/logos/queryIcon/Share_Icone.svg';
import deleteIcon from '@/public/logos/queryIcon/delete_icon.svg';
import EditCityIcon from '@/public/citylogos/editCity.svg';
import Image from 'next/image';
import DeleteConfirmationModal from '@/components/modal/DeleteConfirmationModal';
import strackTraceIcon from '@/public/logos/queryIcon/stacktraceArrow.svg';
import { toast } from 'sonner';
export default function EngineeringInformation() {
  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const router = useRouter();

  const pathname = usePathname(); // gets current path
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const fullUrl = `${baseUrl}${pathname}`;

  const { selectedEngineer } = useSelector((state) => state?.engineers);
  // const { engineer_name, specialization, location,experiance } = selectedEngineer;

  console.log('selected engineer on details page -> ', selectedEngineer);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const handleShare = () => {
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}${pathname}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullUrl);
      toast.success('Profile link copied! Share it with anyone');
    } else {
      toast.error('Failed to copy the URL');
    }

    // WhatsApp-friendly clickable message
    const message = `Check out this engineer profile:\n${fullUrl}`; // Full URL must be on its own line

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

    const popupWidth = 600;
    const popupHeight = 400;
    const left = window.innerWidth / 2 - popupWidth / 2;
    const top = window.innerHeight / 1 - popupHeight / 1;

    window.open(
      whatsappUrl,
      'ShareOnWhatsApp',
      `width=${popupWidth},height=${popupHeight},top=${top},left=${left},toolbar=no,location=no,status=no,menubar=no,scrollbars=yes,resizable=yes`
    );
  };

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getSingleEngineer(id));
  }, [id]);

  const rawWhatsappNumber = selectedEngineer?.whatsapp_no || '';

  // Remove spaces, +, -, etc. (sirf digits rakhega)
  let sanitizedNumber = rawWhatsappNumber.replace(/\D/g, '');

  // Agar already 91 se start ho raha hai to dubara 91 add na ho
  if (sanitizedNumber.startsWith('91') && sanitizedNumber.length === 12) {
    sanitizedNumber = sanitizedNumber.slice(2);
  }

  // Final WhatsApp link with +91
  const whatsappLink = `https://wa.me/91${sanitizedNumber}`;

  return (
    <div className="w-full py-3 px-6">
      <div className=" flex w-full pl-9 items-center gap-2">
        <span
          className="font-medium text-[16px] md:text-[20px] text-[#8E8E8E] cursor-pointer"
          onClick={() => router.push('/admin/engineering-list')}
        >
          Engineer List
        </span>
        <div className="flex gap-2 items-center">
          <Image src={strackTraceIcon} alt="arrowIcon" className="w-3 h-3" />
          <span className="text-[#000929] text-[16px] md:text-[20px] font-medium">
            Engineer Detail
          </span>
        </div>
      </div>

      <div className="flex flex-col mt-2 w-full h-full min-h-[700px] px-4 md:px-8 lg:px-8 xl:px-8 bg-white rounded-[34px] pt-[34px] border-[0.5px] border-[#D3CFFA] md:flex-row items-start gap-6">
        {/* Left Section */}
        <div className="w-full flex flex-col gap-4">
          {/* Avatar and Basic Info */}
          <div className="flex flex-col md:flex-row lg:flex-row xl:flex-row justify-between items-start w-full">
            {/* Avatar + Info */}
            <div className="flex flex-col md:flex-row lg:flex-row xl:flex-row gap-4 items-center">
              {/* className="w-[133px] h-[133px] rounded-full object-cover" */}
              <Image
                src={
                  selectedEngineer?.image_url?.startsWith('http')
                    ? selectedEngineer.image_url
                    : '/default.jpg'
                }
                alt="engineer_image"
                width={100}
                height={100}
                className="w-[133px] h-[133px] rounded-full object-cover"
              />
              <div>
                <span className="text-xs bg-[#F1F0FE] text-[#7065F0] px-2 py-1 rounded font-medium">
                  {selectedEngineer?.specialization}
                </span>
                <h2 className="text-[24px] font-[500] mt-1 text-[#3C3C3C]">
                  {selectedEngineer?.engineer_name}
                </h2>
                <div className=" items-center text-[#3C3C3C] text-sm  gap-2 pt-[16px]">
                  <span className="flex gap-0.5 items-center justify-start">
                    <Image src={localtionIcon} alt="localitionIcon" height={23} width={23} />
                    {selectedEngineer?.location}, IN
                  </span>
                  <span className="flex gap-2 items-center justify-start ">
                    <Image src={experianceIcon} alt="engineerGraphIcon" height={22} width={22} />
                    {/* <img src="/logos/queryIcon/EngineerGraph.svg" className="w-[24px] h-[24px]" /> */}
                    {selectedEngineer?.experiance} Year of Experience
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 mt-2">
              <button
                className="flex justify-center items-center bg-[#FCE6E6] border
                             border-[#FF3B30] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
                onClick={() => handleDeleteClick(id)}
              >
                <Image src={deleteIcon} alt="delete" className="w-[20px] h-[20px]" />
              </button>
              <button
                className="flex justify-center items-center bg-[#F1F0FE] border
                             border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
                onClick={() => router.push(`/admin/add-engineering?engineer_id=${id}`)}
              >
                <Image src={EditCityIcon} alt="edit" className="w-[17px] h-[18px]" />
              </button>
              <button
                onClick={handleShare}
                className="flex justify-center items-center bg-[#F1F0FE] border 
              border-[#D3CFFA] w-[36px] h-[38px] rounded-lg shadow-md cursor-pointer"
              >
                <Image src={shareIcon} alt="share" className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="w-full mt-[32px]">
            <h3 className="font-[500] mb-[10px] text-[14px]">Description</h3>
            <p className="text-[#818181] text-[14px] font-[400] leading-6 w-full">
              {selectedEngineer?.description}
            </p>
          </div>

          <div className="flex gap-3">
            {/* LinkedIn */}
            <a
              href={selectedEngineer?.linkedIn || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="border p-2 rounded-md text-[#0A66C2] hover:bg-blue-50"
            >
              <Image src={linkedIn} alt="linkedIcon" height={23} width={23} />
            </a>

            {/* Mail */}
            <a
              href={`mailto:${selectedEngineer?.email}`}
              className="border p-2 rounded-md text-purple-600 hover:bg-purple-50"
            >
              <Image src={mailIcon} alt="mailIcon" height={23} width={23} />
            </a>

            {/* Phone */}
            <a
              href={`tel:${selectedEngineer?.phone_no}`}
              className="border p-2 rounded-md text-green-600 hover:bg-green-50"
            >
              <Image src={phoneIcon} alt="phoneIcon" height={23} width={23} />
            </a>

            {/* WhatsApp */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="border p-2 rounded-md text-[#25D366] hover:bg-green-50"
            >
              <Image src={whatsapp} alt="whatsappIcon" height={23} width={23} />
            </a>
          </div>

          {/* enginerring list */}
          {selectedEngineer?.sites.length !== 0 && (
            <EngineeringList
              listSite={selectedEngineer?.sites}
              pdfUrls={selectedEngineer?.pdfUrls}
            />
          )}
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => {
          dispatch(deleteEngineer(selectedId));
          setIsModalOpen(false);
          router.push('/admin/engineering-list');
        }}
        entityType="Engineer"
        entity="engineer"
      />
    </div>
  );
}
