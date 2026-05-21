// 'use client';
// import Image from 'next/image';
// import { useState } from 'react';
// import pdfIcon from '@/public/engineerIcon/pdfIcon.svg';
// import downloadPdf from '@/public/engineerIcon/downloadPdf.svg';
// import * as FaIcons from 'react-icons/fa';

// export default function SiteCardList({ listSite, pdfUrls }) {
//   console.log(listSite);
//   const [showAll, setShowAll] = useState(false);
//   const [expandedCard, setExpandedCard] = useState(null);

//   const toggleExpand = (id) => {
//     setExpandedCard((prev) => (prev === id ? null : id));
//   };

//   // Function to get the icon component based on the icon name
//   const getIconComponent = (iconName) => {
//     // Remove the 'Fa' prefix if present and find the icon
//     const iconKey = iconName.startsWith('Fa') ? iconName : `Fa${iconName}`;
//     return FaIcons[iconKey] || FaIcons.FaQuestionCircle; // Default icon if not found
//   };

//   return (
//     <div className="py-[32px]">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-[14px] font-[500] text-gray-800">Engineer's Site List</h2>
//         <button
//           onClick={() => setShowAll((prev) => !prev)}
//           className="text-sm text-indigo-600 hover:underline"
//         >
//           {showAll ? 'Show less' : 'See all'}
//         </button>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
//         {listSite?.map((site, index) => {
//           // Parse additional_features
//           let features = [];
//           try {
//             features = site?.additional_features ? JSON.parse(site.additional_features) : [];
//           } catch (error) {
//             console.error('Failed to parse additional_features:', error);
//           }

//           return (
//             <div
//               key={index}
//               className="bg-white rounded-[5.6px] shadow-md overflow-hidden hover:shadow-lg transition"
//             >
//               <Image
//                 src={site?.image_url || '/default-site.jpg'}
//                 alt="siteImage"
//                 width={500}
//                 height={300}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-4">
//                 <h3 className="text-[16px] font-[500] text-gray-800">{site?.name}</h3>
//                 <p className="text-sm text-[#818181] mt-1 line-clamp-3">{site?.description}</p>

//                 <div className="mt-3 space-y-1 text-sm text-gray-700">
//                   {features.slice(0, 2).map((feature, idx) => {
//                     const IconComponent = feature.icon ? getIconComponent(feature.icon.name) : null;

//                     return (
//                       <div key={idx} className="flex items-center gap-2">
//                         {IconComponent && <IconComponent className="w-[20px] h-[20px]" />}
//                         <span className="text-[14px] font-[400] text-[#000929]">
//                           {feature.text || feature}
//                         </span>
//                       </div>
//                     );
//                   })}

//                   {expandedCard === site.site_id &&
//                     features.slice(2).map((feature, idx) => {
//                       const IconComponent = feature.icon ? getIconComponent(feature.icon.name) : null;

//                       return (
//                         <div key={idx + 2} className="flex items-center gap-2">
//                           {IconComponent && <IconComponent className="w-[20px] h-[20px]" />}
//                           <span className="text-[14px] font-[400] text-[#000929]">
//                             {feature.text || feature}
//                           </span>
//                         </div>
//                       );
//                     })}
//                 </div>

//                 {features.length > 2 && (
//                   <button
//                     onClick={() => toggleExpand(site.site_id)}
//                     className="inline-block mt-4 text-sm text-indigo-600 hover:underline"
//                   >
//                     {expandedCard === site.site_id ? 'Less Detail' : 'More Detail'}
//                   </button>
//                 )}
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       <div className="mt-[32px]">
//         {/* pdf list */}
//         <p className="text-[14px] font-[500] text-[#000929]">Case Study</p>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-3 flex-wrap pt-[10px]">
//           {pdfUrls?.map((file, index) => (
//             <div
//               key={index}
//               className="flex items-center justify-between gap-4 px-2 py-1 border rounded-md bg-gray-100 relative mt-2 "
//             >
//               <div className="flex items-center gap-3">
//                 <Image src={pdfIcon} alt="pdfIcon" />
//                 <div className="flex flex-col space-y-1">
//                   <div className="text-sm text-gray-700 text-[9px] break-all max-w-[180px]">
//                     {file}
//                   </div>
//                 </div>
//               </div>
//               <a
//                 href={file}
//                 download
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="cursor-pointer"
//               >
//                 <Image src={downloadPdf} alt="downloadPdf" />
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';
import Image from 'next/image';
import { useState } from 'react';
import pdfIcon from '@/public/engineerIcon/pdfIcon.svg';
import downloadPdf from '@/public/engineerIcon/downloadPdf.svg';
import * as FaIcons from 'react-icons/fa';

export default function SiteCardList({ listSite, pdfUrls }) {
  console.log(listSite);
  const [showAll, setShowAll] = useState(false);
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleExpand = (id) => {
    setExpandedCard((prev) => (prev === id ? null : id));
  };

  // Determine which sites to display based on showAll state
  const displayedSites = showAll ? listSite : listSite?.slice(0, 4);

  // Function to get the icon component based on the icon name
  const getIconComponent = (iconName) => {
    // Remove the 'Fa' prefix if present and find the icon
    const iconKey = iconName.startsWith('Fa') ? iconName : `Fa${iconName}`;
    return FaIcons[iconKey] || FaIcons.FaQuestionCircle; // Default icon if not found
  };

  return (
    <div className="py-[32px]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[14px] font-[500] text-gray-800">Engineer's Site List</h2>
        {/* Only show the button if there are more than 4 sites */}
        {listSite?.length > 4 && (
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="text-sm text-indigo-600 hover:underline cursor-pointer"
          >
            {showAll ? 'Show less' : 'See all'}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
        {displayedSites?.map((site, index) => {
          // Parse additional_features
          let features = [];
          try {
            features = site?.additional_features ? JSON.parse(site.additional_features) : [];
          } catch (error) {
            console.error('Failed to parse additional_features:', error);
          }

          return (
            <div
              key={index}
              className="bg-white rounded-[5.6px] shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <Image
                src={site?.image_url || '/default-site.jpg'}
                alt="siteImage"
                width={500}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-[16px] font-[500] text-gray-800">{site?.name}</h3>
                <p className="text-sm text-[#818181] mt-1 line-clamp-3">{site?.description}</p>

                <div className="mt-3 space-y-1 text-sm text-gray-700">
                  {features.slice(0, 2).map((feature, idx) => {
                    const IconComponent = feature.icon ? getIconComponent(feature.icon.name) : null;

                    return (
                      <div key={idx} className="flex items-center gap-2">
                        {IconComponent && <IconComponent className="w-[20px] h-[20px]" />}
                        <span className="text-[14px] font-[400] text-[#000929]">
                          {feature.text || feature}
                        </span>
                      </div>
                    );
                  })}

                  {expandedCard === site.site_id &&
                    features.slice(2).map((feature, idx) => {
                      const IconComponent = feature.icon
                        ? getIconComponent(feature.icon.name)
                        : null;

                      return (
                        <div key={idx + 2} className="flex items-center gap-2">
                          {IconComponent && <IconComponent className="w-[20px] h-[20px]" />}
                          <span className="text-[14px] font-[400] text-[#000929]">
                            {feature.text || feature}
                          </span>
                        </div>
                      );
                    })}
                </div>

                {features.length > 2 && (
                  <button
                    onClick={() => toggleExpand(site.site_id)}
                    className="inline-block mt-4 text-sm text-indigo-600 hover:underline"
                  >
                    {expandedCard === site.site_id ? 'Less Detail' : 'More Detail'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-[32px]">
        {/* pdf list */}
        <p className="text-[14px] font-[500] text-[#000929]">Case Study</p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-3 flex-wrap pt-[10px]">
          {/* {pdfUrls?.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 px-2 py-1 border rounded-md bg-gray-100 relative mt-2 "
            >
              <div className="flex items-center gap-3">
                <Image src={pdfIcon} alt="pdfIcon" />
                <div className="flex flex-col space-y-1">
                  <div className="text-sm text-gray-700 text-[9px] break-all max-w-[180px]">
                    {file}
                  </div>
                </div>
              </div>
              <a
                href={file}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer"
              >
                <Image src={downloadPdf} alt="downloadPdf" />
              </a>
            </div>
          ))} */}
          {pdfUrls?.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 px-2 py-1 border rounded-md bg-gray-100 relative mt-2"
            >
              <div className="flex items-center gap-3">
                <Image src={pdfIcon} alt="pdfIcon" />
                <div className="flex flex-col space-y-1">
                  <div className="text-sm text-gray-700 text-[12px] font-medium">
                    PDF Document {index + 1}
                  </div>
                </div>
              </div>

              <a
                href={file}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer"
              >
                <Image src={downloadPdf} alt="downloadPdf" className='w-5 h-5' />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
