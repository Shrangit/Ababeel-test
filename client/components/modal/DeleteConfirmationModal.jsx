'use client';
import React from 'react';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';
import Image from 'next/image';

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, entityType, entity }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[0.1px] p-3 md:p-0">
      <div className="bg-white rounded-md max-w-sm w-[454px] h-[216px] shadow-lg relative">
        
        <Image
          src={crossIcon}
          alt="crossIcon"
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer"
        />

        <h2 className="text-[32px] font-semibold text-[#000929] mb-[12px] ml-[32px] mt-[35px]">Delete {entityType}</h2>
        <p className="text-[14px] leading-[3%]  text-[#333A54] mb-10 mt-[12px] ml-[32px]">
          Are you sure you want to delete this {entity}?
        </p>
        <div className="flex justify-end gap-[30px] pr-6">
          <button
            onClick={onClose}
            className="px-4 py-[7px] rounded-[18px] text-sm border border-[#818181]
             text-[#818181] cursor-pointer "
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-[7px] rounded-full bg-[#DF0404] text-white
             text-sm font-weight-five -tracking-[1%] cursor-pointer"
          >
            Delete {entityType}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
