// store/slices/customerDetailsSlice.js
import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchCustomerDetails = createAsyncThunk(
  'customerDetails/fetchCustomerDetails',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post(`/customers/customer-details`, {id});
      
      return response?.data?.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch customer details');
    }
  }
);

const customerDetailsSlice = createSlice({
  name: 'customerDetails',
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCustomerDetails: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomerDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomerDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action?.payload;
      })
      .addCase(fetchCustomerDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload;
      });
  },
});

export const { clearCustomerDetails } = customerDetailsSlice.actions;
export default customerDetailsSlice.reducer;
