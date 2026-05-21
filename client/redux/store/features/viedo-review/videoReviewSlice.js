import axiosClient from "@/lib/utils/axiosClient";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// -----------------------------
// Thunks (Async API Calls)
// -----------------------------

// 1️Add new video review
export const addVideoReview = createAsyncThunk(
  "videoReviews/addVideoReview",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post("/viedoReview/add-viedo-review", formData);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 2️ Get all video reviews (with pagination + filters)
export const getAllVideoReviews = createAsyncThunk(
  "videoReviews/getAllVideoReviews",
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get("/viedoReview/list-viedo-reviews", { params });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 3 Get reviews by property ID
export const getReviewsByPropertyId = createAsyncThunk(
  "videoReviews/getReviewsByPropertyId",
  async (property_id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get(`/viedoReview/get-reviews/${property_id}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 4️ Delete review by ID
export const deleteReviewById = createAsyncThunk(
  "videoReviews/deleteReviewById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.delete(`/viedoReview/delete-review/${id}`);
      return { id, ...res.data };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// 5️ Toggle approval (0 ↔ 1)
export const toggleReviewApproval = createAsyncThunk(
  "videoReviews/toggleReviewApproval",
  async ({ viedoReview_id, is_approved }, { rejectWithValue }) => {
    try {
      const res = await axiosClient.patch("/viedoReview/toggle-approval", {
        viedoReview_id,
        is_approved,
      });
      console.log('res -> ', res)
      return res.data.data; // returns new status + id
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// ----------------------------------------------------
//  Slice Definition
// ----------------------------------------------------

const videoReviewSlice = createSlice({
  name: "videoReviews",
  initialState: {
    reviews: [],
    pagination: { totalItems: 0, totalPages: 0, currentPage: 1 },
    propertyReviews: [],
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      //  Add Review
      .addCase(addVideoReview.pending, (state) => {
        state.loading = true;
      })
      .addCase(addVideoReview.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = "Video review added successfully!";
      })
      .addCase(addVideoReview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to add review";
      })

      //  Get All Reviews
      .addCase(getAllVideoReviews.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllVideoReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload.data || [];
        state.pagination = action.payload.pagination || {};
      })
      .addCase(getAllVideoReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch reviews";
      })

      //  Get Reviews by Property ID
      .addCase(getReviewsByPropertyId.pending, (state) => {
        state.loading = true;
      })
      .addCase(getReviewsByPropertyId.fulfilled, (state, action) => {
        state.loading = false;
        state.propertyReviews = action.payload.data || [];
      })
      .addCase(getReviewsByPropertyId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch property reviews";
      })

      //  Delete Review
      .addCase(deleteReviewById.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteReviewById.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = state.reviews.filter(
          (r) => r.videoReview_id !== action.payload.id
        );
        state.successMessage = "Review deleted successfully!";
      })
      .addCase(deleteReviewById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to delete review";
      })

      //  Toggle Approval
      .addCase(toggleReviewApproval.pending, (state) => {
        state.loading = true;
      })
      .addCase(toggleReviewApproval.fulfilled, (state, action) => {
        state.loading = false;
        const { viedoReview_id, new_is_approved } = action.payload;
        state.reviews = state.reviews.map((review) =>
          review.videoReview_id === viedoReview_id
            ? { ...review, is_approved: new_is_approved }
            : review
        );
        state.successMessage = "Approval status updated!";
      })
      .addCase(toggleReviewApproval.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to toggle approval";
      });
  },
});

export const { clearMessages } = videoReviewSlice.actions;
export default videoReviewSlice.reducer;
