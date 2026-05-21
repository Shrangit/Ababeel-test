import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// -------------------- Thunks --------------------

export const createEngineer = createAsyncThunk(
  'engineers/createEngineer',
  async (data, { rejectWithValue }) => {
    try {
      // Remove engineerId from the data since it's no longer needed for creation
      const { engineerId, ...createData } = data;
      const response = await axiosClient.post('/engineers/add-engineer', createData);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const uploadEngineerAssets = createAsyncThunk(
  'engineers/uploadAssets',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/engineers/upload-assets', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data.data; // returns { imageUrl, videoUrl, pdfUrl }
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const fetchAllEngineers = createAsyncThunk(
  'engineers/fetchAll',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await axiosClient.post(`/engineers/all-engineers?${queryParams}`);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const getSingleEngineer = createAsyncThunk(
  'engineers/getSingle',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get(`/engineers/engineer/${id}`);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const toggleActiveEngineer = createAsyncThunk(
  'engineers/toggleActive',
  async ({ engineer_id, is_active }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/engineers/toggle-active-engineer', {
        engineer_id,
        is_active,
      });
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const deleteEngineer = createAsyncThunk(
  'engineers/delete',
  async (engineerId, { rejectWithValue }) => {
    try {
      const response = await axiosClient.delete(`/engineers/engineer/${engineerId}`);
      return { engineerId };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const updateEngineer = createAsyncThunk(
  'engineers/update',
  async ({ engineerId, updateData }, { rejectWithValue }) => {
    try {
      // Updated endpoint to match backend changes
      const response = await axiosClient.put(
        `/engineers/update-engineer/${engineerId}`,
        updateData
      );
      return { engineerId, ...updateData };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const fetchCivilEngineers = createAsyncThunk(
  'engineers/fetchCivil',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/engineers/civil');
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const fetchArchitectureEngineers = createAsyncThunk(
  'engineers/fetchArchitecture',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/engineers/architecture');
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const fetchInteriorDesigners = createAsyncThunk(
  'engineers/fetchInteriorDesigners',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/engineers/interior-designer');
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// fetch lawyers
export const fetchLawyers = createAsyncThunk(
  'engineers/fetchLawyers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('engineers/lawyer');
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// -------------------- Slice --------------------

const engineerSlice = createSlice({
  name: 'engineers',
  initialState: {
    engineers: [],
    civilEngineers: [],
    architectureEngineers: [],
    interiorDesigners: [],
    lawyers: [],
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    selectedEngineer: null,
    loading: false,
    error: null,
    uploadResult: null,
  },
  reducers: {
    clearUploadResult: (state) => {
      state.uploadResult = null;
    },
    clearEngineerError: (state) => {
      state.error = null;
    },
    clearSelectedEngineer: (state) => {
      state.selectedEngineer = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createEngineer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createEngineer.fulfilled, (state, action) => {
        state.loading = false;
        // Optionally add the new engineer to the list
        if (action.payload.engineerId) {
          // You might want to refetch the list instead
          state.engineers.unshift({
            engineer_id: action.payload.engineerId,
            ...action.meta.arg, // The original data sent
          });
        }
      })
      .addCase(createEngineer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(uploadEngineerAssets.fulfilled, (state, action) => {
        state.uploadResult = action.payload;
      })

      .addCase(fetchAllEngineers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllEngineers.fulfilled, (state, action) => {
        const { engineers, totalItems, totalPages, currentPage } = action.payload;
        state.engineers = engineers;
        state.totalItems = totalItems;
        state.totalPages = totalPages;
        state.currentPage = currentPage;
        state.loading = false;
      })
      .addCase(fetchAllEngineers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getSingleEngineer.pending, (state) => {
        state.loading = true;
      })
      .addCase(getSingleEngineer.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedEngineer = action.payload;
      })
      .addCase(getSingleEngineer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteEngineer.fulfilled, (state, action) => {
        state.engineers = state.engineers.filter(
          (eng) => eng.engineer_id !== action.payload.engineerId
        );
      })

      // Update Engineer.
      .addCase(updateEngineer.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateEngineer.fulfilled, (state, action) => {
        state.loading = false;
        // Update the engineer in the list
        const index = state.engineers.findIndex(
          (eng) => eng.engineer_id === action.payload.engineerId
        );
        if (index !== -1) {
          state.engineers[index] = { ...state.engineers[index], ...action.payload };
        }
        // Also update selected engineer if it's the same one
        if (
          state.selectedEngineer &&
          state.selectedEngineer.engineer_id === action.payload.engineerId
        ) {
          state.selectedEngineer = { ...state.selectedEngineer, ...action.payload };
        }
      })
      .addCase(updateEngineer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(toggleActiveEngineer.fulfilled, (state, action) => {
        const updated = state.engineers.find(
          (eng) => eng.engineer_id === action.payload.engineer_id
        );
        if (updated) {
          updated.is_active = action.payload.is_active;
        }
      })

      // --- Civil Engineers ---
      .addCase(fetchCivilEngineers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCivilEngineers.fulfilled, (state, action) => {
        state.loading = false;
        state.civilEngineers = action.payload;
      })
      .addCase(fetchCivilEngineers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Architecture Engineers ---
      .addCase(fetchArchitectureEngineers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchArchitectureEngineers.fulfilled, (state, action) => {
        state.loading = false;
        state.architectureEngineers = action.payload;
      })
      .addCase(fetchArchitectureEngineers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Interior Designers ---
      .addCase(fetchInteriorDesigners.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInteriorDesigners.fulfilled, (state, action) => {
        state.loading = false;
        state.interiorDesigners = action.payload;
      })
      .addCase(fetchInteriorDesigners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // lawyers
      .addCase(fetchLawyers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLawyers.fulfilled, (state, action) => {
        state.loading = false;
        state.lawyers = action.payload;
      })
      .addCase(fetchLawyers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearUploadResult, clearEngineerError } = engineerSlice.actions;

export default engineerSlice.reducer;
