// import axiosClient from '@/lib/utils/axiosClient';
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// // Fetch all properties with pagination
// export const fetchAdminProperties = createAsyncThunk(
//   'properties/fetchAdminProperties',
//   async ({ page = 1, limit = 10 }, thunkAPI) => {
//     try {
//       const response = await axiosClient.get('/properties/get-admin-properties', {
//         params: { page, limit },
//       });
//       return response.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// // Create new property
// export const createProperty = createAsyncThunk(
//   'properties/createProperty',
//   async (formData, thunkAPI) => {
//     try {
//       const response = await axiosClient.post('/properties/add-property', formData);
//       return response.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// // Upload image/video to Cloudinary
// export const uploadPropertyAssets = createAsyncThunk(
//   'properties/uploadPropertyAssets',
//   async (formData, thunkAPI) => {
//     try {
//       const response = await axiosClient.post('/properties/upload-assets', formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });
//       return response.data.data; // { imageUrl, videoUrl }
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// const propertySlice = createSlice({
//   name: 'properties',
//   initialState: {
//     properties: [],
//     pagination: {
//       totalItems: 0,
//       totalPages: 0,
//       currentPage: 1,
//     },
//     loading: false,
//     error: null,
//     uploadResult: null,
//   },
//   reducers: {
//     clearUploadResult: (state) => {
//       state.uploadResult = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchAdminProperties.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchAdminProperties.fulfilled, (state, action) => {
//         state.loading = false;
//         state.properties = action.payload.data;
//         state.pagination = action.payload.pagination;
//       })
//       .addCase(fetchAdminProperties.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || 'Failed to fetch properties';
//       })

//       .addCase(createProperty.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(createProperty.fulfilled, (state) => {
//         state.loading = false;
//       })
//       .addCase(createProperty.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || 'Failed to create property';
//       })

//       .addCase(uploadPropertyAssets.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(uploadPropertyAssets.fulfilled, (state, action) => {
//         state.loading = false;
//         state.uploadResult = action.payload;
//       })
//       .addCase(uploadPropertyAssets.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message || 'Failed to upload assets';
//       });
//   },
// });

// export const { clearUploadResult } = propertySlice.actions;

// export default propertySlice.reducer;

import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fetch all properties with pagination
// export const fetchAdminProperties = createAsyncThunk(
//   'properties/fetchAdminProperties',
//   async ({ page = 1, limit = 10 }, thunkAPI) => {
//     try {
//       const response = await axiosClient.get('/properties/get-admin-properties', {
//         params: { page, limit },
//       });
//       return response.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

export const fetchAdminProperties = createAsyncThunk(
  'properties/fetchAdminProperties',
  async (
    {
      page = 1,
      limit = 10,
      searchValue = null,
      sortBy = null,
      propertyTypes = [],
      dateFrom = null,
      dateTo = null,
    },
    thunkAPI
  ) => {
    try {
      const response = await axiosClient.get('/properties/get-admin-properties', {
        params: {
          page,
          limit,
          searchValue,
          sortBy,
          propertyTypes: propertyTypes.length > 0 ? propertyTypes.join(',') : null,
          dateFrom,
          dateTo,
        },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Create new property
export const createProperty = createAsyncThunk(
  'properties/createProperty',
  async (formData, thunkAPI) => {
    try {
      const response = await axiosClient.post('/properties/add-property', formData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Upload image/video to Cloudinary
export const uploadPropertyAssets = createAsyncThunk(
  'properties/uploadPropertyAssets',
  async (formData, thunkAPI) => {
    try {
      const response = await axiosClient.post('/properties/upload-assets', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data.data; // { imageUrl, videoUrl }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Delete property
export const deleteProperty = createAsyncThunk(
  'properties/deleteProperty',
  async (propertyId, thunkAPI) => {
    try {
      const response = await axiosClient.delete(`/properties/delete-property/${propertyId}`);
      return { propertyId, ...response.data };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get single property details
export const getPropertyById = createAsyncThunk(
  'properties/getPropertyById',
  async (propertyId, thunkAPI) => {
    try {
      const response = await axiosClient.get(`/properties/get-single-details/${propertyId}`);
      return response?.data?.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update approval status
export const updateApprovalStatus = createAsyncThunk(
  'properties/updateApprovalStatus',
  async ({ property_id, is_approved }, thunkAPI) => {
    try {
      const response = await axiosClient.post('/properties/update-approval', {
        property_id,
        is_approved,
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update sale status
export const updateSaleStatus = createAsyncThunk(
  'properties/updateSaleStatus',
  async ({ property_id, sale_status }, thunkAPI) => {
    try {
      const response = await axiosClient.post('/properties/update-sale-status', {
        property_id,
        sale_status,
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const propertySlice = createSlice({
  name: 'properties',
  initialState: {
    properties: [],
    singleProperty: null,
    pagination: {
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
    },
    loading: false,
    error: null,
    uploadResult: null,
  },
  reducers: {
    clearUploadResult: (state) => {
      state.uploadResult = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ Fetch properties
      .addCase(fetchAdminProperties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.properties = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchAdminProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch properties';
      })

      // Create property
      .addCase(createProperty.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProperty.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createProperty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to create property';
      })

      // Upload assets
      .addCase(uploadPropertyAssets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadPropertyAssets.fulfilled, (state, action) => {
        state.loading = false;
        state.uploadResult = action.payload;
      })
      .addCase(uploadPropertyAssets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to upload assets';
      })

      // Delete property
      .addCase(deleteProperty.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProperty.fulfilled, (state, action) => {
        state.loading = false;
        state.properties = state.properties.filter(
          (p) => p.property_id !== action.payload.propertyId
        );
      })
      .addCase(deleteProperty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to delete property';
      })

      // Get single property
      .addCase(getPropertyById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPropertyById.fulfilled, (state, action) => {
        state.loading = false;
        state.singleProperty = action.payload;
      })
      .addCase(getPropertyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch property details';
      })

      // Update approval status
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

      // Update sale status
      .addCase(updateSaleStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSaleStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.data;
        const index = state.properties.findIndex((p) => p.property_id === updated.property_id);
        if (index !== -1) {
          state.properties[index].sale_status = updated.sale_status;
        }

        // If single property is currently loaded, update that too
        if (state.singleProperty && state.singleProperty.property_id === updated.property_id) {
          state.singleProperty.sale_status = updated.sale_status;
        }
      })
      .addCase(updateSaleStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to update sale status';
      });
  },
});

export const { clearUploadResult } = propertySlice.actions;
export default propertySlice.reducer;
