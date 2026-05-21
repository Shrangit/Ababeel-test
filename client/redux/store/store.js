import { configureStore } from '@reduxjs/toolkit';
import loginSlice from './features/auth/loginSlice';
import resetPasswordReducer from './features/auth/resetPasswordSlice';
import customerReducer from './features/customers/customersSlice';
import customerDetailsReducer from './features/customers/customerDetailsSlice';
import queryReplyReducer from './features/queries/queryRepliesSlice';
import queriesReducer from './features/queries/queriesSlice';
import cityReducer from './features/city/citySlices';
import localityReducer from './features/locality/localitySlice';
import siteReducer from './features/sites/siteSlice';
import propertiesReducer from './features/admin-property/propertySlice';
import userPropertyReducer from './features/user-property/userPropertySlice';
import staffReducer from './features/staff/staffSlice';
import testimonialReducer from './features/testimonial/testimonialSlice';
import engineerReducer from './features/engineers/engineerSlice';
import servicesReducer from './features/services/serviceSlice';
import categoryRducer from './features/category/categorySlice';
import constructionReducer from './features/construction/constructionSlice';
import brandsReducer from './features/brands/brandSlice';
import orderReducer from './features/order/orderSlice';
import viewPropertyReducer from './features/viewProperty/viewPropertySlice';
import notificationReducer from './features/notification/notificationSlice';
import allCitiesReducer from './features/allCities/allCities';
import textReviewReducer from './features/textReview/textReviewSlice';
import viedoReviewReducer from './features/viedo-review/videoReviewSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: loginSlice,
      resetPassword: resetPasswordReducer,
      customers: customerReducer,
      customerDetails: customerDetailsReducer,
      queryReplies: queryReplyReducer,
      queries: queriesReducer,
      city: cityReducer,
      locality:localityReducer,
      site: siteReducer,
      properties: propertiesReducer,
      userProperty: userPropertyReducer,
      staff: staffReducer,
      testimonial: testimonialReducer,
      engineers: engineerReducer,
      services: servicesReducer,
      category: categoryRducer,
      construction: constructionReducer,
      brands: brandsReducer,
      orders: orderReducer,
      viewProperty: viewPropertyReducer,
      notification: notificationReducer,
      allcities: allCitiesReducer,
      textReview: textReviewReducer,
      viedoReview: viedoReviewReducer
    },
  });
};
