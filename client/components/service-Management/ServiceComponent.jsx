
// 'use client';
// import { useEffect, useState } from 'react';
// import { Plus, ChevronUp, ChevronDown } from 'lucide-react';
// import Image from 'next/image';
// import rupeeIcon from '@/public/servicesIcon/rupeeIcon.svg';
// import { useDispatch } from 'react-redux';
// import { createService, updateService } from '@/redux/store/features/services/serviceSlice';
// import { toast } from 'sonner';
// import { useRouter } from 'next/navigation';
// import { X } from 'lucide-react';

// export default function ServiceForm({
//   purchaseType,
//   selectedCategory,
//   singleService,
//   title,
//   tags,
//   description,
//   serviceId,
// }) {
//   // Existing pricing state
//   const [pricingType, setPricingType] = useState('perSquare');
//   const [suffix, setSuffix] = useState('Per Sq. ft');
//   const [servicePriceValue, setServicePriceValue] = useState('');
//   const dispatch = useDispatch();
//   const router = useRouter();

//   const handleRadioChange = (type) => {
//     setPricingType(type);
//     switch (type) {
//       case 'perSquare':
//         setSuffix('Per Sq. ft');
//         break;
//       case 'percentage':
//         setSuffix('%');
//         break;
//       case 'fixed':
//         setSuffix('₹');
//         break;
//       default:
//         setSuffix('');
//     }
//   };

//   // Service expiry days
//   const [expiryDays, setExpiryDays] = useState(0);
//   const increment = () => setExpiryDays((prev) => prev + 1);
//   const decrement = () => setExpiryDays((prev) => Math.max(prev - 1, 0));

//   // Dynamic states for payload
//   const [peopleRequirement, setPeopleRequirement] = useState([]);
//   // MODIFY: Changed from string to array for construction items
//   const [construction, setConstruction] = useState([]);
//   const [stampDuty, setStampDuty] = useState('');
//   const [registerFee, setRegisterFee] = useState('');
//   const staticDocuments = ['Adhar Card', 'Property Registry', 'PAN Card', 'Bank Passbook'];
//   const [documentRequirement, setDocumentRequirement] = useState([]);
//   const [documentOptions, setDocumentOptions] = useState(staticDocuments);
//   const [newDocument, setNewDocument] = useState('');
//   const [isAddingDocument, setIsAddingDocument] = useState(false);

//   // Toggle people requirement checkbox
//   const togglePeopleRequirement = (person, checked) => {
//     setPeopleRequirement((prev) =>
//       checked ? [...prev, person] : prev.filter((p) => p !== person)
//     );
//   };

//   // MODIFY: Toggle construction items checkbox
//   const toggleConstruction = (item, checked) => {
//     setConstruction((prev) => (checked ? [...prev, item] : prev.filter((i) => i !== item)));
//   };

//   // Toggle document requirement
//   const toggleDocumentRequirement = (doc, checked) => {
//     setDocumentRequirement((prev) => (checked ? [...prev, doc] : prev.filter((d) => d !== doc)));
//   };

//   // Add new document option
//   const addDocumentOption = () => {
//     if (newDocument.trim() && !documentOptions.includes(newDocument.trim())) {
//       setDocumentOptions((prev) => [...prev, newDocument.trim()]);
//       setNewDocument('');
//     }
//     setIsAddingDocument(false);
//   };

//   // Remove document option
//   const removeDocumentOption = (doc) => {
//     // Remove from options
//     setDocumentOptions((prev) => prev.filter((d) => d !== doc));
//     // Remove from requirements if selected
//     setDocumentRequirement((prev) => prev.filter((d) => d !== doc));
//   };

//   useEffect(() => {
//     if (serviceId && singleService) {
//       setPeopleRequirement(singleService?.people_requirement || []);
//       // MODIFY: Handle construction data - it could be string (old) or array (new)
//       const constructionData = singleService?.cunstruction || [];
//       // If it's a string (old format), convert to array
//       if (typeof constructionData === 'string') {
//         try {
//           // Try to parse if it's a JSON string
//           const parsed = JSON.parse(constructionData);
//           setConstruction(Array.isArray(parsed) ? parsed : []);
//         } catch {
//           // If it's not JSON, check if it's a single value
//           setConstruction(constructionData ? [constructionData] : []);
//         }
//       } else {
//         // It's already an array
//         setConstruction(Array.isArray(constructionData) ? constructionData : []);
//       }
//       setStampDuty(singleService?.stamp_duty || '');
//       setRegisterFee(singleService?.register || '');
//       setDocumentRequirement(singleService?.document_requirement || []);
//       setExpiryDays(singleService?.service_expiry || 0);

//       if (singleService?.service_prices?.length) {
//         const sp = singleService?.service_prices[0];
//         setServicePriceValue(sp.value || '');
//         setPricingType(sp.type === 'per_sq_fit' ? 'perSquare' : sp.type);
//         setSuffix(sp.type === 'per_sq_fit' ? 'Per Sq. ft' : sp.type === 'percentage' ? '%' : '₹');
//       }
//       const serviceDocs = singleService?.document_requirement || [];

//       // Combine static documents with any custom documents from the service
//       const customDocs = serviceDocs.filter((doc) => !staticDocuments.includes(doc));
//       setDocumentOptions([...staticDocuments, ...customDocs]);

//       // Set the document requirements
//       setDocumentRequirement(serviceDocs);
//     }
//   }, [serviceId, singleService]);

//   // Dynamic payload
//   // In your ServiceForm component, update the payload construction:
//   const payload = {
//     purchase: purchaseType,
//     category: selectedCategory,
//     title: title,
//     tags: tags,
//     description: description,
//     people_requirement: peopleRequirement,
//     // MODIFY: Ensure construction is always an array, even if empty
//     cunstruction: Array.isArray(construction) ? construction : [],
//     stamp_duty: Number(stampDuty) || 0,
//     register: Number(registerFee) || 0,
//     document_requirement: documentRequirement,
//     service_price: [
//       {
//         value: Number(servicePriceValue) || 0,
//         type:
//           pricingType === 'perSquare'
//             ? 'per_sq_fit'
//             : pricingType === 'percentage'
//               ? 'percentage'
//               : 'fixed',
//       },
//     ],
//     service_expiry: expiryDays,
//   };

//   const handleAddService = () => {
//     const action = serviceId
//       ? updateService({ id: serviceId, data: payload })
//       : createService(payload);

//     dispatch(action)
//       .unwrap()
//       .then(() => {
//         toast.success(serviceId ? 'Service updated successfully!' : 'Service added successfully!');
//         router.push('/admin/services-list');
//       })
//       .catch((err) => {
//         toast.error(err?.message || 'Something went wrong');
//       });
//   };

//   return (
//     <>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
//         {/* People Requirement */}
//         <Card title="People Requirement" className=" bg-[#F7F7F7]" toggle>
//           {['Lawyer', 'Architecture', 'Interior Designer', 'Civil Engineer'].map((person) => (
//             <Checkbox
//               key={person}
//               label={person}
//               isChecked={peopleRequirement.includes(person)}
//               onChange={(checked) => togglePeopleRequirement(person, checked)}
//             />
//           ))}
//         </Card>

//         {/* Service Expiry */}
//         <Card title="Service Expiry" className=" bg-[#F7F7F7]" toggle>
//           <div
//             className="flex items-center justify-between w-full rounded-[8px] border-1 border-[#D0D5DD] overflow-hidden"
//             style={{ boxShadow: '0px 1px 2px 0px #1018280D' }}
//           >
//             {/* Buttons */}
//             <div className="flex items-center rounded-md overflow-hidden w-full">
//               <div className="flex flex-col bg-transparent pl-3">
//                 <button onClick={increment} className="text-[#7065F0] hover:bg-gray-100 w-fit">
//                   <ChevronUp size={16} />
//                 </button>
//                 <button onClick={decrement} className="text-[#7065F0] hover:bg-gray-100 w-fit">
//                   <ChevronDown size={16} />
//                 </button>
//               </div>
//               <input
//                 type="number"
//                 value={expiryDays}
//                 onChange={(e) => setExpiryDays(Number(e.target.value))}
//                 className="w-full px-2 py-1 outline-none text-[16px] text-[#B3B3B3]
//                 [&::-webkit-inner-spin-button]:appearance-none 
//                 [&::-webkit-outer-spin-button]:appearance-none 
//                 [appearance:textfield]"
//               />
//             </div>

//             {/* Days Label */}
//             <span className="text-[12px] text-[#7065F0] font-[500] bg-[#F1F0FE] px-8 py-2">
//               Days
//             </span>
//           </div>

//           <p className="text-[12px] font-[300] text-[#3C3C3C] mt-12">
//             Note :- This service will expire in the expected number of days if the customer does not
//             fulfill the requirements.
//           </p>
//         </Card>

//         {/* Documents Requirement */}
//         <Card title="Documents Requirement" className="bg-[#F7F7F7]" toggle>
//           {documentOptions.map((doc) => (
//             <div key={doc} className="flex items-center justify-between">
//               <Checkbox
//                 label={doc}
//                 isChecked={documentRequirement.includes(doc)}
//                 onChange={(checked) => toggleDocumentRequirement(doc, checked)}
//               />
//               {!staticDocuments.includes(doc) && (
//                 <button
//                   onClick={() => removeDocumentOption(doc)}
//                   className="text-red-500 hover:text-red-700 ml-2"
//                 >
//                   <X size={14} />
//                 </button>
//               )}
//             </div>
//           ))}

//           {isAddingDocument ? (
//             <div className="flex items-center mt-2">
//               <input
//                 type="text"
//                 value={newDocument}
//                 onChange={(e) => setNewDocument(e.target.value)}
//                 placeholder="New document name"
//                 className="flex-1 border rounded-l py-1 px-2 text-sm"
//                 autoFocus
//                 onKeyDown={(e) => e.key === 'Enter' && addDocumentOption()}
//               />
//               <button
//                 onClick={addDocumentOption}
//                 className="bg-blue-500 text-white px-2 py-1 rounded-r"
//               >
//                 Add
//               </button>
//               <button onClick={() => setIsAddingDocument(false)} className="text-gray-500 ml-2">
//                 <X size={18} />
//               </button>
//             </div>
//           ) : (
//             <button
//               className="text-sm text-[#7B61FF] mt-2 flex items-center gap-1 font-medium"
//               onClick={() => setIsAddingDocument(true)}
//             >
//               <Plus size={14} /> Add Document Option
//             </button>
//           )}
//         </Card>

//         {/* MODIFY: Construction Items - Changed from input to checkboxes */}
//         <Card title="Construction Items" className="bg-[#F7F7F7]" toggle>
//           {['Painting', 'Wiring', 'Sanitary', 'Flooring', 'Kitchen', 'Outdoor'].map((item) => (
//             <Checkbox
//               key={item}
//               label={item}
//               isChecked={construction.includes(item)}
//               onChange={(checked) => toggleConstruction(item, checked)}
//             />
//           ))}
//         </Card>

//         {/* Circle Rate */}
//         <Card title="Circle Rate" className=" bg-[#F7F7F7]" toggle>
//           <InputWithIcon
//             label="Stamp Duty"
//             value={stampDuty}
//             onChange={(e) => setStampDuty(e.target.value)}
//           />
//           <InputWithIcon
//             label="Registar"
//             value={registerFee}
//             onChange={(e) => setRegisterFee(e.target.value)}
//           />
//         </Card>

//         {/* Service Price */}
//         <Card title="Service Price" className=" bg-[#F7F7F7]">
//           <div className="flex items-center gap-4 text-sm font-medium">
//             <label className="flex items-center gap-1">
//               <input
//                 type="radio"
//                 name="pricing"
//                 checked={pricingType === 'perSquare'}
//                 onChange={() => handleRadioChange('perSquare')}
//               />{' '}
//               Per Square feet
//             </label>
//             <label className="flex items-center gap-1">
//               <input
//                 type="radio"
//                 name="pricing"
//                 checked={pricingType === 'fixed'}
//                 onChange={() => handleRadioChange('fixed')}
//               />{' '}
//               Fixed
//             </label>
//           </div>
//           <InputWithSuffix
//             placeholder="0000"
//             suffix={suffix}
//             value={servicePriceValue}
//             onChange={(e) => setServicePriceValue(e.target.value)}
//           />
//         </Card>
//       </div>

//       {/* Buttons */}
//       <div className="flex flex-col md:flex-row justify-end items-center w-[90%] md:w-1/2 gap-6 mt-8 mb-4 ml-5">
//         <button
//           className="cursor-pointer rounded-[5.6px] w-full text-white text-sm px-6 py-1 bg-[#7065F0]"
//           onClick={handleAddService}
//         >
//           {serviceId ? 'Update Service' : 'Add Service'}
//         </button>
//         <button
//           className="cursor-pointer rounded-[5.6px] w-full text-[#DC362E] text-sm px-6 py-1 bg-red-100 border border-[#DC362E]"
//           onClick={() => router.push('/admin/services-list')}
//         >
//           Cancel
//         </button>
//       </div>
//     </>
//   );
// }

// // --- Subcomponents ---
// function Card({ title, children, toggle, size = 'medium' }) {
//   const [isEnabled, setIsEnabled] = useState(true);
//   const toggleHandler = () => setIsEnabled((prev) => !prev);

//   const sizeClasses = {
//     small: { card: 'p-3', title: 'text-sm font-medium mb-1', content: 'text-xs' },
//     medium: { card: 'p-4', title: 'text-base font-medium mb-2', content: 'text-sm' },
//     large: { card: 'p-6', title: 'text-lg font-semibold mb-4', content: 'text-base' },
//   };

//   return (
//     <div
//       className={`bg-[#F7F7F7] rounded-[4px] transition-all duration-200 hover:shadow-md ${sizeClasses[size].card}`}
//     >
//       <div className="flex justify-between items-center mb-2">
//         <h3 className="text-[16px] font-[500] text-[#000929]">{title}</h3>
//         {toggle && <ToggleSwitch isEnabled={isEnabled} onToggle={toggleHandler} size={size} />}
//       </div>
//       {(isEnabled || !toggle) && (
//         <div className={`text-gray-600 ${sizeClasses[size].content}`}>{children}</div>
//       )}
//     </div>
//   );
// }

// function ToggleSwitch({ isEnabled, onToggle, size = 'medium' }) {
//   const sizeClasses = {
//     small: {
//       container: 'w-9 h-6',
//       text: 'text-[9px] top-[6px]',
//       knob: 'w-[16px] h-[16px] top-[2px]',
//       transform: isEnabled ? 'translate-x-6 ' : 'translate-x-1',
//     },
//     medium: {
//       container: 'w-14 h-[25px]',
//       text: 'text-[10px] top-[5.5px]',
//       knob: 'w-[18px] h-[18px] top-[3px]',
//       transform: isEnabled ? 'translate-x-7' : 'translate-x-1',
//     },
//     large: {
//       container: 'w-20 h-8',
//       text: 'text-xs top-[8px]',
//       knob: 'w-[20px] h-[20px] top-1',
//       transform: isEnabled ? 'translate-x-12' : 'translate-x-1',
//     },
//   };

//   return (
//     <label className="inline-flex items-center cursor-pointer">
//       <input type="checkbox" checked={isEnabled} onChange={onToggle} className="sr-only peer" />
//       <div
//         className={`relative rounded-full transition-colors duration-300 ${isEnabled ? 'bg-indigo-600' : 'bg-gray-400'} ${sizeClasses[size].container}`}
//       >
//         <span
//           className={`absolute font-medium text-white ${isEnabled ? 'left-1.5' : 'right-1.5 '} ${sizeClasses[size].text}`}
//         >
//           {isEnabled ? 'ON' : 'OFF'}
//         </span>
//         <span
//           className={`absolute bg-white rounded-full shadow-sm transition-all duration-300 ${sizeClasses[size].knob} ${sizeClasses[size].transform}`}
//         />
//       </div>
//     </label>
//   );
// }

// function Checkbox({ label, isChecked, onChange }) {
//   return (
//     <label className="flex items-center gap-2 text-[14px] text-[#4E4E4E] font-medium py-2">
//       <input
//         type="checkbox"
//         checked={isChecked}
//         onChange={(e) => onChange(e.target.checked)}
//         className="accent-[#7065F0]"
//       />
//       {label}
//     </label>
//   );
// }

// function InputWithIcon({ label, value, onChange }) {
//   return (
//     <div className="mb-2">
//       <div className="flex justify-center items-center gap-4">
//         <label className="text-[14px] text-[#4E4E4E] font-medium w-1/2">{label}</label>
//         <div className="flex items-center mt-2 bg-gray-100 px-2 py-1 rounded-md">
//           <div className="w-[2rem]">
//             <Image src={rupeeIcon} width={16} height={16} alt="rupees" />
//           </div>
//           <input
//             type="number"
//             placeholder="0000"
//             value={value}
//             onChange={onChange}
//             className="w-full bg-transparent border-none outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [appearance:textfield]"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// function InputWithSuffix({ placeholder, suffix, value, onChange }) {
//   return (
//     <div className="flex gap-2 items-center border border-[#D0D5DD] mt-2 bg-white py-0 rounded-[8px] pl-2">
//       <div className="w-[2rem]">
//         <Image src={rupeeIcon} width={16} height={16} alt="rupees" />
//       </div>
//       <input
//         type="number"
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         className="w-full bg-transparent border-none outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [appearance:textfield]"
//       />
//       <span className="text-sm text-[#7B61FF] font-medium bg-[#F1F0FE] whitespace-nowrap py-2 rounded-r-[8px] px-4">
//         {suffix}
//       </span>
//     </div>
//   );
// }

'use client';
import { useEffect, useState } from 'react';
import { Plus, ChevronUp, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import rupeeIcon from '@/public/servicesIcon/rupeeIcon.svg';
import { useDispatch } from 'react-redux';
import { createService, updateService } from '@/redux/store/features/services/serviceSlice';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';

export default function ServiceForm({
  purchaseType,
  selectedCategory,
  singleService,
  title,
  tags,
  description,
  serviceId,
}) {
  // Existing pricing state
  const [pricingType, setPricingType] = useState('perSquare');
  const [suffix, setSuffix] = useState('Per Sq. ft');
  const [servicePriceValue, setServicePriceValue] = useState('');
  const dispatch = useDispatch();
  const router = useRouter();

  // Add validation state
  const [validationErrors, setValidationErrors] = useState({});

  const handleRadioChange = (type) => {
    setPricingType(type);
    switch (type) {
      case 'perSquare':
        setSuffix('Per Sq. ft');
        break;
      case 'percentage':
        setSuffix('%');
        break;
      case 'fixed':
        setSuffix('₹');
        break;
      default:
        setSuffix('');
    }
  };

  // Service expiry days
  const [expiryDays, setExpiryDays] = useState(0);
  const increment = () => setExpiryDays((prev) => prev + 1);
  const decrement = () => setExpiryDays((prev) => Math.max(prev - 1, 0));

  // Dynamic states for payload
  const [peopleRequirement, setPeopleRequirement] = useState([]);
  // MODIFY: Changed from string to array for construction items
  const [construction, setConstruction] = useState([]);
  const [stampDuty, setStampDuty] = useState('');
  const [registerFee, setRegisterFee] = useState('');
  const staticDocuments = ['Adhar Card', 'Property Registry', 'PAN Card', 'Bank Passbook'];
  const [documentRequirement, setDocumentRequirement] = useState([]);
  const [documentOptions, setDocumentOptions] = useState(staticDocuments);
  const [newDocument, setNewDocument] = useState('');
  const [isAddingDocument, setIsAddingDocument] = useState(false);

  // Toggle people requirement checkbox
  const togglePeopleRequirement = (person, checked) => {
    setPeopleRequirement((prev) =>
      checked ? [...prev, person] : prev.filter((p) => p !== person)
    );
  };

  // MODIFY: Toggle construction items checkbox
  const toggleConstruction = (item, checked) => {
    setConstruction((prev) => (checked ? [...prev, item] : prev.filter((i) => i !== item)));
  };

  // Toggle document requirement
  const toggleDocumentRequirement = (doc, checked) => {
    setDocumentRequirement((prev) => (checked ? [...prev, doc] : prev.filter((d) => d !== doc)));
  };

  // Add new document option
  const addDocumentOption = () => {
    if (newDocument.trim() && !documentOptions.includes(newDocument.trim())) {
      setDocumentOptions((prev) => [...prev, newDocument.trim()]);
      setNewDocument('');
    }
    setIsAddingDocument(false);
  };

  // Remove document option
  const removeDocumentOption = (doc) => {
    // Remove from options
    setDocumentOptions((prev) => prev.filter((d) => d !== doc));
    // Remove from requirements if selected
    setDocumentRequirement((prev) => prev.filter((d) => d !== doc));
  };

  useEffect(() => {
    if (serviceId && singleService) {
      setPeopleRequirement(singleService?.people_requirement || []);
      // MODIFY: Handle construction data - it could be string (old) or array (new)
      const constructionData = singleService?.cunstruction || [];
      // If it's a string (old format), convert to array
      if (typeof constructionData === 'string') {
        try {
          // Try to parse if it's a JSON string
          const parsed = JSON.parse(constructionData);
          setConstruction(Array.isArray(parsed) ? parsed : []);
        } catch {
          // If it's not JSON, check if it's a single value
          setConstruction(constructionData ? [constructionData] : []);
        }
      } else {
        // It's already an array
        setConstruction(Array.isArray(constructionData) ? constructionData : []);
      }
      setStampDuty(singleService?.stamp_duty || '');
      setRegisterFee(singleService?.register || '');
      setDocumentRequirement(singleService?.document_requirement || []);
      setExpiryDays(singleService?.service_expiry || 0);

      if (singleService?.service_prices?.length) {
        const sp = singleService?.service_prices[0];
        setServicePriceValue(sp.value || '');
        setPricingType(sp.type === 'per_sq_fit' ? 'perSquare' : sp.type);
        setSuffix(sp.type === 'per_sq_fit' ? 'Per Sq. ft' : sp.type === 'percentage' ? '%' : '₹');
      }
      const serviceDocs = singleService?.document_requirement || [];

      // Combine static documents with any custom documents from the service
      const customDocs = serviceDocs.filter((doc) => !staticDocuments.includes(doc));
      setDocumentOptions([...staticDocuments, ...customDocs]);

      // Set the document requirements
      setDocumentRequirement(serviceDocs);
    }
  }, [serviceId, singleService]);

  // Dynamic payload
  // In your ServiceForm component, update the payload construction:
  const payload = {
    purchase: purchaseType,
    category: selectedCategory,
    title: title,
    tags: tags,
    description: description,
    people_requirement: peopleRequirement,
    // MODIFY: Ensure construction is always an array, even if empty
    cunstruction: Array.isArray(construction) ? construction : [],
    stamp_duty: Number(stampDuty) || 0,
    register: Number(registerFee) || 0,
    document_requirement: documentRequirement,
    service_price: [
      {
        value: Number(servicePriceValue) || 0,
        type:
          pricingType === 'perSquare'
            ? 'per_sq_fit'
            : pricingType === 'percentage'
              ? 'percentage'
              : 'fixed',
      },
    ],
    service_expiry: expiryDays,
  };

  const handleAddService = () => {
    // Validate all required fields
    const errors = {};
    
    if (!purchaseType) errors.purchaseType = 'Purchase type is required';
    if (!selectedCategory) errors.category = 'Category is required';
    if (!title || title.trim() === '') errors.title = 'Title is required';
    if (!tags || tags.length === 0) errors.tags = 'At least one tag is required';
    if (!description || description.trim() === '') errors.description = 'Description is required';
    if (!servicePriceValue || servicePriceValue === '' || Number(servicePriceValue) <= 0) {
      errors.servicePrice = 'Service price is required and must be greater than 0';
    }
    if (expiryDays === undefined || expiryDays === null || expiryDays <= 0) {
      errors.expiryDays = 'Service expiry days is required and must be greater than 0';
    }
    
    // If there are validation errors, show them and prevent submission
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      
      // Show toast for each error
      Object.values(errors).forEach(error => {
        // toast.error(error);
      });
      
      return; // Stop execution
    }
    
    // Clear validation errors if validation passes
    setValidationErrors({});
    
    const action = serviceId
      ? updateService({ id: serviceId, data: payload })
      : createService(payload);

    dispatch(action)
      .unwrap()
      .then(() => {
        toast.success(serviceId ? 'Service updated successfully!' : 'Service added successfully!');
        router.push('/admin/services-list');
      })
      .catch((err) => {
        toast.error(err?.message || 'Something went wrong');
      });
  };

  return (
    <>
      {/* Validation Error Messages */}
      {Object.keys(validationErrors).length > 0 && (
        <div className="mx-4 mt-2 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600 font-medium mb-1">Please fix the following errors:</p>
          <ul className="text-red-500 text-sm list-disc pl-5">
            {validationErrors.purchaseType && <li>{validationErrors.purchaseType}</li>}
            {validationErrors.category && <li>{validationErrors.category}</li>}
            {validationErrors.title && <li>{validationErrors.title}</li>}
            {validationErrors.tags && <li>{validationErrors.tags}</li>}
            {validationErrors.description && <li>{validationErrors.description}</li>}
            {validationErrors.servicePrice && <li>{validationErrors.servicePrice}</li>}
            {validationErrors.expiryDays && <li>{validationErrors.expiryDays}</li>}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {/* People Requirement */}
        <Card title="People Requirement" className="bg-[#F7F7F7]" toggle>
          {['Lawyer', 'Architecture', 'Interior Designer', 'Civil Engineer'].map((person) => (
            <Checkbox
              key={person}
              label={person}
              isChecked={peopleRequirement.includes(person)}
              onChange={(checked) => togglePeopleRequirement(person, checked)}
            />
          ))}
        </Card>

        {/* Service Expiry */}
        <Card title="Service Expiry" className="bg-[#F7F7F7]" toggle>
          <div
            className="flex items-center justify-between w-full rounded-[8px] border-1 border-[#D0D5DD] overflow-hidden"
            style={{ boxShadow: '0px 1px 2px 0px #1018280D' }}
          >
            {/* Buttons */}
            <div className="flex items-center rounded-md overflow-hidden w-full">
              <div className="flex flex-col bg-transparent pl-3">
                <button onClick={increment} className="text-[#7065F0] hover:bg-gray-100 w-fit">
                  <ChevronUp size={16} />
                </button>
                <button onClick={decrement} className="text-[#7065F0] hover:bg-gray-100 w-fit">
                  <ChevronDown size={16} />
                </button>
              </div>
              <input
                type="number"
                value={expiryDays}
                onChange={(e) => setExpiryDays(Number(e.target.value))}
                className="w-full px-2 py-1 outline-none text-[16px] text-[#B3B3B3]
                [&::-webkit-inner-spin-button]:appearance-none 
                [&::-webkit-outer-spin-button]:appearance-none 
                [appearance:textfield]"
              />
            </div>

            {/* Days Label */}
            <span className="text-[12px] text-[#7065F0] font-[500] bg-[#F1F0FE] px-8 py-2">
              Days
            </span>
          </div>
          
          {/* Service Expiry Error Message */}
          {validationErrors.expiryDays && (
            <p className="text-red-500 text-xs mt-2 font-medium">{validationErrors.expiryDays}</p>
          )}

          <p className="text-[12px] font-[300] text-[#3C3C3C] mt-12">
            Note :- This service will expire in the expected number of days if the customer does not
            fulfill the requirements.
          </p>
        </Card>

        {/* Documents Requirement */}
        <Card title="Documents Requirement" className="bg-[#F7F7F7]" toggle>
          {documentOptions.map((doc) => (
            <div key={doc} className="flex items-center justify-between">
              <Checkbox
                label={doc}
                isChecked={documentRequirement.includes(doc)}
                onChange={(checked) => toggleDocumentRequirement(doc, checked)}
              />
              {!staticDocuments.includes(doc) && (
                <button
                  onClick={() => removeDocumentOption(doc)}
                  className="text-red-500 hover:text-red-700 ml-2"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          ))}

          {isAddingDocument ? (
            <div className="flex items-center mt-2">
              <input
                type="text"
                value={newDocument}
                onChange={(e) => setNewDocument(e.target.value)}
                placeholder="New document name"
                className="flex-1 border rounded-l py-1 px-2 text-sm"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && addDocumentOption()}
              />
              <button
                onClick={addDocumentOption}
                className="bg-blue-500 text-white px-2 py-1 rounded-r"
              >
                Add
              </button>
              <button onClick={() => setIsAddingDocument(false)} className="text-gray-500 ml-2">
                <X size={18} />
              </button>
            </div>
          ) : (
            <button
              className="text-sm text-[#7B61FF] mt-2 flex items-center gap-1 font-medium"
              onClick={() => setIsAddingDocument(true)}
            >
              <Plus size={14} /> Add Document Option
            </button>
          )}
        </Card>

        {/* MODIFY: Construction Items - Changed from input to checkboxes */}
        <Card title="Construction Items" className="bg-[#F7F7F7]" toggle>
          {['Painting', 'Wiring', 'Sanitary', 'Flooring', 'Kitchen', 'Outdoor'].map((item) => (
            <Checkbox
              key={item}
              label={item}
              isChecked={construction.includes(item)}
              onChange={(checked) => toggleConstruction(item, checked)}
            />
          ))}
        </Card>

        {/* Circle Rate */}
        <Card title="Circle Rate" className="bg-[#F7F7F7]" toggle>
          <InputWithIcon
            label="Stamp Duty"
            value={stampDuty}
            onChange={(e) => setStampDuty(e.target.value)}
          />
          <InputWithIcon
            label="Registar"
            value={registerFee}
            onChange={(e) => setRegisterFee(e.target.value)}
          />
        </Card>

        {/* Service Price */}
        <Card title="Service Price" className="bg-[#F7F7F7]">
          <div className="flex items-center gap-4 text-sm font-medium">
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="pricing"
                checked={pricingType === 'perSquare'}
                onChange={() => handleRadioChange('perSquare')}
              />{' '}
              Per Square feet
            </label>
            <label className="flex items-center gap-1">
              <input
                type="radio"
                name="pricing"
                checked={pricingType === 'fixed'}
                onChange={() => handleRadioChange('fixed')}
              />{' '}
              Fixed
            </label>
          </div>
          <div>
            <InputWithSuffix
              placeholder="0000"
              suffix={suffix}
              value={servicePriceValue}
              onChange={(e) => setServicePriceValue(e.target.value)}
            />
            {/* Service Price Error Message */}
            {validationErrors.servicePrice && (
              <p className="text-red-500 text-xs mt-2 font-medium">{validationErrors.servicePrice}</p>
            )}
          </div>
        </Card>
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-end items-center w-[90%] md:w-1/2 gap-6 mt-8 mb-4 ml-5">
        <button
          className="cursor-pointer rounded-[5.6px] w-full text-white text-sm px-6 py-1 bg-[#7065F0] hover:bg-[#6050e0] transition-colors"
          onClick={handleAddService}
        >
          {serviceId ? 'Update Service' : 'Add Service'}
        </button>
        <button
          className="cursor-pointer rounded-[5.6px] w-full text-[#DC362E] text-sm px-6 py-1 bg-red-100 border border-[#DC362E] hover:bg-red-50 transition-colors"
          onClick={() => router.push('/admin/services-list')}
        >
          Cancel
        </button>
      </div>
    </>
  );
}

// --- Subcomponents ---
function Card({ title, children, toggle, size = 'medium' }) {
  const [isEnabled, setIsEnabled] = useState(true);
  const toggleHandler = () => setIsEnabled((prev) => !prev);

  const sizeClasses = {
    small: { card: 'p-3', title: 'text-sm font-medium mb-1', content: 'text-xs' },
    medium: { card: 'p-4', title: 'text-base font-medium mb-2', content: 'text-sm' },
    large: { card: 'p-6', title: 'text-lg font-semibold mb-4', content: 'text-base' },
  };

  return (
    <div
      className={`bg-[#F7F7F7] rounded-[4px] transition-all duration-200 hover:shadow-md ${sizeClasses[size].card}`}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-[16px] font-[500] text-[#000929]">{title}</h3>
        {toggle && <ToggleSwitch isEnabled={isEnabled} onToggle={toggleHandler} size={size} />}
      </div>
      {(isEnabled || !toggle) && (
        <div className={`text-gray-600 ${sizeClasses[size].content}`}>{children}</div>
      )}
    </div>
  );
}

function ToggleSwitch({ isEnabled, onToggle, size = 'medium' }) {
  const sizeClasses = {
    small: {
      container: 'w-9 h-6',
      text: 'text-[9px] top-[6px]',
      knob: 'w-[16px] h-[16px] top-[2px]',
      transform: isEnabled ? 'translate-x-6 ' : 'translate-x-1',
    },
    medium: {
      container: 'w-14 h-[25px]',
      text: 'text-[10px] top-[5.5px]',
      knob: 'w-[18px] h-[18px] top-[3px]',
      transform: isEnabled ? 'translate-x-7' : 'translate-x-1',
    },
    large: {
      container: 'w-20 h-8',
      text: 'text-xs top-[8px]',
      knob: 'w-[20px] h-[20px] top-1',
      transform: isEnabled ? 'translate-x-12' : 'translate-x-1',
    },
  };

  return (
    <label className="inline-flex items-center cursor-pointer">
      <input type="checkbox" checked={isEnabled} onChange={onToggle} className="sr-only peer" />
      <div
        className={`relative rounded-full transition-colors duration-300 ${isEnabled ? 'bg-indigo-600' : 'bg-gray-400'} ${sizeClasses[size].container}`}
      >
        <span
          className={`absolute font-medium text-white ${isEnabled ? 'left-1.5' : 'right-1.5 '} ${sizeClasses[size].text}`}
        >
          {isEnabled ? 'ON' : 'OFF'}
        </span>
        <span
          className={`absolute bg-white rounded-full shadow-sm transition-all duration-300 ${sizeClasses[size].knob} ${sizeClasses[size].transform}`}
        />
      </div>
    </label>
  );
}

function Checkbox({ label, isChecked, onChange }) {
  return (
    <label className="flex items-center gap-2 text-[14px] text-[#4E4E4E] font-medium py-2">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(e) => onChange(e.target.checked)}
        className="accent-[#7065F0]"
      />
      {label}
    </label>
  );
}

function InputWithIcon({ label, value, onChange }) {
  return (
    <div className="mb-2">
      <div className="flex justify-center items-center gap-4">
        <label className="text-[14px] text-[#4E4E4E] font-medium w-1/2">{label}</label>
        <div className="flex items-center mt-2 bg-gray-100 px-2 py-1 rounded-md">
          <div className="w-[2rem]">
            <Image src={rupeeIcon} width={16} height={16} alt="rupees" />
          </div>
          <input
            type="number"
            placeholder="0000"
            value={value}
            onChange={onChange}
            className="w-full bg-transparent border-none outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [appearance:textfield]"
          />
        </div>
      </div>
    </div>
  );
}

function InputWithSuffix({ placeholder, suffix, value, onChange }) {
  return (
    <div className="flex gap-2 items-center border border-[#D0D5DD] mt-2 bg-white py-0 rounded-[8px] pl-2">
      <div className="w-[2rem]">
        <Image src={rupeeIcon} width={16} height={16} alt="rupees" />
      </div>
      <input
        type="number"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-transparent border-none outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [appearance:textfield]"
      />
      <span className="text-sm text-[#7B61FF] font-medium bg-[#F1F0FE] whitespace-nowrap py-2 rounded-r-[8px] px-4">
        {suffix}
      </span>
    </div>
  );
}