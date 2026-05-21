'use client';
import React from 'react';
import Image from 'next/image';
import crossIcon from '../../public/logos/queryIcon/cross_icon.svg';

const ViewSingleService = ({ isOpen, onClose, serviceDetail }) => {
  if (!isOpen || !serviceDetail) return null;

  const formatPriceType = (type) => {
    return type
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="fixed scrollbar-hide inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="relative scrollbar-hide bg-white rounded-2xl shadow-2xl w-[90%] max-w-2xl px-6 py-7 animate-fadeIn overflow-y-auto max-h-[90vh]">
        {/* Close Icon */}
        <Image
          src={crossIcon}
          alt="close"
          width={22}
          height={22}
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer hover:scale-110 transition"
        />

        {/* Header */}
        <div className="border-b pb-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{serviceDetail.title}</h2>
          <div className="flex items-center gap-2 mt-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
              {serviceDetail.category}
            </span>
            <span className="px-3 py-1 bg-purple-100 text-purple-800 text-sm font-medium rounded-full">
              {serviceDetail.purchase}
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid gap-6">
          {/* Description Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Description</h3>
            <p className="text-gray-600">{serviceDetail.description}</p>
          </div>

          {/* Pricing Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Pricing</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {serviceDetail.service_prices?.map((price, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">{formatPriceType(price.type)}</span>
                    <span className="text-lg font-bold text-blue-600">
                      ₹{price.value.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
              {/* <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Construction</span>
                  <span className="text-lg font-bold text-blue-600">
                    ₹{parseFloat(serviceDetail.cunstruction).toLocaleString()}
                  </span>
                </div>
              </div> */}
              {/* Construction Requirements */}

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Stamp Duty</span>
                  <span className="text-lg font-bold text-blue-600">
                    ₹{parseFloat(serviceDetail.stamp_duty).toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Registration</span>
                  <span className="text-lg font-bold text-blue-600">
                    ₹{parseFloat(serviceDetail.register).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Requirements Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* People Requirements */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">People Required</h3>
              { serviceDetail.people_requirement?.length > 0 ?
                <ul className="space-y-2">
                {serviceDetail.people_requirement?.map((person, index) => (
                  <li key={index} className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    <span className="text-gray-600">{person}</span>
                  </li>
                ))}
              </ul>
              : <p className="text-gray-500">No people requirements</p>
              }
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Construction</h3>

              {Array.isArray(serviceDetail.cunstruction) &&
              serviceDetail.cunstruction.length > 0 ? (
                <ul className="space-y-2">
                  {serviceDetail.cunstruction.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No construction requirements</p>
              )}
            </div>

            {/* Document Requirements */}
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Documents Required</h3>
              {serviceDetail.document_requirement?.length > 0 ?
                <ul className="space-y-2">
                {serviceDetail.document_requirement?.map((doc, index) => (
                  <li key={index} className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    <span className="text-gray-600">{doc}</span>
                  </li>
                ))}
              </ul>
              :
              <p className="text-gray-500">No document requirements</p>
              }
            </div>
          </div>

          {/* Tags Section */}
          {serviceDetail.tags?.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {serviceDetail.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t text-sm text-gray-500">
          Created on:{' '}
          {new Date(serviceDetail.created_at).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>
    </div>
  );
};

export default ViewSingleService;
