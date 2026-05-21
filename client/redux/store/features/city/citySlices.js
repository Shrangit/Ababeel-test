// redux/store/features/city/citySlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosClient from '@/lib/utils/axiosClient';
import { toast } from 'sonner';

// ──────────────── Async Thunks ────────────────

// Add City
export const addCity = createAsyncThunk('city/addCity', async (formData, { rejectWithValue }) => {
  try {
    const response = await axiosClient.post('/cities/add-city', formData);
    toast.success('City added successfully');
    return response.data;
  } catch (err) {
    toast.error('Failed to add city');
    return rejectWithValue(err.response?.data || 'City creation failed');
  }
});

// Upload Assets
export const uploadAssets = createAsyncThunk(
  'city/uploadAssets',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/cities/upload-assets', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data.data;
    } catch (err) {
      toast.error('Asset upload failed');
      return rejectWithValue(err.response?.data || 'Asset upload failed');
    }
  }
);

// Get All Cities with Pagination and Filters
// export const getAllCities = createAsyncThunk(
//   'city/getAllCities',
//   async (params, { rejectWithValue }) => {
//     try {
//       const {
//         isActive,
//         dateFrom,
//         dateTo,
//         orderBy = 'created_at',
//         propertyTypes,
//         searchValue,
//         page = 1,
//         limit = 10,
//       } = params || {};

//       const response = await axiosClient.get('/cities/all-cities', {
//         params: {
//           isActive,
//           dateFrom,
//           dateTo,
//           orderBy,
//           propertyTypes: propertyTypes ? JSON.stringify(propertyTypes) : undefined,
//           searchValue,
//           page,
//           limit,
//         },
//       });

//       console.log('response', response.data);
//       return response?.data;
//     } catch (err) {
//       toast.error('Failed to fetch cities');
//       return rejectWithValue(err.response?.data || 'Fetching cities failed');
//     }
//   }
// );

// Get All Cities with Pagination and Filters (includes login_user_id in body)
export const getAllCities = createAsyncThunk(
  'city/getAllCities',
  async (params, { rejectWithValue }) => {
    try {
      const {
        isActive,
        dateFrom,
        dateTo,
        orderBy = 'created_at',
        propertyTypes,
        searchValue,
        page = 1,
        limit = 10,
        login_user_id, // 👈 added
      } = params || {};

      const payload = {
        dateFrom,
        dateTo,
        orderBy,
        propertyTypes: propertyTypes ? JSON.stringify(propertyTypes) : undefined,
        searchValue,
        page,
        limit,
        login_user_id, //  passed in body
      };

      if (isActive || isActive == 0) {
        payload.isActive = isActive;
      }

      const response = await axiosClient.post('/cities/all-cities', payload);

      return response?.data;
    } catch (err) {
      toast.error('Failed to fetch cities');
      return rejectWithValue(err.response?.data || 'Fetching cities failed');
    }
  }
);

// Get Single City Detail
export const getCityDetail = createAsyncThunk(
  'city/getCityDetail',
  async (city_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/cities/single-city-detail', { city_id });
      return response.data.data;
    } catch (err) {
      // toast.error('Failed to fetch city details');
      return rejectWithValue(err.response?.data || 'Fetching city detail failed');
    }
  }
);

// Toggle Switch City
export const toggleSwitchCity = createAsyncThunk(
  'city/toggleSwitchCity',
  async ({ city_id, is_active }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/cities/active-city', { city_id, is_active });
      return response?.data?.data;
    } catch (err) {
      toast.error('Failed to update status');
      return rejectWithValue(err.response?.data || 'Failed to toggle city status');
    }
  }
);

// Filter Cities
export const filterCities = createAsyncThunk(
  'city/filterCities',
  async (filters, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/cities/filter', filters);
      return response.data.data;
    } catch (err) {
      toast.error('Failed to filter cities');
      return rejectWithValue(err.response?.data || 'Filtering cities failed');
    }
  }
);

// Get list of city_id and name
export const fetchCityIdNameList = createAsyncThunk(
  'city/fetchCityIdNameList',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/cities/list-citieswithid');
      return response.data.data; // assuming { success, message, data }
    } catch (err) {
      toast.error('Failed to fetch city list');
      return rejectWithValue(err.response?.data || 'Failed to fetch city id-name list');
    }
  }
);

// Delete City
export const deleteCity = createAsyncThunk(
  'city/deleteCity',
  async (city_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/cities/delete-city', { city_id });
      toast.success('City deleted successfully');
      return { city_id };
    } catch (err) {
      toast.error('Failed to delete city');
      return rejectWithValue(err.response?.data || 'Failed to delete city');
    }
  }
);

// Update City
// Update City
export const updateCity = createAsyncThunk(
  'city/updateCity',
  async (updateData, { rejectWithValue }) => {
    try {
      // Changed from POST to PUT and updated endpoint
      const response = await axiosClient.put(
        `/cities/update-city/${updateData.city_id}`,
        updateData
      );
      toast.success('City updated successfully');
      return response.data.data;
    } catch (err) {
      toast.error('Failed to update city');
      return rejectWithValue(err.response?.data || 'City update failed');
    }
  }
);

// Slice

const initialState = {
  cities: [],
  singleCity: null,
  loading: false,
  error: null,
  success: null,
  uploadedAssets: null,
  filteredCities: [],
  totalPages: 0,
  totalItems: 0,
  currentPage: 1,
  cityIdNameList: [],
};

const citySlice = createSlice({
  name: 'city',
  initialState,
  reducers: {
    clearCityState: (state) => {
      state.error = null;
      state.success = null;
      state.uploadedAssets = null;
      state.filteredCities = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Add City
      .addCase(addCity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addCity.fulfilled, (state) => {
        state.loading = false;
        state.success = 'City added successfully';
      })
      .addCase(addCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Upload Assets
      .addCase(uploadAssets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadAssets.fulfilled, (state, action) => {
        state.loading = false;
        state.uploadedAssets = action.payload;
      })
      .addCase(uploadAssets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get All Cities
      .addCase(getAllCities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllCities.fulfilled, (state, action) => {
        state.loading = false;
        state.cities = action.payload;
      })
      .addCase(getAllCities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get Single City Detail
      .addCase(getCityDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCityDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.singleCity = action.payload;
      })
      .addCase(getCityDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Toggle City Active Status
      .addCase(toggleSwitchCity.fulfilled, (state, action) => {
        state.loading = false;
        const { city_id, is_active } = action.payload;

        const updateCityStatus = (arr) => {
          const index = arr.findIndex((city) => city.city_id === city_id);
          if (index !== -1) arr[index].is_active = is_active;
        };

        updateCityStatus(state.cities.data);
        updateCityStatus(state.filteredCities);
      })

      // Filter Cities
      .addCase(filterCities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(filterCities.fulfilled, (state, action) => {
        state.loading = false;
        state.filteredCities = action.payload.cities;
        state.totalPages = action.payload.totalPages;
        state.totalItems = action.payload.totalItems;
        state.currentPage = action.payload.currentPage;
      })
      .addCase(filterCities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch City ID + Name List
      .addCase(fetchCityIdNameList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCityIdNameList.fulfilled, (state, action) => {
        state.loading = false;
        state.cityIdNameList = action.payload;
      })
      .addCase(fetchCityIdNameList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete City
      .addCase(deleteCity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCity.fulfilled, (state, action) => {
        state.loading = false;
        state.success = 'City deleted successfully';
        const deletedId = action.payload.city_id;

        // Remove city from state lists (if present)
        const removeFromList = (list) => {
          const index = list.findIndex((city) => city.city_id === deletedId);
          if (index !== -1) list.splice(index, 1);
        };

        if (state.cities?.data) removeFromList(state.cities.data);
        removeFromList(state.filteredCities);
        removeFromList(state.cityIdNameList);
      })
      .addCase(deleteCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update City
      .addCase(updateCity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCity.fulfilled, (state, action) => {
        state.loading = false;
        state.success = 'City updated successfully';

        const updatedCity = action.payload;
        const cityId = updatedCity.city_id;

        // Update city in cities list if present
        const updateCityInList = (list) => {
          if (list && list.data) {
            const index = list.data.findIndex((city) => city.city_id === cityId);
            if (index !== -1) {
              list.data[index] = { ...list.data[index], ...updatedCity };
            }
          }
        };

        // Update city in filteredCities list if present
        const updateCityInFilteredList = (list) => {
          const index = list.findIndex((city) => city.city_id === cityId);
          if (index !== -1) {
            list[index] = { ...list[index], ...updatedCity };
          }
        };

        // Update singleCity if it's the one being updated
        if (state.singleCity && state.singleCity.city_id === cityId) {
          state.singleCity = { ...state.singleCity, ...updatedCity };
        }

        updateCityInList(state.cities);
        updateCityInFilteredList(state.filteredCities);
      })
      .addCase(updateCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCityState } = citySlice.actions;
export default citySlice.reducer;
