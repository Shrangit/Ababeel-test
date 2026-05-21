import axiosClient from "@/lib/utils/axiosClient";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


// Thunk: Fetch all cities
export const fetchAllCities = createAsyncThunk(
  "allCities/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get(`/allCities/get-all-cities`);
      return response.data; // { success, count, data }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch cities"
      );
    }
  }
);

const allCitiesSlice = createSlice({
  name: "allCities",
  initialState: {
    cities: [],
    loading: false,
    error: null,
    count: 0,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllCities.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllCities.fulfilled, (state, action) => {
        state.loading = false;
        state.cities = action.payload.data || [];
        state.count = action.payload.count || 0;
      })
      .addCase(fetchAllCities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default allCitiesSlice.reducer;
