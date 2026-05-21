// redux/features/category/categorySlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosClient from '@/lib/utils/axiosClient';

// Create Category
export const createCategory = createAsyncThunk(
  'category/createCategory',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post('/categories/create-category', payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Fetch all categories
export const fetchCategories = createAsyncThunk(
  'category/fetchCategories',
  async (params, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get('/categories/list-all-category', { params });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Delete Category
export const deleteCategory = createAsyncThunk(
  'category/deleteCategory',
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.delete(`/categories/delete-category/${id}`);
      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Update Category
export const updateCategory = createAsyncThunk(
  'category/updateCategory',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await axiosClient.put(`/categories/update-category/${id}`, data);
      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// Get Single Category
export const getSingleCategory = createAsyncThunk(
  'category/getSingleCategory',
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get(`/categories/getSingleCategoryDeatil/${id}`);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// get all categories array of category title only
export const fetchCategoryTitles = createAsyncThunk(
  'category/fetchCategoryTitles',
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get('/categories/list-all-categories');
      return res.data; // This will be an array of strings
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const categorySlice = createSlice({
  name: 'category',
  initialState: {
    categories: [],
    pagination: {},
    categoryTitles: [],
    singleCategory: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSingleCategory: (state) => {
      state.singleCategory = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all categories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create category
      .addCase(createCategory.fulfilled, (state, action) => {
        // Optionally push new category to list
      })

      // Delete category
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter((cat) => cat.category_id !== action.payload.id);
      })

      // Update category
      .addCase(updateCategory.fulfilled, (state, action) => {
        // Optional: re-fetch or update in state
      })

      // Get single category
      .addCase(getSingleCategory.fulfilled, (state, action) => {
        state.singleCategory = action.payload;
      })

      // Fetch category titles only
      .addCase(fetchCategoryTitles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategoryTitles.fulfilled, (state, action) => {
        state.loading = false;
        state.categoryTitles = action.payload; // array of strings
      })
      .addCase(fetchCategoryTitles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSingleCategory } = categorySlice.actions;
export default categorySlice.reducer;
