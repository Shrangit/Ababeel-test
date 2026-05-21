// redux/features/services/serviceSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "@/lib/utils/axiosClient";

// Create service
export const createService = createAsyncThunk(
  "services/createService",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post("/services/add-service", payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Get all services with filters/pagination
export const fetchServices = createAsyncThunk(
  "services/fetchServices",
  async (params, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get("/services/list-all-service", { params });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Delete service
export const deleteService = createAsyncThunk(
  "services/deleteService",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.delete(`/services/delete-service/${id}`);
      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Update service
export const updateService = createAsyncThunk(
  "services/updateService",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await axiosClient.put(`/services/update-services/${id}`, data);
      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Get single service
export const getSingleService = createAsyncThunk(
  "services/getSingleService",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get(`/services/get-single-service/${id}`);
      return res.data.service;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const serviceSlice = createSlice({
  name: "services",
  initialState: {
    services: [],
    pagination: {},
    singleService: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSingleService: (state) => {
      state.singleService = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload.services;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createService.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createService.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteService.fulfilled, (state, action) => {
        state.services = state.services.filter((s) => s.service_id !== action.payload.id);
      })

      // Update
      .addCase(updateService.fulfilled, (state, action) => {
        // Optional: you could refetch list or optimistically update
      })

      // Single service
      .addCase(getSingleService.fulfilled, (state, action) => {
        state.singleService = action.payload;
      });
  },
});

export const { clearSingleService } = serviceSlice.actions;
export default serviceSlice.reducer;
