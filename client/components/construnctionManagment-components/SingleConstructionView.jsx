import React from 'react';

const SingleConstructionView = ({ isOpen, onClose, singleConstructionDetail }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-3">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Construction Item Details</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 focus:outline-none cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">Item ID</p>
              <p className="mt-1 text-sm text-gray-900">{singleConstructionDetail?.item_id}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Construction Item</p>
              <p className="mt-1 text-sm text-gray-900">{singleConstructionDetail?.construction_item}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-500">Title</p>
            <p className="mt-1 text-sm text-gray-900">{singleConstructionDetail?.title}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-500">Description</p>
            <p className="mt-1 text-sm text-gray-900">{singleConstructionDetail?.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">Brand Selection</p>
              <p className="mt-1 text-sm text-gray-900">{singleConstructionDetail?.brand_selection}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Percentage</p>
              <p className="mt-1 text-sm text-gray-900">{singleConstructionDetail?.percentage == '0.00' ? 'Default' : `${singleConstructionDetail?.percentage}%`}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-500">Created At</p>
            <p className="mt-1 text-sm text-gray-900">
              {new Date(singleConstructionDetail?.created_at).toLocaleString()}
            </p>
          </div>
        </div>

        {/* <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Close
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default SingleConstructionView;