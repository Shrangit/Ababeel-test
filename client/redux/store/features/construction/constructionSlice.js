// redux/features/construction/constructionSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "@/lib/utils/axiosClient";

/* =======================
   ASYNC THUNKS
======================= */

// Add construction item
export const addConstructionItem = createAsyncThunk(
  "construction/addConstructionItem",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post(
        "/constructions/add-construction-item",
        payload
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: "Error adding item" });
    }
  }
);

// Get all construction items with filters & pagination
export const getAllConstructionItems = createAsyncThunk(
  "construction/getAllConstructionItems",
  async (params, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get(
        "/constructions/list-all-constructionItem",
        { params }
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: "Error fetching items" });
    }
  }
);

// Delete a construction item
export const deleteConstructionItem = createAsyncThunk(
  "construction/deleteConstructionItem",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.delete(
        `/constructions/delete-construction-item/${id}`
      );
      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: "Error deleting item" });
    }
  }
);

// Get single construction item
export const getSingleConstructionItem = createAsyncThunk(
  "construction/getSingleConstructionItem",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get(
        `/constructions/single-construction-item/${id}`
      );
      return res.data.item;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: "Error fetching item" });
    }
  }
);

// Edit construction item
export const editConstructionItem = createAsyncThunk(
  "construction/editConstructionItem",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const res = await axiosClient.put(
        `/constructions/edit-construction-items/${id}`,
        payload
      );
      return { id, ...res.data };
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: "Error updating item" });
    }
  }
);

// get construction item
export const getConstructionItemNames = createAsyncThunk(
  "construction/getConstructionItemNames",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get("/constructions/construction-item-names");
      return res.data.items;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: "Error fetching items" });
    }
  }
);

/* =======================
   SLICE
======================= */
const constructionSlice = createSlice({
  name: "construction",
  initialState: {
    items: [],
    pagination: { totalItems: 0, totalPages: 0, currentPage: 1 },
    singleItem: null,
    loading: false,
    error: null,
    successMessage: null,
    itemNames: [],
  },
  reducers: {
    clearConstructionMessages(state) {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ADD ITEM
      .addCase(addConstructionItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addConstructionItem.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
      })
      .addCase(addConstructionItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })

      // GET ALL ITEMS
      .addCase(getAllConstructionItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllConstructionItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAllConstructionItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })

      // DELETE ITEM
      .addCase(deleteConstructionItem.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.item_id !== action.payload.id);
        state.successMessage = action.payload.message;
      })
      .addCase(deleteConstructionItem.rejected, (state, action) => {
        state.error = action.payload.message;
      })

      // GET SINGLE ITEM
      .addCase(getSingleConstructionItem.fulfilled, (state, action) => {
        state.singleItem = action.payload;
      })
      .addCase(getSingleConstructionItem.rejected, (state, action) => {
        state.error = action.payload.message;
      })

      // EDIT ITEM
      .addCase(editConstructionItem.fulfilled, (state, action) => {
        state.successMessage = action.payload.message;
      })
      .addCase(editConstructionItem.rejected, (state, action) => {
        state.error = action.payload.message;
      })

      // get construction item names
      .addCase(getConstructionItemNames.fulfilled, (state, action) => {
        state.itemNames = action.payload;
      })
      .addCase(getConstructionItemNames.rejected, (state, action) => {
        state.error = action.payload.message;
      });
  },
});

export const { clearConstructionMessages } = constructionSlice.actions;
export default constructionSlice.reducer;
