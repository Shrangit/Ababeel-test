// redux/features/queryReplies/queryRepliesSlice.js

import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'sonner';

// Existing fetchQueryReplies…
export const fetchQueryReplies = createAsyncThunk(
  'queryReplies/fetchQueryReplies',
  async (query_id, { rejectWithValue }) => {
    try {
      const { data } = await axiosClient.post('/query/get-replies', { query_id });
      return data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to fetch replies');
    }
  }
);


export const sendQueryReply = createAsyncThunk(
  'queries/sendReply',
  async ({ query_id, reply, type, email, subject, query }) => {
    const response = await axiosClient.post('/query/reply', {
      query_id,
      reply,
      type,
      email,
      subject,
      query, 
    });
    return response.data;
  }
);

const queryRepliesSlice = createSlice({
  name: 'queryReplies',

  initialState: {
    data: [],
    loading: false,
    error: null,
    sending: false,
  },
  
  reducers: {
    clearQueryReplies(state) {
      state.data = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchReplies
      .addCase(fetchQueryReplies.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchQueryReplies.fulfilled, (s, a) => { s.loading = false; s.data = a.payload; })
      .addCase(fetchQueryReplies.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      // sendReply
      .addCase(sendQueryReply.pending, (s) => { s.sending = true; })
      .addCase(sendQueryReply.fulfilled, (s, a) => {
        s.sending = false;
        // append new reply to list
        s.data.push(a.payload);
      })
      .addCase(sendQueryReply.rejected, (s) => { s.sending = false; });
  },
});

export const { clearQueryReplies } = queryRepliesSlice.actions;
export default queryRepliesSlice.reducer;
