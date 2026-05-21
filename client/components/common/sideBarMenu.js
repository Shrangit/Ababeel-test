import propertyIcon from '@/public/propertyIcons/property_icon.svg';
import unslectedPropertIcon from '@/public/propertyIcons/unselectedProperty_icon.svg';
import unselectedQueryIcon from '@/public/logos/queryIcon/unselectedQueryIcon.svg';
import selectedQueryIcon from '@/public/logos/queryIcon/selectedQueryIcon.svg';
import TestimonialUnselectedIcon from '@/public/logos/queryIcon/dashicons_testimonial.svg';
import testimonialSelecetdIcon from '@/public/testimonialIcon/testimonialSelectedIcon.svg';
import staffUnselectedIcon from '@/public/logos/queryIcon/ix_user-management-settings-filled.svg';
import engineerSelectedIcon from '@/public/engineerIcon/engineerSelectedIcon.svg';
import engineerUnSelectedIcon from '@/public/engineerIcon/engineerUnSelectedIcon.svg';
import selectedStaffIcon from '@/public/selected_staff.svg';
import servicesSelectedIcon from '@/public/servicesIcon/servicesSelectedIcon.svg';
import servicesUnSelectedIcon from '@/public/servicesIcon/servicesUnSelectedIcon.svg';
import selectedConstructionIcon from '@/public/constructionIcon/selectedConstructionIcon.svg';
import unselectedConstructionIcon from '@/public/constructionIcon/unSelectedConstructionIcon.svg';
import NotificationSelectedIcon from '@/public/notificationIcon/NotificationSelectedIcon.svg';
import NotificationUnselectedIcon from '@/public/notificationIcon/UnSelectedNotificationIcon.svg';

const menuItems = [
  {
    parent: 'User & Query Management',
    icon: {
      active: selectedQueryIcon,
      inactive: unselectedQueryIcon,
    },
    children: [
      { label: 'Customer List', path: '/customer-list', permission: 'Customer List' },
      { label: 'Customer Query', path: '/admin/queries', permission: 'Customer Query' },
    ],
  },
  {
    parent: 'Property Management',
    icon: {
      active: propertyIcon,
      inactive: unslectedPropertIcon,
    },
    children: [
      { label: 'Property View', path: '/admin/property-view', permission: 'Property View' },
      {
        label: 'User Property List',
        path: '/admin/user-property-list',
        permission: 'User Property List',
      },
      {
        label: 'Admin Property List',
        path: '/admin/admin-property-list',
        permission: 'Admin Property List',
      },
      { label: 'City List', path: '/admin/city-list', permission: 'City List' },
      { label: 'Locality List', path: '/admin/locality-list', permission: 'Locality List' },
      { label: 'Site List', path: '/admin/site-list', permission: 'Site List' },
      { label: 'Add City', path: '/admin/add-city', permission: 'Add City' },
      { label: 'Add Locality', path: '/admin/add-locality', permission: 'Add Locality' },
      { label: 'Add Site', path: '/admin/add-site', permission: 'Add Site' },
      { label: 'Add Property', path: '/admin/add-property', permission: 'Add Property' },
    ],
  },
  {
    parent: 'Staff Management',
    icon: {
      active: selectedStaffIcon,
      inactive: staffUnselectedIcon,
    },
    children: [
      { label: 'Add Staff', path: '/admin/add-staff', permission: 'Add Staff' },
      { label: 'Staff List', path: '/admin/staff-list', permission: 'Staff List' },
    ],
  },
  {
    parent: 'Testimonial Management',
    icon: {
      active: testimonialSelecetdIcon,
      inactive: TestimonialUnselectedIcon,
    },
    children: [
      { label: 'Add Testimonial', path: '/admin/add-testimonial', permission: 'Add Testimonial' },
      {
        label: 'Testimonial List',
        path: '/admin/testimonial-list',
        permission: 'Testimonial List',
      },
      { label: 'Video Review', path: '/admin/video-review-list', permission: 'Video Review' },
      { label: 'Text Review', path: '/admin/text-review-list', permission: 'Text Review' },
    ],
  },
  {
    parent: 'Engineer Management',
    icon: {
      active: engineerSelectedIcon,
      inactive: engineerUnSelectedIcon,
    },
    children: [
      { label: 'Add Engineer', path: '/admin/add-engineering', permission: 'Add Engineer' },
      { label: 'Engineer List', path: '/admin/engineering-list', permission: 'Engineer List' },
    ],
  },
  {
    parent: ' Services Management',
    icon: {
      active: servicesSelectedIcon,
      inactive: servicesUnSelectedIcon,
    },
    children: [
      { label: 'Add Services', path: '/admin/add-services', permission: 'Add Services' },
      { label: 'Services List', path: '/admin/services-list', permission: 'Services List' },
      { label: 'Category List', path: '/admin/category-list', permission: 'Category List' },
    ],
  },
  {
    parent: 'Construction Management',
    icon: {
      active: selectedConstructionIcon,
      inactive: unselectedConstructionIcon,
    },
    children: [
      {
        label: 'Construction Items',
        path: '/admin/add-construction',
        permission: 'Add Construction',
      },
      { label: 'Brand List', path: '/admin/brand-list', permission: 'Brand List' },

      {
        label: 'Construction Item List',
        path: '/admin/construction-item-list',
        permission: 'Construction List',
      },
    ],
  },
  {
    parent: 'Service Order',
    icon: {
      active: selectedConstructionIcon,
      inactive: unselectedConstructionIcon,
    },
    children: [{ label: 'Order List', path: '/admin/order-list', permission: 'Order List' }],
  },
  {
    parent: 'Notification Management',
    icon: {
      active: NotificationSelectedIcon,
      inactive: NotificationUnselectedIcon,
    },
    children: [
      {
        label: 'Notification List',
        path: '/admin/notification-list',
        permission: 'Notification List',
      },
      {
        label: 'Add Notification',
        path: '/admin/add-notification',
        permission: 'Add Notification',
      },
    ],
  },
];

module.exports = sideBarMenu;