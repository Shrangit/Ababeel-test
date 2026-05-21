'use client';
import React, { useState } from 'react';
import gmailIcon from '../../public/logos/queryIcon/gmail_icon.svg';
import whatsappIcon from '../../public/logos/queryIcon/whatsapp_icon.svg';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';

const QueryShareModal = ({ isOpen, onClose, selectedRow }) => {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);


  if (!isOpen) return null;

  const generateAndSharePDF = () => {
    if (!selectedRow) {
      toast.error('No query selected');
      return;
    }

    setIsGeneratingPDF(true);
    toast.info('Preparing to share...', { id: 'pdf-generation' });

    try {
      const doc = new jsPDF();

      // Add title
      doc.setFontSize(20);
      doc.text('Query Details', 105, 20, { align: 'center' });

      // Add line separator
      doc.setDrawColor(200, 200, 200);
      doc.line(20, 25, 190, 25);

      // Add query details
      doc.setFontSize(12);
      doc.setTextColor(100);

      const formattedDate = new Date(selectedRow.created_at).toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });

      const details = [
        `Query No: #${selectedRow?.query_id}`,
        `Username: ${selectedRow?.customer?.username}`,
        // `Usermail: ${selectedRow?.customer?.email}`
        `Date: ${formattedDate}`,
        `Status: ${selectedRow?.customer?.is_active ? 'Unresolved' : 'Resolved'}`,
        '',
        'Query Text:',
        selectedRow?.query_text,
      ];

      let yPosition = 35;
      details.forEach((line) => {
        if (line === 'Query Text:') {
          doc.setFontSize(14);
          doc.setTextColor(40);
          doc.text(line, 20, yPosition);
          yPosition += 7;
          doc.setFontSize(12);
        } else if (line === '') {
          yPosition += 5;
        } else {
          const splitText = doc.splitTextToSize(line, 170);
          doc.text(splitText, 20, yPosition);
          yPosition += 7 * splitText.length;
        }
      });

      // Generate PDF as blob
      const pdfBlob = doc.output('blob');
      const pdfFile = new File([pdfBlob], `query_${selectedRow.query_id}.pdf`, {
        type: 'application/pdf',
      });

      // Create WhatsApp share link
      if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
        navigator
          .share({
            files: [pdfFile],
            title: `Query #${selectedRow.query_id}`,
            text: 'Check out this query details',
          })
          .then(() => {
            toast.success('Shared successfully via WhatsApp!');
          })
          .catch((error) => {
            console.error('Sharing failed:', error);
            toast.error('Failed to share via WhatsApp');
            // Fallback to regular WhatsApp link
            window.open(
              `https://wa.me/?text=${encodeURIComponent(`Check this query: Query #${selectedRow.query_id}`)}`,
              '_blank'
            );
          });
      } else {
        // Fallback for browsers that don't support file sharing
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(
          `https://wa.me/?text=${encodeURIComponent(`Check this query: Query #${selectedRow.query_id}`)}&file=${pdfUrl}`,
          '_blank'
        );
      }
    } catch (error) {
      console.error('PDF generation failed:', error);
      toast.error('Failed to generate PDF', {
        description: error.message || 'Please try again',
      });
    } finally {
      setIsGeneratingPDF(false);
      toast.dismiss('pdf-generation');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[0.1px] p-3 md:p-0">
      <div className="relative bg-white p-4 rounded-[6px] shadow-lg w-[454px] h-[210px]">
        <Image
          src={crossIcon}
          alt="crossIcon"
          className="absolute right-0 mr-[16px] cursor-pointer"
          onClick={onClose}
        />
        <h2 className="text-[32px] mt-[20px] ml-[25px] font-[600]">Share</h2>
        <div className="mt-[16px] ml-[25px] flex gap-[31px]">
          <div className="w-[70px] h-[70px] bg-[#F4F4F4] rounded-full relative cursor-pointer">
            <Image
              src={gmailIcon}
              alt="gmailIcon"
              className="w-[47px] h-[47px] absolute top-3 right-3 "
              onClick={generateAndSharePDF}
            />
          </div>
          <Image src={whatsappIcon} alt="whatsappIcon" className="cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

export default QueryShareModal;
