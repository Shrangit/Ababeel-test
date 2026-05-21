// app/redux/features/staff/staffSlice.js
import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Get all staff with filters/pagination
export const fetchStaffList = createAsyncThunk(
  'staff/fetchStaffList',
  async (params, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/auth/staff-list', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Add staff
export const addStaff = createAsyncThunk(
  'staff/addStaff',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/add-staff', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get single staff detail
export const getSingleStaffDetail = createAsyncThunk(
  'staff/getSingleStaffDetail',
  async (staff_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get(`/auth/staff/${staff_id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update staff
export const updateStaff = createAsyncThunk(
  'staff/updateStaff',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/staff/edit', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Delete staff
export const deleteStaff = createAsyncThunk(
  'staff/deleteStaff',
  async (staff_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/staff-delete', {
        staff_id,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Toggle staff status (activate/deactivate)
export const toggleStaffStatus = createAsyncThunk(
  'staff/toggleStatus',
  async ({ admin_id, is_active }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/update-status', {
        admin_id,
        is_active,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const staffSlice = createSlice({
  name: 'staff',
  initialState: {
    staffList: [],
    loading: false,
    error: null,

    pagination: {
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
    },
    singleStaff: null, // <-- for detailed modal view
    singleStaffLoading: false,
  },

  reducers: {
    clearSingleStaff: (state) => {
      state.singleStaff = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchStaffList.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchStaffList.fulfilled, (state, action) => {
        state.loading = false;
        state.staffList = action.payload.data;
        state.pagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(fetchStaffList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add
      .addCase(addStaff.fulfilled, (state, action) => {
        state.staffList.unshift(action.payload.data);
      })
      // Update
      .addCase(updateStaff.fulfilled, (state, action) => {
        // Reload is better, or update local list if needed
      })
      // Delete
      .addCase(deleteStaff.fulfilled, (state, action) => {
        state.staffList = state.staffList.filter((staff) => staff.admin_id !== action.meta.arg);
      })
      // Toggle
      .addCase(toggleStaffStatus.fulfilled, (state, action) => {
        const index = state.staffList.findIndex(
          (staff) => staff.admin_id === action.payload.data.admin_id
        );
        if (index !== -1) {
          state.staffList[index].is_active = action.payload.data.is_active;
        }
      })

      // Get single staff detail
      .addCase(getSingleStaffDetail.pending, (state) => {
        state.singleStaffLoading = true;
        state.singleStaff = null;
      })
      .addCase(getSingleStaffDetail.fulfilled, (state, action) => {
        state.singleStaffLoading = false;
        state.singleStaff = action.payload.data;
      })
      .addCase(getSingleStaffDetail.rejected, (state, action) => {
        state.singleStaffLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSingleStaff } = staffSlice.actions;

export default staffSlice.reducer;
