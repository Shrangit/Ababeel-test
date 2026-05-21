'use client';
import React from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { toast } from 'sonner';
import pdfIcon from '@/public/engineerIcon/pdfIcon.svg';

const OrderDetailModal = ({ isOpen, onClose, loading, data }) => {
  if (!isOpen) return null;

  const order = data?.order || null;
  const docs = data?.documents || [];
  const engineers = data?.engineers || [];
  const construction = data?.construction || [];

  // download helper: fetch the resource and trigger a browser download
  // const downloadResource = async (url, filename) => {
  //   try {
  //     const res = await fetch(url, { mode: 'cors' });
  //     if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
  //     const blob = await res.blob();
  //     const blobUrl = window.URL.createObjectURL(blob);
  //     const a = document.createElement('a');
  //     a.href = blobUrl;
  //     a.download = filename || url.split('/').pop() || 'download';
  //     document.body.appendChild(a);
  //     a.click();
  //     a.remove();
  //     window.URL.revokeObjectURL(blobUrl);
  //     toast.success('Download started');
  //   } catch (err) {
  //     console.error('Download error', err);
  //     toast.error('Download failed');
  //   }
  // };

  // helper to detect file type
  // const getFileType = (url, typeField) => {
  //   if (typeField && /\bpdf\b/i.test(typeField)) return 'pdf';
  //   if (/\.(pdf)$/i.test(url)) return 'pdf';
  //   if (/\.(jpe?g|png|gif|webp|bmp|svg)$/i.test(url)) return 'image';
  //   return 'other';
  // };

  // Updated download function for PDFs converted to images
  const downloadResource = async (url, filename, resourceType) => {
    try {
      // If it's a PDF that was converted to image, handle it differently
      if (resourceType === 'image' && filename.includes('.pdf')) {
        // For PDFs converted to images, we'll open in new tab for viewing
        window.open(url, '_blank');
        toast.info('PDF opened as image preview');
      } else {
        // For actual images and other files, use normal download
        const link = document.createElement('a');
        link.href = url;
        link.download = filename || 'document';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success('Download started');
      }
    } catch (error) {
      console.error('Download error:', error);
      // Fallback: just open in new tab
      window.open(url, '_blank');
      toast.info('Document opened in new tab');
    }
  };

  // Updated file type detection
  const getFileType = (url, typeField, resourceType) => {
    // Use resource_type from backend if available
    if (resourceType === 'image' && typeField && /\bpdf\b/i.test(typeField)) {
      return 'pdf-as-image';
    }
    if (typeField && /\bpdf\b/i.test(typeField)) return 'pdf';
    if (/\.(pdf)$/i.test(url)) return 'pdf';
    if (/\.(jpe?g|png|gif|webp|bmp|svg)$/i.test(url)) return 'image';
    return 'other';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/30 " onClick={onClose} />

      <div
        className="relative z-10 w-[95%] max-w-4xl max-h-[90vh] overflow-y-auto
      scrollbar-hide bg-white rounded-2xl shadow-2xl p-6"
      >
        {/* header */}
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl sm:text-2xl font-semibold">Order Details</h3>
          <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100" aria-label="close">
            <X size={18} />
          </button>
        </div>

        <div className="mt-4">
          {loading ? (
            <div className="py-10 flex items-center justify-center text-gray-500">Loading...</div>
          ) : !order ? (
            <div className="py-8 text-center text-sm text-gray-500">No details available.</div>
          ) : (
            <>
              {/* Order summary */}
              <section className="mb-6">
                <h4 className="text-lg font-medium mb-3">Order</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">Customer</div>
                    <div className="text-sm text-gray-800 font-medium">{order.customer_name}</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">Contact</div>
                    <div className="text-sm text-gray-800">{order.contact}</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">Service</div>
                    <div className="text-sm text-gray-800">{order.service}</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">Category</div>
                    <div className="text-sm text-gray-800">{order.link_category}</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">Amount</div>
                    <div className="text-sm text-gray-800">₹ {order.amount}</div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">Status</div>
                    <div className="text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.amount_status === 'paid'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {order.amount_status}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">Order Date</div>
                    <div className="text-sm text-gray-800">
                      {new Date(order.order_date).toLocaleString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-gray-500">Expire</div>
                    <div className="text-sm text-gray-800">{order.expire} Days</div>
                  </div>
                </div>
              </section>

              {/* Documents */}
              {docs.length > 0 && (
                <section className="mb-6">
                  <h4 className="text-lg font-medium mb-3">Documents</h4>

                  <div className="flex gap-3 flex-wrap">
                    {docs.map((d) => {
                      const fileType = getFileType(d.doc_url, d.type);
                      const filename =
                        d.doc_url.split('/').pop()?.split('?')[0] || `doc_${d.doc_id}`;

                      return (
                        <div
                          key={d.doc_id}
                          className="w-[160px] flex flex-col border rounded-md overflow-hidden bg-white h-[240px] sm:h-[220px]"
                        >
                          {/* Thumbnail preview */}
                          <div className="w-full h-[110px] relative bg-gray-50 flex items-center justify-center">
                            {fileType === 'image' ? (
                              <Image
                                src={d.doc_url}
                                alt={d.type || 'doc'}
                                fill
                                style={{ objectFit: 'cover' }}
                                sizes="160px"
                              />
                            ) : (
                              <Image
                                src={pdfIcon}
                                alt="PDF Icon"
                                width={60}
                                height={60}
                                className="opacity-80"
                              />
                            )}
                          </div>

                          {/* Meta + footer */}
                          <div className="p-3 flex flex-col flex-1">
                            <div
                              className="text-xs text-gray-700 truncate"
                              title={d.type || filename}
                            >
                              {d.type === 'Adhar Card' ? 'Aadhaar Card' : d.type || filename}
                            </div>

                            {/* Spacer to push footer down */}
                            <div className="mt-2 text-[11px] text-gray-500 flex-1"></div>

                            {/* Footer (fixed bottom) */}
                            <div className="mt-auto flex items-center justify-between gap-2">
                              <a
                                href={d.doc_url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs underline truncate"
                                title="Open in new tab"
                              >
                                View
                              </a>
                              <button
                                onClick={() =>
                                  downloadResource(d.doc_url, filename, d.resource_type)
                                }
                                className="text-xs px-2 py-1 rounded-md border hover:bg-gray-50"
                                aria-label={`Download ${filename}`}
                              >
                                {getFileType(d.doc_url, d.type, d.resource_type) === 'pdf-as-image'
                                  ? 'View'
                                  : 'Download'}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Engineers */}
              <section className="mb-6">
                <h4 className="text-lg font-medium mb-3">Selected Members</h4>
                {engineers.length === 0 ? (
                  <div className="text-sm text-gray-500">No engineers assigned.</div>
                ) : (
                  <div className="grid gap-3">
                    {engineers.map((eng) => (
                      <div key={eng.engineer_id} className="border rounded-lg p-3">
                        <div className="flex items-start gap-3">
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-sm font-medium">{eng.engineer_name}</div>
                                <div className="text-xs text-gray-500">{eng.specialization}</div>
                              </div>
                              <div className="text-xs text-gray-500">{eng.site_status}</div>
                            </div>

                            <div className="mt-2 text-xs text-gray-600">
                              <div>
                                <strong>Location:</strong> {eng.location}
                              </div>
                              <div>
                                <strong>Exp:</strong> {eng.experiance} yrs
                              </div>
                              <div>
                                <strong>Phone:</strong> {eng.phone_no}
                              </div>
                              <div>
                                <strong>Email:</strong> {eng.email}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Construction */}
              <section className="mb-2">
                <h4 className="text-lg font-medium mb-3">Construction</h4>
                {construction.length === 0 ? (
                  <div className="text-sm text-gray-500">No construction items.</div>
                ) : (
                  <div className="space-y-3">
                    {construction.map((block) => (
                      <div key={block.cons_item_id} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-medium">Block #{block.cons_item_id}</div>
                          <div className="text-xs text-gray-500 capitalize">{block.category}</div>
                        </div>

                        <div className="mt-3 space-y-2">
                          {block.items.map((it, idx) => (
                            <div key={idx} className="bg-gray-50 p-3 rounded-md">
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <div className="text-sm font-medium">
                                    {it.details?.title || '-'}
                                  </div>
                                  <div className="text-xs text-gray-600">
                                    {it.details?.construction_item || ''}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">
                                    {it.details?.description || ''}
                                  </div>
                                </div>

                                <div className="text-right text-xs text-gray-600">
                                  <div>
                                    <strong>Item ID</strong> {it.item_id}
                                  </div>
                                  <div>
                                    <strong>Subtype</strong> {it.subtype_id}
                                  </div>
                                  <div>
                                    <strong>Brand</strong> {it.details?.brand_selection || '-'}
                                  </div>
                                  <div>
                                    <strong>%</strong> {it.details?.percentage ?? '-'}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailModal;
