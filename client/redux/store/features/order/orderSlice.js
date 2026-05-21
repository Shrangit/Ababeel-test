'use client';
import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// ================= Thunks =================

// Add new order
export const addOrder = createAsyncThunk(
  'orders/addOrder',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/orders/add-order', payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || {message: 'Failed to add order'});
    }
  }
);

// Fetch all orders with pagination + filters
export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async (params, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get('/orders/list-all-orders', { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to fetch orders' });
    }
  }
);

// Delete order
export const deleteOrder = createAsyncThunk(
  'orders/deleteOrder',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.delete(`/orders/delete-order/${id}`);
      return { id, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to delete order' });
    }
  }
);

// Get single order detail
export const getOrderById = createAsyncThunk(
  'orders/getOrderById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get(`/orders/order-detail/${id}`);
      return response.data.order;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to fetch order detail' });
    }
  }
);

// Toggle amount status
export const toggleAmountStatus = createAsyncThunk(
  'orders/toggleAmountStatus',
  async ({ id, amount_status }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.put(`/orders/toggle-status/${id}`, { amount_status });
      return { id, amount_status, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Failed to toggle status' });
    }
  }
);

// ================= Slice =================
const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    orderDetail: null,
    pagination: {
      totalItems: 0,
      currentPage: 1,
      totalPages: 1,
    },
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
      // Add Order
      .addCase(addOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(addOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
      })
      .addCase(addOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })

      // Fetch Orders
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload.orders;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })

      // Delete Order
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter((order) => order.order_id !== action.payload.id);
        state.successMessage = action.payload.message;
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.error = action.payload.message;
      })

      // Get Order Detail
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.orderDetail = action.payload;
      })
      .addCase(getOrderById.rejected, (state, action) => {
        state.error = action.payload.message;
      })

      // Toggle Status
      .addCase(toggleAmountStatus.fulfilled, (state, action) => {
        const orderIndex = state.orders.findIndex((o) => o.order_id === action.payload.id);
        if (orderIndex !== -1) {
          state.orders[orderIndex].amount_status = action.payload.amount_status;
        }
        state.successMessage = action.payload.message;
      })
      .addCase(toggleAmountStatus.rejected, (state, action) => {
        state.error = action.payload.message;
      });
  },
});

export const { clearMessages } = orderSlice.actions;
export default orderSlice.reducer;
