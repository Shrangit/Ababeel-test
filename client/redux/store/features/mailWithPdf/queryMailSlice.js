import axiosClient from "@/lib/utils/axiosClient";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "sonner";

// Async thunk to send query PDF via email
export const emailQueryPDF = createAsyncThunk(
  "queryPdf/email",
  async ({ email, queryId, subject, pdfFile }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("pdf", pdfFile); // Don't append .pdf here
      formData.append("email", email);
      formData.append("queryId", queryId);
      formData.append("subject", subject);

      const response = await axiosClient.post("/query/send-query-pdf", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success(response.data?.message || "Email sent with PDF");
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to email PDF");
      return rejectWithValue(error.response?.data);
    }
  }
);

const queryPdfSlice = createSlice({
  name: "queryPdf",
  initialState: {
    loading: false,
    error: null,
    success: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(emailQueryPDF.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(emailQueryPDF.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload?.message || "PDF emailed";
      })
      .addCase(emailQueryPDF.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || "Failed to email PDF";
      });
  },
});

export default queryPdfSlice.reducer;
