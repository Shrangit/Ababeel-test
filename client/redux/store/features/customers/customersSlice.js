import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosClient from '@/lib/utils/axiosClient';
import { toast } from 'sonner';

// Async Thunks
export const fetchCustomers = createAsyncThunk(
  'customers/fetchCustomers',
  async (page = 1, { getState }) => {
    try {
      const { limit } = getState().customers;
      const res = await axiosClient.get(`/customers/list?page=${page}&limit=${limit}`);
      return res.data.data; 
    } catch (err) {
      toast.error('Failed to fetch customers');
      throw err;
    }
  }
);

export const toggleCustomerActive = createAsyncThunk(
  'customers/toggleCustomerActive',
  async ({ id, isActive }, { rejectWithValue }) => {
    try {
      await axiosClient.post('/customers/customer-active', { id, isActive });
      // toast.success(res?.data?.message || 'Customer status updated');
      return { id, isActive };
    } catch (err) {
      toast.error('Failed to update status');
      return rejectWithValue(err.message);
    }
  }
);

export const deleteCustomer = createAsyncThunk('customers/deleteCustomer', async (id, { rejectWithValue }) => {
  try {
    await axiosClient.delete('/customers/delete-customer', { data: { id } });
    toast.success('Customer deleted');
    return id;
  } catch (err) {
    toast.error('Failed to delete customer');
    return rejectWithValue(err.message);
  }
});

export const filterCustomers = createAsyncThunk(
  'customers/filter-customers',
  async ({ isActive, dateFrom, dateTo, orderBy, username, page = 1 }, { getState, rejectWithValue }) => {
    try {
      const { limit } = getState().customers;
      const res = await axiosClient.post('/customers/filter-customers', {
        status: isActive === 1 ? 'Enable' : isActive === 0 ? 'Disable' : null,
        sortBy: orderBy || null,
        fromDate: dateFrom || null,
        toDate: dateTo || null,
        username: username || null,
        page,
        limit,
      });
      return res.data.data; // Expect { customers, currentPage, totalPages, totalItems }
    } catch (err) {
      toast.error('Failed to filter customers');
      return rejectWithValue(err.message);
    }
  }
);

// Slice
const customerSlice = createSlice({
  name: 'customers',
  initialState: {
    list: [],
    loading: false,
    error: null,
    checkedStates: {},
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    limit: 10,
  },
  reducers: {
    resetFilters: (state) => {
      state.list = [];
      state.currentPage = 1;
      state.totalPages = 1;
      state.totalItems = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        const { customers, currentPage, totalPages, totalItems } = action.payload;
        state.list = customers || [];
        state.currentPage = currentPage || 1;
        state.totalPages = totalPages || 1;
        state.totalItems = totalItems || 0;
        state.loading = false;
        state.error = null;

        state.checkedStates = {};
        customers?.forEach((cust) => {
          state.checkedStates[cust.customer_id] = cust.is_active === 1;
        });
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.error.message;
      })
      .addCase(toggleCustomerActive.fulfilled, (state, action) => {
        const { id, isActive } = action?.payload;
        state.checkedStates[id] = isActive === 1;
        state.list = state.list.map((cust) =>
          cust.customer_id === id ? { ...cust, is_active: isActive } : cust
        );
      })
      .addCase(deleteCustomer.fulfilled, (state, action) => {
        const id = action?.payload;
        state.list = state.list.filter((c) => c.customer_id !== id);
        state.totalItems -= 1;
        state.totalPages = Math.ceil(state.totalItems / state.limit);
        delete state.checkedStates[id];
      })
      .addCase(filterCustomers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(filterCustomers.fulfilled, (state, action) => {
        const { customers, currentPage, totalPages, totalItems } = action?.payload;
        state.list = customers || [];
        state.currentPage = currentPage || 1;
        state.totalPages = totalPages || 1;
        state.totalItems = totalItems || 0;
        state.loading = false;
        state.error = null;

        state.checkedStates = {};
        customers?.forEach((cust) => {
          state.checkedStates[cust.customer_id] = cust.is_active === 1;
        });
      })
      .addCase(filterCustomers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { resetFilters } = customerSlice.actions;
export default customerSlice.reducer;