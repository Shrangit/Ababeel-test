import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Upload site image and video
export const uploadSiteAssets = createAsyncThunk(
  'site/uploadAssets',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/sites/upload-assets', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Upload failed');
    }
  }
);

// Create site
export const createSite = createAsyncThunk(
  'site/createSite',
  async (siteData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/sites/add-site', siteData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Creation failed');
    }
  }
);

// Fetch all sites with filters & pagination
// export const getAllSites = createAsyncThunk(
//   'site/getAllSites',
//   async (queryParams = {}, { rejectWithValue }) => {
//     try {
//       const response = await axiosClient.get('/sites/all-sites', {
//         params: queryParams,
//       });

//       return {
//         sites: response.data.data,
//         pagination: response.data.pagination,
//       };
//     } catch (err) {
//       return rejectWithValue(err.response?.data?.message || 'Failed to fetch sites');
//     }
//   }
// );

// Fetch all sites with filters & pagination (updated to send login_user_id)
export const getAllSites = createAsyncThunk(
  'site/getAllSites',
  // Accepts either:
  //  - an object: { queryParams: { page:1, limit:10, ... }, login_user_id: 5 }
  //  - or the previous usage where a plain queryParams object was passed
  async (arg = {}, { rejectWithValue }) => {
    try {
      // support both call styles
      let queryParams = {};
      let login_user_id = null;

      if (
        arg &&
        typeof arg === 'object' &&
        !Array.isArray(arg) &&
        ('queryParams' in arg || 'login_user_id' in arg)
      ) {
        queryParams = arg.queryParams || {};
        login_user_id = arg.login_user_id ?? null;
      } else if (arg && typeof arg === 'object') {
        // old style: entire object passed as queryParams
        queryParams = arg;
      }

      // if login_user_id provided explicitly, attach it to query params
      if (login_user_id !== null && login_user_id !== undefined) {
        queryParams = { ...queryParams, login_user_id };
      }

      const response = await axiosClient.get('/sites/all-sites', {
        params: queryParams,
      });

      return {
        sites: response.data.data,
        pagination: response.data.pagination,
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch sites');
    }
  }
);

// Fetch single site
export const getSingleSiteDetail = createAsyncThunk(
  'site/getSingleSiteDetail',
  async (site_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/sites/single-site-detail', {
        site_id,
      });
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch site');
    }
  }
);

// toggle switch
export const toggleSiteSwitch = createAsyncThunk(
  'site/toggleSiteSwitch',
  async ({ site_id, is_active }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/sites/toggle-site-switch', {
        site_id,
        is_active,
      });
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to toggle site status');
    }
  }
);

// Delete a site
export const deleteSite = createAsyncThunk(
  'site/deleteSite',
  async (site_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/sites/delete-site', { site_id });
      return { site_id, message: response.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete site');
    }
  }
);

// Fetch all site names (only site_id and name)
export const getAllSiteNames = createAsyncThunk(
  'site/getAllSiteNames',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/sites/list-site-name');
      return response.data.data; // Array of { site_id, name }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch site names');
    }
  }
);

// Edit site
export const editSite = createAsyncThunk('site/editSite', async (siteData, { rejectWithValue }) => {
  try {
    const response = await axiosClient.post('/sites/edit-site', siteData);
    return response.data; // { success, message, data: { site_id } }
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to update site');
  }
});

// Fetch sites by locality_id
export const getSitesByLocalityId = createAsyncThunk(
  'site/getSitesByLocalityId',
  async (locality_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/sites/get-sites-by-locality-id', { locality_id });
      return response.data.data; // array of { site_id, name }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch sites by locality');
    }
  }
);

const siteSlice = createSlice({
  name: 'site',
  initialState: {
    loading: false,
    error: null,
    success: false,
    uploadedAssets: {
      imageUrl: null,
      videoUrl: null,
    },
    allSites: [],
    siteNames: [],
    localitySites: [],
    singleSite: null,
    pagination: {
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
    },
  },

  reducers: {
    resetSiteState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.uploadedAssets = { imageUrl: null, videoUrl: null };
      state.singleSite = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Upload
      .addCase(uploadSiteAssets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadSiteAssets.fulfilled, (state, action) => {
        state.loading = false;
        state.uploadedAssets = action.payload;
        state.success = true;
      })
      .addCase(uploadSiteAssets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createSite.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createSite.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createSite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get All
      .addCase(getAllSites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllSites.fulfilled, (state, action) => {
        state.loading = false;
        state.allSites = action.payload.sites;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAllSites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get Single
      .addCase(getSingleSiteDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSingleSiteDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.singleSite = action.payload;
      })
      .addCase(getSingleSiteDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Toggle Site Switch
      .addCase(toggleSiteSwitch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleSiteSwitch.fulfilled, (state, action) => {
        state.loading = false;

        const { site_id, is_active } = action.payload;

        // Update the specific site in the allSites array
        const index = state.allSites.findIndex((site) => site.site_id === site_id);
        if (index !== -1) {
          state.allSites[index].is_active = is_active;
        }

        state.success = true;
      })
      .addCase(toggleSiteSwitch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Site
      .addCase(deleteSite.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSite.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        // Remove the deleted site from allSites
        state.allSites = state.allSites.filter((site) => site.site_id !== action.payload.site_id);
      })
      .addCase(deleteSite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get All Site Names
      .addCase(getAllSiteNames.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllSiteNames.fulfilled, (state, action) => {
        state.loading = false;
        state.siteNames = action.payload;
      })
      .addCase(getAllSiteNames.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Edit Site
      .addCase(editSite.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(editSite.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const updatedSiteId = action.payload.data?.site_id;

        // If the updated site is in allSites, update it locally (optional)
        const index = state.allSites.findIndex((site) => site.site_id === updatedSiteId);
        if (index !== -1 && state.singleSite) {
          state.allSites[index] = {
            ...state.allSites[index],
            ...state.singleSite,
          };
        }
      })
      .addCase(editSite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getSitesByLocalityId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSitesByLocalityId.fulfilled, (state, action) => {
        state.loading = false;
        state.localitySites = action.payload || [];
      })
      .addCase(getSitesByLocalityId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetSiteState } = siteSlice.actions;
export default siteSlice.reducer;
