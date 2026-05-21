import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosClient from '@/lib/utils/axiosClient';

// ========================
// Async Thunks
// ========================

// 1️⃣ Add new review
export const addTextReview = createAsyncThunk(
  'textReview/addTextReview',
  async ({ title, description, customer_id }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/textReview/add-text-review', {
        title,
        description,
        customer_id,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to add review');
    }
  }
);

// 2️⃣ Get all reviews (with pagination & filter)
export const getAllTextReviews = createAsyncThunk(
  'textReview/getAllTextReviews',
  async ({ page = 1, limit = 10, is_approved = null, searchValue = '' }, { rejectWithValue }) => {
    try {
      const params = { page, limit };

      if (is_approved !== null) params.is_approved = is_approved;
      if (searchValue) params.searchValue = searchValue; // ✅ add searchValue

      const response = await axiosClient.get('/textReview/list-all-text-reviews', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch reviews');
    }
  }
);

// 3️⃣ Toggle is_approved
// export const toggleIsApproved = createAsyncThunk(
//   'textReview/toggleIsApproved',
//   async (textReview_id, { rejectWithValue }) => {
//     try {
//       const response = await axiosClient.patch(`/textReview/toggle-approved/${textReview_id}`);
//       return { ...response.data, textReview_id };
//     } catch (error) {
//       return rejectWithValue(error.response?.data || 'Failed to toggle approval');
//     }
//   }
// );

export const toggleIsApproved = createAsyncThunk(
  'textReview/toggleIsApproved',
  async ({ textReview_id, is_approved }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.patch(`/textReview/toggle-approved`, {
        textReview_id,
        is_approved,
      });
      return { ...response.data, textReview_id, is_approved };
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to toggle approval');
    }
  }
);

// 4️⃣ Delete review
export const deleteTextReview = createAsyncThunk(
  'textReview/deleteTextReview',
  async (textReview_id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.delete(`/textReview/delete-text-review/${textReview_id}`);
      return { ...response.data, textReview_id };
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to delete review');
    }
  }
);

// ========================
// Slice
// ========================
const initialState = {
  reviews: [],
  pagination: { totalItems: 0, totalPages: 1, currentPage: 1 },
  loading: false,
  error: null,
  success: false,
};

const textReviewSlice = createSlice({
  name: 'textReview',
  initialState,
  reducers: {
    resetState: (state) => {
      state.reviews = [];
      state.pagination = { totalItems: 0, totalPages: 1, currentPage: 1 };
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add Review
      .addCase(addTextReview.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addTextReview.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(addTextReview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // Get Reviews
      .addCase(getAllTextReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllTextReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAllTextReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Toggle Approval

      .addCase(toggleIsApproved.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.reviews.findIndex(
          (r) => r.textReview_id === action.payload.textReview_id
        );
        if (index !== -1) {
          // directly set the approval status from payload
          state.reviews[index].is_approved = action.payload.is_approved;
        }
      })

      // Delete Review
      .addCase(deleteTextReview.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTextReview.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = state.reviews.filter(
          (r) => r.textReview_id !== action.payload.textReview_id
        );
      })
      .addCase(deleteTextReview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetState } = textReviewSlice.actions;
export default textReviewSlice.reducer;
