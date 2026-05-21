import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Upload assets (image & video)
export const uploadAssets = createAsyncThunk(
  'userProperty/uploadAssets',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/userProperty/upload-assets', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Create a user property
export const createUserProperty = createAsyncThunk(
  'userProperty/create',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/userProperty/add-user-property', payload);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Get all user properties (with filters + pagination)
export const getAllUserProperties = createAsyncThunk(
  'userProperty/getAll',
  async (
    { page = 1, limit = 10, sortBy, propertyTypes = [], dateFrom, dateTo, searchValue },
    { rejectWithValue }
  ) => {
    try {
      let queryParams = new URLSearchParams();
      queryParams.append('page', page);
      queryParams.append('limit', limit);

      if (sortBy) queryParams.append('sortBy', sortBy);
      if (propertyTypes.length > 0) {
        queryParams.append('propertyTypes', JSON.stringify(propertyTypes));
      }
      if (dateFrom && dateTo) {
        queryParams.append('dateFrom', dateFrom);
        queryParams.append('dateTo', dateTo);
      }

      if (searchValue) queryParams.append('searchValue', searchValue);

      const response = await axiosClient.get(
        `/userProperty/get-user-properties?${queryParams.toString()}`
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


// Update approval status
export const updateApprovalStatus = createAsyncThunk(
  'userProperty/updateApprovalStatus',
  async ({ property_id, is_approved }, thunkAPI) => {
    try {
      const response = await axiosClient.post('/userProperty/update-approval', {
        property_id,
        is_approved,
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteUserProperty = createAsyncThunk(
  'userProperty/delete',
  async (propertyId, { rejectWithValue }) => {
    try {
      await axiosClient.delete(`/userProperty/delete-user-property/${propertyId}`);
      return propertyId; // return only id for removing from store
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Get single property details
export const getUserPropertyById = createAsyncThunk(
  'userProperty/getById',
  async (propertyId, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get(`/userProperty/get-user-property/${propertyId}`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Update sale status
export const updateSaleStatus = createAsyncThunk(
  'userProperty/updateSaleStatus',
  async ({ property_id, sale_status }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/userProperty/update-sale-status', {
        property_id,
        sale_status,
      });
      return response.data; // backend returns { success, message, data }
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const userPropertySlice = createSlice({
  name: 'userProperty',
  initialState: {
    uploading: false,
    creating: false,
    loading: false,
    error: null,
    uploadData: null,
    selectedProperty: null,
    properties: [],
    pagination: {
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Upload Assets
      .addCase(uploadAssets.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(uploadAssets.fulfilled, (state, action) => {
        state.uploading = false;
        state.uploadData = action.payload;
      })
      .addCase(uploadAssets.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload;
      })

      // Create Property
      .addCase(createUserProperty.pending, (state) => {
        state.creating = true;
        state.error = null;
      })
      .addCase(createUserProperty.fulfilled, (state) => {
        state.creating = false;
      })
      .addCase(createUserProperty.rejected, (state, action) => {
        state.creating = false;
        state.error = action.payload;
      })

      // Get All Properties (with filters)
      .addCase(getAllUserProperties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllUserProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.properties = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAllUserProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Toggle isApproved
      .addCase(updateApprovalStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateApprovalStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.data;
        const index = state.properties.findIndex((p) => p.property_id === updated.property_id);
        if (index !== -1) {
          state.properties[index].is_approved = updated.is_approved;
        }
      })
      .addCase(updateApprovalStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to update approval status';
      })

      // Delete Property
      .addCase(deleteUserProperty.fulfilled, (state, action) => {
        state.properties = state.properties.filter((prop) => prop.property_id !== action.payload);
        state.pagination.totalItems -= 1;
      })

      // Get Single Property
      .addCase(getUserPropertyById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.selectedProperty = null;
      })
      .addCase(getUserPropertyById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProperty = action.payload.data; // 🔹 set single property
      })
      .addCase(getUserPropertyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Sale Status
      .addCase(updateSaleStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSaleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.data; // { property_id, sale_status }

        // update list
        const index = state.properties.findIndex((p) => p.property_id === updated.property_id);
        if (index !== -1) {
          state.properties[index].sale_status = updated.sale_status;
        }

        // update single property if currently loaded
        if (state.selectedProperty && state.selectedProperty.property_id === updated.property_id) {
          state.selectedProperty.sale_status = updated.sale_status;
        }
      })
      .addCase(updateSaleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to update sale status';
      });
  },
});

export default userPropertySlice.reducer;
