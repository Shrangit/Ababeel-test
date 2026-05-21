import axiosClient from "@/lib/utils/axiosClient";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// ------------------- Thunks -------------------

// Add Brand
export const addBrand = createAsyncThunk(
  "brands/addBrand",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post("/brands/add-brand", payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Upload Brand Image
export const uploadBrandImage = createAsyncThunk(
  "brands/uploadImage",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post("/brands/upload-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.data.imageUrl;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Fetch all brands (with pagination + filters)
export const fetchBrands = createAsyncThunk(
  "brands/fetchBrands",
  async (params = {}, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get("/brands/list-all-brands", { params });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Get single brand
export const getSingleBrand = createAsyncThunk(
  "brands/getSingleBrand",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get(`/brands/single-brand-detail/${id}`);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Update brand
export const updateBrand = createAsyncThunk(
  "brands/updateBrand",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const res = await axiosClient.put(`/brands/edit-brand/${id}`, payload);
      return { id, ...payload };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Delete brand
export const deleteBrand = createAsyncThunk(
  "brands/deleteBrand",
  async (id, { rejectWithValue }) => {
    try {
      await axiosClient.delete(`/brands/delete-brand/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Get all brand names
export const fetchBrandNames = createAsyncThunk(
  "brands/fetchBrandNames",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get("/brands/get-all-brand-name");
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// ------------------- Slice -------------------

const brandSlice = createSlice({
  name: "brands",
  initialState: {
    brands: [],
    brandNames: [],
    singleBrand: null,
    pagination: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Add brand
      .addCase(addBrand.pending, (state) => {
        state.loading = true;
      })
      .addCase(addBrand.fulfilled, (state, action) => {
        state.loading = false;
        state.brands.push(action.payload.data);
      })
      .addCase(addBrand.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Upload image
      .addCase(uploadBrandImage.fulfilled, (state, action) => {
        state.singleBrand = { ...state.singleBrand, image_url: action.payload };
      })

      // Fetch brands
      .addCase(fetchBrands.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBrands.fulfilled, (state, action) => {
        state.loading = false;
        state.brands = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchBrands.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get single brand
      .addCase(getSingleBrand.fulfilled, (state, action) => {
        state.singleBrand = action.payload;
      })

      // Update brand
      .addCase(updateBrand.fulfilled, (state, action) => {
        const index = state.brands.findIndex(
          (b) => b.brand_id === action.payload.id
        );
        if (index !== -1) {
          state.brands[index] = {
            ...state.brands[index],
            ...action.payload,
          };
        }
      })

      // Delete brand
      .addCase(deleteBrand.fulfilled, (state, action) => {
        state.brands = state.brands.filter((b) => b.brand_id !== action.payload);
      })

      // Fetch brand names
      .addCase(fetchBrandNames.fulfilled, (state, action) => {
        state.brandNames = action.payload;
      });
  },
});

export default brandSlice.reducer;
