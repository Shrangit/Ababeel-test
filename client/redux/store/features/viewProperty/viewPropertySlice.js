// import axiosClient from "@/lib/utils/axiosClient";
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// //  Async thunk to fetch all properties (admin + user) with pagination
// export const fetchAllProperties = createAsyncThunk(
//   "viewProperty/fetchAllProperties",
//   async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
//     try {
//       const response = await axiosClient.get("/viewProperty/getAllCreatedProperties", {
//         params: { page, limit },
//       });
//       return response.data; // { properties, pagination }
//     } catch (error) {
//       return rejectWithValue(
//         error.response?.data?.message || "Failed to fetch properties"
//       );
//     }
//   }
// );

// const viewPropertySlice = createSlice({
//   name: "viewProperty",
//   initialState: {
//     properties: [],
//     pagination: {
//       totalItems: 0,
//       totalPages: 0,
//       currentPage: 1,
//     },
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchAllProperties.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchAllProperties.fulfilled, (state, action) => {
//         state.loading = false;
//         state.properties = action.payload.properties;
//         state.pagination = action.payload.pagination;
//       })
//       .addCase(fetchAllProperties.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export default viewPropertySlice.reducer;

// redux/store/features/viewProperty/viewPropertySlice.js
import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Thunk: Fetch properties with filters
export const fetchAllProperties = createAsyncThunk(
  'viewProperty/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      // Convert object to query string
      const query = new URLSearchParams(params).toString();
      const res = await axiosClient.get(`/viewProperty/getAllCreatedProperties?${query}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// list property id and name
export const getPropertyIdAndName = createAsyncThunk(
  'viewProperty/getPropertyIdAndName',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get('/viewProperty/list-property-id-and-name');
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// NEW: get price range thunk
export const getPriceRange = createAsyncThunk(
  'viewProperty/getPriceRange',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get('/viewProperty/getPriceRange');
      // Expecting res.data = { success:true, message:..., data: { min_price, max_price } }
      // normalize returned payload to keep consistency
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const viewPropertySlice = createSlice({
  name: 'viewProperty',
  initialState: {
    properties: [],
    propertyIdName: [],
    // new state for price range
    priceRange: {
      min_price: '0.00',
      max_price: '0.00',
    },
    pagination: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProperties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.properties = action.payload.properties;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchAllProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // property id and name
      .addCase(getPropertyIdAndName.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPropertyIdAndName.fulfilled, (state, action) => {
        state.loading = false;
        state.propertyIdName = action.payload;
      })
      .addCase(getPropertyIdAndName.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // PRICE RANGE reducers
      .addCase(getPriceRange.pending, (state) => {
        state.priceLoading = true;
        state.priceError = null;
      })
      .addCase(getPriceRange.fulfilled, (state, action) => {
        state.priceLoading = false;
        // action.payload expected: { success: true, message: '...', data: { min_price, max_price } }
        const payload = action.payload;
        const data = payload?.data ?? payload;
        state.priceRange = {
          min_price: data?.min_price?.toString?.() ?? '0.00',
          max_price: data?.max_price?.toString?.() ?? '0.00',
        };
      })
      .addCase(getPriceRange.rejected, (state, action) => {
        state.priceLoading = false;
        state.priceError = action.payload || action.error?.message;
      });
  },
});

export default viewPropertySlice.reducer;
