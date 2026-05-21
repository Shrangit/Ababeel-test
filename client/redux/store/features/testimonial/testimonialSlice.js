import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Create Testimonial
export const createTestimonial = createAsyncThunk(
  'testimonial/create',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/testimonial/add-testimonial', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


// Fetch Testimonials (with filters and pagination)
export const fetchTestimonials = createAsyncThunk(
  'testimonial/fetchAll',
  async (filterPayload = {}, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams();

      // Always include page and limit
      params.append('page', filterPayload.page || 1);
      params.append('limit', filterPayload.limit || 10);

      // ✅ Add searchValue condition here
      if (filterPayload.searchValue) {
        params.append('searchValue', filterPayload.searchValue);
      }

      // Optional filters
      if (filterPayload.is_approved !== undefined) {
        params.append('is_approved', filterPayload.is_approved);
      }
      if (filterPayload.from) {
        params.append('from', filterPayload.from);
      }
      if (filterPayload.to) {
        params.append('to', filterPayload.to);
      }
      if (filterPayload.rating) {
        params.append('rating', filterPayload.rating);
      }

      // Send as POST with query parameters
      const response = await axiosClient.post(
        `/testimonial/list-testimonial?${params.toString()}`,
        {}
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Delete Testimonial
export const deleteTestimonial = createAsyncThunk(
  'testimonial/delete',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.delete(`/testimonial/delete-testimonial/${id}`);
      return { id, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Toggle Approval Status
export const toggleTestimonialStatus = createAsyncThunk(
  'testimonial/toggleStatus',
  async ({ id, is_approved }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/testimonial/update-status', {
        id,
        is_approved,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update Testimonial
export const updateTestimonial = createAsyncThunk(
  'testimonial/update',
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.put(`/testimonial/update-testimonial/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);
export const getSingleTestimonial = createAsyncThunk(
  'testimonial/getSingleTestimonial',
  async ({ id }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post("/testimonial/get-single-testimoianl", { id });
      return response.data?.data[0];
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch testimonial');
    }
  }
);


const testimonialSlice = createSlice({
  name: 'testimonial',
  initialState: {
    testimonials: [],
    singleTestimonial:null,
    pagination: {
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
    },
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearMessages(state) {
      state.error = null;
      state.successMessage = null;
    },

    clearSingleTestimonial : (state) => {
      state.singleTestimonial = null
    }
  },
  extraReducers: (builder) => {
    builder
      // Create
      .addCase(createTestimonial.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
      })
      .addCase(createTestimonial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch
      .addCase(fetchTestimonials.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTestimonials.fulfilled, (state, action) => {
        state.loading = false;
        state.testimonials = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchTestimonials.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete
      .addCase(deleteTestimonial.fulfilled, (state, action) => {
        state.testimonials = state.testimonials.filter((item) => item.id !== action.payload.id);
        state.successMessage = action.payload.message;
      })
      .addCase(deleteTestimonial.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Toggle
      .addCase(toggleTestimonialStatus.fulfilled, (state, action) => {
        const index = state.testimonials.findIndex((item) => item.id === action.payload.data.id);
        if (index !== -1) {
          state.testimonials[index].is_approved = action.payload.data.is_approved;
        }
        state.successMessage = action.payload.message;
      })
      .addCase(toggleTestimonialStatus.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Update
      .addCase(updateTestimonial.fulfilled, (state, action) => {
        state.successMessage = action.payload.message;
      })
      .addCase(updateTestimonial.rejected, (state, action) => {
        state.error = action.payload;
      })
     .addCase(getSingleTestimonial.fulfilled, (state, action) => {
  state.singleTestimonial = action.payload;
  state.error = null;
})
.addCase(getSingleTestimonial.rejected, (state, action) => {
  state.error = action.payload;
})

  },
});

export const { clearMessages, clearSingleTestimonial } = testimonialSlice.actions;

export default testimonialSlice.reducer;
