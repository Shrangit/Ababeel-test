// 'use client';
// import React, { useEffect, useState } from 'react';

// const Permission = ({ permissionsArray, setPermissionsArray, singleStaff }) => {
//   const permissionGroups = [
//     {
//       title: 'User and Query Management',
//       permissions: ['Customer List', 'Customer Query'],
//     },
//     {
//       title: 'Engineer Management',
//       permissions: ['Engineer List', 'Add Engineer'],
      
//     },
//     {
//       title: 'Property Management',
//       permissions: [
//         'Property View',
//         'User Property List',
//         'Admin Property List',
//         'City List',
//         'Locality List',
//         'Site List',
//         'Add City',
//         'Add Locality',
//         'Add Site',
//         'Add Property',
//       ],
//     },
//     {
//       title: 'Testimonial Management',
//       permissions: ['Testimonial List', 'Add Testimonial', 'Viedo Review', 'Text Review'],
//     },
//     {
//       title: 'Staff Management',
//       permissions: ['Staff List', 'Add Staff'],
//     },
//      {
//       title: 'Service Management',
//       permissions: ['Add Services', 'Services List', 'Category List'],
//     }, // i newly add this but i am not able to
//   ];

//   useEffect(() => {
//   if (singleStaff?.permissions?.length) {
//     setPermissionsArray(singleStaff.permissions);
//   }
// }, [singleStaff]);

//   const [permissions, setPermissions] = useState(() => {
//     const all = {};
//     permissionGroups.forEach((group) => {
//       group.permissions.forEach((perm) => {
//         all[perm] = permissionsArray.includes(perm);
//       });
//     });
//     return all;
//   });

//   // Sync permissions with permissionsArray
//   useEffect(() => {
//     const updated = {};
//     permissionGroups.forEach((group) => {
//       group.permissions.forEach((perm) => {
//         updated[perm] = permissionsArray.includes(perm);
//       });
//     });
//     setPermissions(updated);
//   }, [permissionsArray]);

//   const handleToggle = (perm) => {
//     const newPermissions = { ...permissions, [perm]: !permissions[perm] };
//     setPermissions(newPermissions);

//     // Update parent's permissionsArray
//     const updatedArray = Object.keys(newPermissions).filter((key) => newPermissions[key]);
//     setPermissionsArray(updatedArray);
//   };

//   const selectAll = () => {
//     const allPermissions = permissionGroups.flatMap((group) => group.permissions);
//     setPermissionsArray(allPermissions);
//   };

//   const clearAll = () => {
//     setPermissionsArray([]);
//   };

//   const isChecked = (perm) => permissionsArray.includes(perm);

//   return (
//     <div>
//       <div className="flex flex-col md:flex-row lg:flex-row xl:flex-row items-center justify-between mb-4">
//         <h2 className=" text-[25px] md:text-[29px] lg:text-[32px] xl:text-[32px] font-[600] text-start w-full">
//           Permission Access
//         </h2>
//         <div className="flex justify-between md:justify-end lg:justify-end xl:justify-end w-full md:fit gap-4">
//           <button
//             type="button"
//             onClick={selectAll}
//             className="text-sm cursor-pointer text-indigo-600 hover:underline border border-indigo-600 rounded-full px-4 py-1"
//           >
//             Select all
//           </button>
//           <button
//             type="button"
//             onClick={clearAll}
//             className="text-sm cursor-pointer bg-indigo-600 text-white rounded-full px-4 py-1 hover:bg-indigo-700"
//           >
//             Clear
//           </button>
//         </div>
//       </div>

//       <div className="flex flex-col lg:flex-row gap-8 mt-6">
//         {/* Column 1 */}
//         <div className="flex-1 space-y-6">
//           {permissionGroups
//             .filter(
//               (group) =>
//                 group.title === 'User and Query Management' || group.title === 'Engineer Management'
//             )
//             .map((group) => (
//               <div key={group.title}>
//                 <h3 className="text-[16px] font-[500] text-[#000929] mb-2">{group.title}</h3>
//                 <div className="flex flex-col gap-3">
//                   {group.permissions.map((perm) => (
//                     <label
//                       key={perm}
//                       className="flex items-center gap-2 text-[14px] font-[500] text-[#000929]"
//                     >
//                       <input
//                         type="checkbox"
//                         name={perm}
//                         checked={isChecked(perm)}
//                         onChange={() => handleToggle(perm)}
//                         className="w-[16px] h-[16px] border cursor-pointer border-[#BEBEBE] rounded-[3.5px] appearance-none checked:bg-[#7757F4] checked:border-transparent checked:after:content-['✓'] checked:after:text-white checked:after:text-[12px] checked:after:block checked:after:text-center checked:after:leading-[15px]"
//                       />
//                       <span>{perm}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             ))}
//         </div>

//         {/* Column 2 */}
//         <div className="flex-1 space-y-6">
//           {permissionGroups
//             .filter((group) => group.title === 'Property Management')
//             .map((group) => (
//               <div key={group.title}>
//                 <h3 className="text-[16px] font-[500] text-[#000929] mb-2">{group.title}</h3>
//                 <div className="flex flex-col gap-3">
//                   {group.permissions.map((perm) => (
//                     <label
//                       key={perm}
//                       className="flex items-center gap-2 text-[14px] font-[500] text-[#000929]"
//                     >
//                       <input
//                         type="checkbox"
//                         name={perm}
//                         checked={isChecked(perm)}
//                         onChange={() => handleToggle(perm)}
//                         className="w-[16px] cursor-pointer h-[16px] border border-[#BEBEBE] rounded-[3.5px] appearance-none checked:bg-[#7757F4] checked:border-transparent checked:after:content-['✓'] checked:after:text-white checked:after:text-[12px] checked:after:block checked:after:text-center checked:after:leading-[15px]"
//                       />
//                       <span>{perm}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             ))}
//         </div>

//         {/* Column 3 */}
//         <div className="flex-1 space-y-6">
//           {permissionGroups
//             .filter(
//               (group) =>
//                 group.title === 'Testimonial Management' || group.title === 'Staff Management'
//             )
//             .map((group) => (
//               <div key={group.title}>
//                 <h3 className="text-[16px] font-[500] text-[#000929] mb-2">{group.title}</h3>
//                 <div className="flex flex-col gap-3">
//                   {group.permissions.map((perm) => (
//                     <label
//                       key={perm}
//                       className="flex items-center gap-2 text-[14px] font-[500] text-[#000929]"
//                     >
//                       <input
//                         type="checkbox"
//                         name={perm}
//                         checked={isChecked(perm)}
//                         onChange={() => handleToggle(perm)}
//                         className="cursor-pointer w-[16px] h-[16px] border border-[#BEBEBE] rounded-[3.5px] appearance-none checked:bg-[#7757F4] checked:border-transparent checked:after:content-['✓'] checked:after:text-white checked:after:text-[12px] checked:after:block checked:after:text-center checked:after:leading-[15px]"
//                       />
//                       <span>{perm}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Permission;

'use client';
import React, { useEffect, useState } from 'react';

const Permission = ({ permissionsArray, setPermissionsArray, singleStaff }) => {
  const permissionGroups = [
    {
      title: 'User and Query Management',
      permissions: ['Customer List', 'Customer Query'],
    },
    {
      title: 'Engineer Management',
      permissions: ['Engineer List', 'Add Engineer'],
    },
    
    {
      title: 'Testimonial Management',
      permissions: ['Testimonial List', 'Add Testimonial', 'Video Review', 'Text Review'],
    },
    {
      title: 'Staff Management',
      permissions: ['Staff List', 'Add Staff'],
    },
    {
      title: 'Service Management',
      permissions: ['Add Services', 'Services List', 'Category List'],
    },
    {
      title: 'Construction Management',
      permissions: ['Brand List', 'Construction Items', 'Construction Item List'],
    },
    {
      title: 'Service Order',
      permissions: ['Order List'],
    },

    {
      title: 'Property Management',
      permissions: [
        'Property View',
        'User Property List',
        'Admin Property List',
        'City List',
        'Locality List',
        'Site List',
        'Add City',
        'Add Locality',
        'Add Site',
        'Add Property',
      ],
    },
     {
      title: 'Notification Management',
      permissions: ['Notification List', 'Add Notification'],
    },
  ];

  // Initialize permissions based on incoming props
  const [permissions, setPermissions] = useState({});

  // Sync with singleStaff data (edit mode)
  useEffect(() => {
    if (singleStaff?.permissions?.length) {
      setPermissionsArray(singleStaff.permissions);
    }
  }, [singleStaff]);

  // Update local state whenever permissionsArray changes
  useEffect(() => {
    const updated = {};
    permissionGroups.forEach((group) => {
      group.permissions.forEach((perm) => {
        updated[perm] = permissionsArray.includes(perm);
      });
    });
    setPermissions(updated);
  }, [permissionsArray]);

  const handleToggle = (perm) => {
    const newPermissions = { ...permissions, [perm]: !permissions[perm] };
    setPermissions(newPermissions);
    const updatedArray = Object.keys(newPermissions).filter((key) => newPermissions[key]);
    setPermissionsArray(updatedArray);
  };

  const selectAll = () => {
    const allPermissions = permissionGroups.flatMap((group) => group.permissions);
    setPermissionsArray(allPermissions);
  };

  const clearAll = () => {
    setPermissionsArray([]);
  };

  const isChecked = (perm) => permissionsArray.includes(perm);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-4">
        <h2 className="text-[25px] md:text-[29px] lg:text-[32px] font-[600] text-start w-full">
          Permission Access
        </h2>
        <div className="flex justify-between md:justify-end w-full gap-4">
          <button
            type="button"
            onClick={selectAll}
            className="text-sm cursor-pointer text-indigo-600 hover:underline border border-indigo-600 rounded-full px-4 py-1"
          >
            Select all
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="text-sm cursor-pointer bg-indigo-600 text-white rounded-full px-4 py-1 hover:bg-indigo-700"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Permission Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
        {permissionGroups.map((group) => (
          <div key={group.title} className="space-y-3">
            <h3 className="text-[16px] font-[500] text-[#000929] mb-2">{group.title}</h3>
            <div className="flex flex-col gap-3">
              {group.permissions.map((perm) => (
                <label
                  key={perm}
                  className="flex items-center gap-2 text-[14px] font-[500] text-[#000929]"
                >
                  <input
                    type="checkbox"
                    name={perm}
                    checked={isChecked(perm)}
                    onChange={() => handleToggle(perm)}
                    className="w-[16px] h-[16px] cursor-pointer border border-[#BEBEBE] rounded-[3.5px] appearance-none checked:bg-[#7757F4] checked:border-transparent checked:after:content-['✓'] checked:after:text-white checked:after:text-[12px] checked:after:block checked:after:text-center checked:after:leading-[15px]"
                  />
                  <span>{perm}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Permission;
