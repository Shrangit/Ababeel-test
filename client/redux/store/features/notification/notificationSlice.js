// src/redux/store/features/notification/notificationSlice.js
import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// -------------------- Async Thunks -------------------- //

// Add Notification
export const addNotification = createAsyncThunk(
  'notification/addNotification',
  async (notificationData, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post('/notifications/add-notification', notificationData);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Upload Assets (image / video)
export const uploadAssets = createAsyncThunk(
  'notification/uploadAssets',
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post('/notifications/upload-assets', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data?.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Delete Notification
export const deleteNotification = createAsyncThunk(
  'notification/deleteNotification',
  async (notification_id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.delete('/notifications/delete-notification', {
        data: { notification_id },
      });
      return { notification_id, ...res.data };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get All Notifications
// export const getAllNotifications = createAsyncThunk(
//   'notification/getAllNotifications',
//   async ({ page = 1, limit = 10, search = '' }, { rejectWithValue }) => {
//     try {
//       const res = await axiosClient.get('/notifications/get-all-notifications', {
//         params: { page, limit, search },
//       });
//       return res.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

export const getAllNotifications = createAsyncThunk(
  'notification/getAllNotifications',
  async (
    {
      page = 1,
      limit = 10,
      search = '',
      login_user_id = null, // 🔹 NEW
      role = null, // 🔹 NEW
    },
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosClient.get('/notifications/get-all-notifications', {
        params: {
          page,
          limit,
          search,
          login_user_id, // 🔹 NEW
          role, // 🔹 NEW
        },
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Get Single Notification by ID
export const getNotificationById = createAsyncThunk(
  'notification/getNotificationById',
  async (notification_id, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get(
        `/notifications/get-single-notification/${notification_id}`
      );
      return res.data.data; // API returns { success, message, data }
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update Notification
export const updateNotification = createAsyncThunk(
  'notification/updateNotification',
  async (updateData, { rejectWithValue }) => {
    try {
      const res = await axiosClient.put('/notifications/update', updateData);
      return res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// -------------------- Slice -------------------- //

const notificationSlice = createSlice({
  name: 'notification',
  initialState: {
    notifications: [],
    notificationDetail: null,
    pagination: { page: 1, limit: 10, totalItems: 0, totalPages: 0 },
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    clearNotificationState: (state) => {
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add Notification
      .addCase(addNotification.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addNotification.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message;
      })
      .addCase(addNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Upload Assets
      .addCase(uploadAssets.fulfilled, (state, action) => {
        state.success = action.payload.message;
      })

      // Delete Notification
      .addCase(deleteNotification.fulfilled, (state, action) => {
        state.notifications = state.notifications.filter(
          (n) => n.notification_id !== action.payload.notification_id
        );
        state.success = action.payload.message;
      })

      // Get All Notifications
      .addCase(getAllNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload.notifications;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAllNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Notification
      .addCase(updateNotification.fulfilled, (state, action) => {
        state.success = action.payload.message;
      })

      // Get Single Notification
      .addCase(getNotificationById.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.notificationDetail = null;
      })
      .addCase(getNotificationById.fulfilled, (state, action) => {
        state.loading = false;
        state.notificationDetail = action.payload;
      })
      .addCase(getNotificationById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearNotificationState } = notificationSlice.actions;

export default notificationSlice.reducer;
