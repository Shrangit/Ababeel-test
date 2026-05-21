import axiosClient from '@/lib/utils/axiosClient';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Cookies from 'js-cookie';

// Async login thunk
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password, role }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/auth/login', {
        email,
        password,
        role,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Login failed');
    }
  }
);

const initialState = {
  email: '',
  password: '',
  role: 'ROOT',
  emailError: null,
  passwordError: null,
  loading: false,
  error: null,
  success: false,
};

const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email) ? null : 'Invalid email format';
};

const validatePassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

  return regex.test(password)
    ? null
    : 'Password must be at least 8 characters long, include 1 uppercase and 1 number';
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setEmail(state, action) {
      state.email = action.payload;
      state.emailError = validateEmail(action.payload);
    },
    setPassword(state, action) {
      state.password = action.payload;
      state.passwordError = validatePassword(action.payload);
    },
    setRole(state, action) {
      state.role = action.payload;
    },
    logout(state) {
      state.email = '';
      state.password = '';
      state.role = 'ROOT';
      state.error = null;

      // Cookies.remove('token');
      Cookies.remove('token', {
        path: '/',
        domain: '.ababeelbuilders.com', 
        secure: true,
        sameSite: 'None',
      });
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.email = action.payload;
        state.password = action.payload;
        state.success = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const { setEmail, setPassword, setRole, logout } = authSlice.actions;
export default authSlice.reducer;
