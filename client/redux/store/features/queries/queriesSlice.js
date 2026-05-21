import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'sonner';


// Thunks
export const fetchQueries = createAsyncThunk(
  'queries/fetchQueries',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get('/query/query-list', filters);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch queries');
    }
  }
);

export const deleteQuery = createAsyncThunk(
  'queries/deleteQuery',
  async (id, { rejectWithValue }) => {
    try {
      await axiosClient.post('/query/delete-query', { id });
      toast.success('Query deleted successfully');
      
      return id;
    } catch (err) {
      toast.error('Failed to delete query');
      return rejectWithValue(err.response?.data?.message || 'Delete failed');
    }
  }
);

export const updateQueryStatus = createAsyncThunk(
  'queries/updateQueryStatus',
  async ({ id, status }, { rejectWithValue }) => {
    try {
      await axiosClient.post('/query/update-status', { id, status });
      return { id, status };
    } catch (err) {
      toast.error('Failed to update status');
      return rejectWithValue(err.response?.data?.message || 'Status update failed');
    }
  }
);

export const getQueryDetails = createAsyncThunk(
  'queries/getQueryDetails',
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post('/query/query-details', id);
      return res.data.data.data;
    } catch (err) {
      toast.error('Failed to fetch query details');
      return rejectWithValue(err.response?.data?.message || 'Fetch failed');
    }
  }
);

export const getRepliesByQueryId = createAsyncThunk(
  'queries/getRepliesByQueryId',
  async (query_id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post('/query/get-replies', {query_id });
     
      return res.data.data;
    } catch (err) {
      toast.error('Failed to fetch replies');
      return rejectWithValue(err.response?.data?.message || 'Fetch replies failed');
    }
  }
);

// Slice
const queriesSlice = createSlice({
  name: 'queries',
  initialState: {
    queries: [],
    loading: false,
    error: null,
    deleteSuccess: false, // Add this line
  },
  reducers: {
    resetDeleteSuccess: (state) => {
      state.deleteSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Queries
      .addCase(fetchQueries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQueries.fulfilled, (state, action) => {
        state.loading = false;
        state.queries = action.payload;
      })
      .addCase(fetchQueries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get Replies
      .addCase(getRepliesByQueryId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getRepliesByQueryId.fulfilled, (state, action) => {
        state.loading = false;
        state.replies = action.payload;
      })
      .addCase(getRepliesByQueryId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete Query
      .addCase(deleteQuery.fulfilled, (state, action) => {
        state.queries = state.queries.filter((q) => q.id !== action.payload);
        state.deleteSuccess = true; 
      })
      .addCase(deleteQuery.rejected, (state) => {
        state.deleteSuccess = false; 
      })

      // Get Query Details
      .addCase(getQueryDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getQueryDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.singleQuery = action.payload;
      })
      .addCase(getQueryDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Status
      .addCase(updateQueryStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload;
        const query = state.queries.find((q) => q.id === id);
        if (query) {
          query.status = status;
        }
      });
  },
});

export const { resetDeleteSuccess } = queriesSlice.actions;
export default queriesSlice.reducer;

