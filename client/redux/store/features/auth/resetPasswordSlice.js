import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for resetting password
export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async ({ token, newPassword }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/reset-password', {
        token,
        newPassword,
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || 'Reset failed');
    }
  }
);

const validatePassword = (password) => {
 const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

  return regex.test(password)
    ? null
    : 'Password must be at least 8 characters long, include 1 uppercase and 1 number';
};

const resetPasswordSlice = createSlice({
  name: 'resetPassword',
  initialState: {
    loading: false,
    success: null,
    error: null,
    newPassword: '',
    confirmPassword: '',
    passwordError:null
  },
  reducers: {
    setNewPassword: (state, action) => {
      state.newPassword = action.payload;
      state.passwordError = validatePassword(action.payload);
      
    },
    setConfirmPassword: (state, action) => {
      state.confirmPassword = action.payload;
      state.passwordError = validatePassword(action.payload);
    },
    clearResetStatus: (state) => {
      state.loading = false;
      state.success = null;
      state.error = null;
      state.newPassword = '';
      state.confirmPassword = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message || 'Password reset successful';
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setNewPassword,
  setConfirmPassword,
  clearResetStatus,
} = resetPasswordSlice.actions;

export default resetPasswordSlice.reducer;
