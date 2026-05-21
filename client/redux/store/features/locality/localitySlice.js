import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosClient from '@/lib/utils/axiosClient';
import { toast } from 'sonner';
// import { c } from 'framer-motion/dist/types.d-Cjd591yU';

// Thunk: Create a new locality
export const createLocality = createAsyncThunk(
  'locality/createLocality',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/localities/add-locality', formData);
      toast.success('Locality created successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create locality');
      return rejectWithValue(error.response?.data);
    }
  }
);

// Thunk: Upload assets (image and/or video)
export const uploadLocalityAssets = createAsyncThunk(
  'locality/uploadAssets',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/localities/upload-assets', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response?.data?.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Asset upload failed');
      return rejectWithValue(error.response?.data);
    }
  }
);

// Thunk: Get all localities with pagination & filters
export const getAllLocalities = createAsyncThunk(
  'locality/getAllLocalities',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const {
        page = 1,
        limit = 10,
        isActive,
        dateFrom,
        dateTo,
        orderBy,
        propertyTypes,
        searchValue,
      } = filters;

      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', limit);
      if (isActive !== undefined) params.append('isActive', isActive);
      if (dateFrom) params.append('dateFrom', dateFrom);
      if (dateTo) params.append('dateTo', dateTo);
      if (orderBy) params.append('orderBy', orderBy);
      if (propertyTypes?.length) {
        params.append('propertyTypes', propertyTypes.join(','));
      }
      if (searchValue?.trim()) {
        params.append('searchValue', searchValue.trim()); // 👈 APPEND SEARCH
      }

      const response = await axiosClient.get(`/localities/all-localities?${params.toString()}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to fetch localities');
      return rejectWithValue(error.response?.data);
    }
  }
);

// Thunk: Get a single locality detail
export const getSingleLocalityDetail = createAsyncThunk(
  'localities/getSingleLocalityDetail',
  async (locality_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/localities/sinlge-locality-detail', {
        locality_id,
      });
      return response?.data;
    } catch (error) {
      toast.error('Failed to fetch locality details');
      return rejectWithValue(error.response?.data);
    }
  }
);

export const toggleLocalitySwitch = createAsyncThunk(
  'locality/toggleLocalitySwitch',
  async ({ locality_id, is_active }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/localities/toggle-locality-switch', {
        locality_id,
        is_active,
      });
      return response.data.data;
    } catch (error) {
      toast.error('Failed to update locality status');
      return rejectWithValue(error.response?.data || 'Toggle failed');
    }
  }
);

// Thunk: Delete locality by ID
export const deleteLocality = createAsyncThunk(
  'locality/deleteLocality',
  async (locality_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/localities/delete-locality', {
        locality_id,
      });

      toast.success('Locality deleted successfully');
      return { locality_id };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete locality');
      return rejectWithValue(error.response?.data);
    }
  }
);

// Thunk: Update a locality
export const updateLocality = createAsyncThunk(
  'locality/updateLocality',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/localities/update-locality', formData);
      toast.success('Locality updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update locality');
      return rejectWithValue(error.response?.data);
    }
  }
);

// Thunk: Get all localities (only id + name)
export const getLocalityIdNameList = createAsyncThunk(
  'locality/getLocalityIdNameList',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/localities/locality-id-name-list');
      return response?.data?.data; // array of { locality_id, name }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch locality id-name list');
      return rejectWithValue(error.response?.data);
    }
  }
);

// getlocality by city id
// Thunk: Get localities by city_id
export const getLocalitiesByCityId = createAsyncThunk(
  'locality/getLocalitiesByCityId',
  async (city_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/localities/get-localities-by-city-id', { city_id });
      return response?.data?.data; // should be [{ locality_id, name }, ...]
    } catch (error) {
      // toast.error(error.response?.data?.message || 'Failed to fetch localities');
      return rejectWithValue(error.response?.data);
    }
  }
);

// Slice
const localitySlice = createSlice({
  name: 'locality',
  initialState: {
    localities: [],
    localityIdNameList: [],
    cityLocalities: [],
    pagination: {
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
    },
    singleLocality: null,
    uploadedAssets: {
      imageUrl: null,
      videoUrl: null,
    },
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    resetUploadedAssets: (state) => {
      state.uploadedAssets = { imageUrl: null, videoUrl: null };
    },
    clearLocalityState: (state) => {
      state.error = null;
      state.successMessage = null;
      state.uploadedAssets = { imageUrl: null, videoUrl: null };
    },
    clearMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createLocality.pending, (state) => {
        state.loading = true;
      })
      .addCase(createLocality.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = 'Locality created successfully';
      })
      .addCase(createLocality.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(uploadLocalityAssets.fulfilled, (state, action) => {
        state.uploadedAssets = action.payload;
      })

      .addCase(getAllLocalities.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllLocalities.fulfilled, (state, action) => {
        state.loading = false;
        state.localities = action.payload.data;
        state.pagination = action.payload.pagination || {
          totalItems: 0,
          totalPages: 0,
          currentPage: 1,
        };
      })
      .addCase(getAllLocalities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getSingleLocalityDetail.pending, (state) => {
        state.loading = true;
      })
      .addCase(getSingleLocalityDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.singleLocality = action.payload;
      })
      .addCase(getSingleLocalityDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(toggleLocalitySwitch.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleLocalitySwitch.fulfilled, (state, action) => {
        state.loading = false;

        const { locality_id, is_active } = action.payload;

        const index = state.localities.findIndex((l) => l.locality_id === locality_id);
        if (index !== -1) {
          state.localities[index].is_active = is_active;
        }

        if (state.singleLocality?.locality_id === locality_id) {
          state.singleLocality.is_active = is_active;
        }
      })
      .addCase(toggleLocalitySwitch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteLocality.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteLocality.fulfilled, (state, action) => {
        state.loading = false;
        const idToDelete = action.payload.locality_id;

        // Remove from localities list
        state.localities = state.localities.filter(
          (locality) => locality.locality_id !== idToDelete
        );

        state.successMessage = 'Locality deleted successfully';
      })
      .addCase(deleteLocality.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Locality
      .addCase(updateLocality.pending, (state) => {
        state.updateLoading = true;
      })
      .addCase(updateLocality.fulfilled, (state, action) => {
        state.updateLoading = false;
        state.successMessage = 'Locality updated successfully';

        // Update the locality in the list if it exists
        const updatedLocality = action.payload.data;
        const index = state.localities.findIndex(
          (loc) => loc.locality_id === updatedLocality.locality_id
        );

        if (index !== -1) {
          state.localities[index] = updatedLocality;
        }

        // Update singleLocality if it's the one being edited
        if (state.singleLocality?.locality_id === updatedLocality.locality_id) {
          state.singleLocality = updatedLocality;
        }
      })
      .addCase(updateLocality.rejected, (state, action) => {
        state.updateLoading = false;
        state.error = action.payload;
      })

      // Get Locality ID-Name List
      .addCase(getLocalityIdNameList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getLocalityIdNameList.fulfilled, (state, action) => {
        state.loading = false;
        state.localityIdNameList = action.payload || [];
      })
      .addCase(getLocalityIdNameList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // locality based on city_id.
      .addCase(getLocalitiesByCityId.pending, (state) => {
        state.loading = true;
      })
      .addCase(getLocalitiesByCityId.fulfilled, (state, action) => {
        state.loading = false;
        state.cityLocalities = action.payload || [];
      })
      .addCase(getLocalitiesByCityId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetUploadedAssets, clearMessages, clearLocalityState } = localitySlice.actions;

export default localitySlice.reducer;
