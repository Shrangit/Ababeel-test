// 'use client';
// import { useState } from 'react';
// import { toast } from 'sonner';
// import { useDispatch } from 'react-redux';
// import { X } from 'lucide-react';
// import { uploadEngineerAssets } from '@/redux/store/features/engineers/engineerSlice';
// import pdfIcon from '@/public/engineerIcon/pdfIcon.svg'
// import pdfDelete from '@/public/engineerIcon/downloadPdfs.svg'
// import Image from 'next/image';

// export default function UploadCaseStudy({ setPdfUrl }) {
//   const [files, setFiles] = useState([]);
//   const dispatch = useDispatch();

//   const handleFileChange = (e) => {
//     const selectedFiles = Array.from(e.target.files);
//     const validFiles = [];

//     selectedFiles.forEach((file) => {
//       const isPDF = file.type === "application/pdf";
//       const isWithinSizeLimit = file.size <= 1024 * 1024; // 1MB

//       if (!isPDF) {
//         toast(`${file.name} is not a PDF file.`);
//       } else if (!isWithinSizeLimit) {
//         toast(`${file.name} exceeds 1MB size limit.`);
//       } else {
//         validFiles.push(file);
//       }
//     });

//     const totalFiles = files.length + validFiles.length;

//     if (totalFiles > 4) {
//       toast(`You can only upload up to 4 PDF files.`);
//       const allowedFiles = 4 - files.length;
//       if (allowedFiles > 0) {
//         setFiles((prev) => [...prev, ...validFiles.slice(0, allowedFiles)]);
//       }
//     } else {
//       setFiles((prev) => [...prev, ...validFiles]);
//     }
//   };

//   const handleRemove = (index) => {
//     const updatedFiles = [...files];
//     updatedFiles.splice(index, 1);
//     setFiles(updatedFiles);
//   };

//   const handleFileUpload = async () => {
//     if (files.length === 0) {
//       toast("Please select at least one PDF file.");
//       return;
//     }

//     const formData = new FormData();
//     files.forEach((file) => {
//       formData.append("pdf", file);
//     });

//     try {
//       const resultAction = await dispatch(uploadEngineerAssets(formData));
//       if (uploadEngineerAssets.fulfilled.match(resultAction)) {
//         const { pdfUrls } = resultAction.payload;

//         if (pdfUrls?.length) {
//           setPdfUrl(pdfUrls);
//           toast.success("PDF(s) uploaded successfully");
//         } else {
//           toast.warning("Upload succeeded but no PDF URLs received.");
//         }
//       } else {
//         toast.error("PDF upload failed.");
//       }
//     } catch (error) {
//       toast.error("An error occurred during PDF upload.");
//     }
//   };

//   return (
//     <div className="mt-10 mb-4 w-full md:flex-[64%] lg:w-[64%] xl:w-[64%]">
//       <h2 className="text-[16px] font-[500] mb-3">Upload Case Study</h2>

//       {/* Upload input */}
//       <div className="flex flex-col md:flex-row items-center gap-8">
//         <label className="flex-1 flex items-center bg-white border border-gray-300 rounded-[8px] cursor-pointer transition w-full md:w-fit">
//           <div className="flex items-center gap-2 text-gray-500 w-full">
//             <div className="flex w-full justify-between">
//               <div className="flex items-center gap-4 px-4">
//                 {/* <img src="/logos/queryIcon/pdficon.png" alt="pdf" className="w-[21px] h-[28px]" /> */}
//                 <Image
//                   src={pdfIcon}
//                   alt='pdfIconc:\Users\saifk\Downloads\downloadPdfs.svg'
//                 />
//                 <span className="text-sm text-gray-400">Select File to Upload</span>
//               </div>
//               <div className="bg-[#7065F0] px-3 py-[13px] rounded-r-[8px]">
//                 {/* <img src="/logos/queryIcon/UploadIcons.png" alt="upload" className="w-auto h-auto" /> */}
//                 <Image
//                   src={pdfDelete}
//                   alt='pdfDeleteIcon'
//                 />
//               </div>
//             </div>
//           </div>
//           <input
//             type="file"
//             accept="application/pdf"
//             className="hidden"
//             onChange={handleFileChange}
//             multiple
//           />
//         </label>

//         <button
//           className="border border-[#7065F0] text-[#7065F0] h-[50px] bg-[#F1F0FE] hover:bg-purple-100 px-10 py-6 rounded-[5.6px] text-[14px] font-[400] flex items-center gap-2 transition w-full md:w-fit cursor-pointer"
//           onClick={handleFileUpload}
//         >
//           Upload
//         </button>
//       </div>

//       {/* File List */}
//       <div className="flex gap-3 flex-wrap">
//         {files.map((file, index) => (
//           <div
//             key={index}
//             className="flex items-center justify-between gap-4 px-2 py-1 border rounded-md bg-gray-100 relative mt-2"
//           >
//             <div className="flex items-center gap-3">
//               <div className="flex flex-col space-y-1">
//                 <div className="text-sm text-gray-700 text-[9px]">{file.name}</div>
//                 <div className="text-[9px] text-gray-500">{(file.size / 1024).toFixed(1)} KB</div>
//               </div>
//             </div>
//             <button
//               onClick={() => handleRemove(index)}
//               className="absolute top-[-6px] right-[-6px] bg-white border border-gray-300 rounded-full p-1 hover:bg-red-100"
//             >
//               <X className="w-3 h-3 text-gray-500" />
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

'use client';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { useDispatch } from 'react-redux';
import { X } from 'lucide-react';
import { uploadEngineerAssets } from '@/redux/store/features/engineers/engineerSlice';
import pdfIcon from '@/public/engineerIcon/pdfIcon.svg';
import pdfDelete from '@/public/engineerIcon/downloadPdfs.svg';
import Image from 'next/image';
// import pdfIcon from '@/public/engineerIcon/pdfIcon.svg'

export default function UploadCaseStudy({ setPdfUrl, initialUrls = [] }) {
  const [files, setFiles] = useState([]);
  const [existingUrls, setExistingUrls] = useState([]);
  const dispatch = useDispatch();

  // Initialize with existing URLs
  useEffect(() => {
    if (initialUrls && Array.isArray(initialUrls)) {
      setExistingUrls(initialUrls);
      // Pass existing URLs to parent component
      setPdfUrl(initialUrls);
    }
  }, [initialUrls, setPdfUrl]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const validFiles = [];

    selectedFiles.forEach((file) => {
      const isPDF = file.type === 'application/pdf';
      const isWithinSizeLimit = file.size <= 1024 * 1024; // 1MB

      if (!isPDF) {
        toast(`${file.name} is not a PDF file.`);
      } else if (!isWithinSizeLimit) {
        toast(`${file.name} exceeds 1MB size limit.`);
      } else {
        validFiles.push(file);
      }
    });

    const totalFiles = files.length + existingUrls.length + validFiles.length;

    if (totalFiles > 4) {
      toast(`You can only upload up to 4 PDF files.`);
      const allowedFiles = 4 - (files.length + existingUrls.length);
      if (allowedFiles > 0) {
        setFiles((prev) => [...prev, ...validFiles.slice(0, allowedFiles)]);
      }
    } else {
      setFiles((prev) => [...prev, ...validFiles]);
    }
  };

  const handleRemoveNewFile = (index) => {
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
  };

  const handleRemoveExistingUrl = (index) => {
    const updatedUrls = [...existingUrls];
    updatedUrls.splice(index, 1);
    setExistingUrls(updatedUrls);
    setPdfUrl(updatedUrls);
    toast.success('PDF removed');
  };

  const handleFileUpload = async () => {
    if (files.length === 0) {
      toast('Please select at least one PDF file.');
      return;
    }

    const formData = new FormData();
    files.forEach((file) => {
      formData.append('pdf', file);
    });

    try {
      const resultAction = await dispatch(uploadEngineerAssets(formData));
      if (uploadEngineerAssets.fulfilled.match(resultAction)) {
        const { pdfUrls } = resultAction.payload;

        if (pdfUrls?.length) {
          // Combine existing URLs with new ones
          const allUrls = [...existingUrls, ...pdfUrls];
          setExistingUrls(allUrls);
          setPdfUrl(allUrls);
          setFiles([]); // Clear the new files list
          toast.success('PDF(s) uploaded successfully');
        } else {
          toast.warning('Upload succeeded but no PDF URLs received.');
        }
      } else {
        toast.error('PDF upload failed.');
      }
    } catch (error) {
      toast.error('An error occurred during PDF upload.');
    }
  };

  // Combine all files for display
  const allPdfs = [
    ...existingUrls.map((url, index) => ({
      type: 'existing',
      id: `existing-${index}`,
      name: `PDF Document ${index + 1}`,
      size: 'Existing file',
      url: url,
    })),
    ...files.map((file, index) => ({
      type: 'new',
      id: `new-${index}`,
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      file: file,
    })),
  ];

  return (
    <div className="mt-10 mb-4 w-full md:flex-[64%] lg:w-[64%] xl:w-[64%]">
      <h2 className="text-[16px] font-[500] mb-3">Upload Case Study</h2>

      {/* Upload input */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <label className="flex-1 flex items-center bg-white border border-gray-300 rounded-[8px] cursor-pointer transition w-full md:w-fit">
          <div className="flex items-center gap-2 text-gray-500 w-full">
            <div className="flex w-full justify-between">
              <div className="flex items-center gap-4 px-4">
                <Image src={pdfIcon} alt="pdf" className="" />
                <span className="text-sm text-gray-400">Select File to Upload</span>
              </div>
              <div className="bg-[#7065F0] px-3 py-[13px] rounded-r-[8px]">
                <Image src={pdfDelete} alt="upload" />
              </div>
            </div>
          </div>
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={handleFileChange}
            multiple
            disabled={allPdfs.length >= 4}
          />
        </label>

        {files.length > 0 && (
          <button
            className="border border-[#7065F0]
             text-[#7065F0] h-[50px] bg-[#F1F0FE] hover:bg-purple-100 px-10 py-6
              rounded-[5.6px] text-[14px] font-[400] flex items-center gap-2 transition
               w-full md:w-fit cursor-pointer justify-center"
            onClick={handleFileUpload}
          >
            Upload
          </button>
        )}
      </div>

      {/* File List - Shows both existing and new files */}
      <div className="flex gap-3 flex-wrap mt-4">
        {allPdfs.map((pdf, index) => (
          <div
            key={pdf.id}
            className="flex items-center justify-between gap-4 px-2 py-1 border rounded-md bg-gray-100 relative"
          >
            <div className="flex items-center gap-3 w-[120px]">
              <div className="flex flex-col space-y-1">
                <div className="flex gap-4">
                  <div className="">
                    <Image src={pdfIcon} alt="pdf" className="w-4 pt-0.5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-700 text-[9px]">{pdf.name}</div>

                    <div className="text-[9px] text-gray-500">
                      {pdf.type === 'existing' ? (
                        <a
                          href={pdf.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          View PDF
                        </a>
                      ) : (
                        pdf.size
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={() =>
                pdf.type === 'existing'
                  ? handleRemoveExistingUrl(index)
                  : handleRemoveNewFile(index - existingUrls.length)
              }
              className="absolute top-[-6px] right-[-6px] bg-white border border-gray-300 rounded-full p-1 hover:bg-red-100"
            >
              <X className="w-3 h-3 text-gray-500" />
            </button>
          </div>
        ))}
      </div>

      {/* Show message when limit is reached */}
      {allPdfs.length >= 4 && (
        <div className="mt-2 text-sm text-gray-500">
          Maximum of 4 PDF files reached. Remove some files to add new ones.
        </div>
      )}
    </div>
  );
}
