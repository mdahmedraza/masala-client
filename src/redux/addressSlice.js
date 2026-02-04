import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../helper/axiosInstance";
import { toast } from "react-hot-toast";


// =========================
//   ADD ADDRESS
// =========================
export const addAddress = createAsyncThunk(
  "address/add",
  async (
    { buildingName, area, city, state, pincode },
    { rejectWithValue }
  ) => {
    try {
      const res = await toast.promise(
        axiosInstance.post("auth/address/add", {
          buildingName,
          area,
          city,
          state,
          pincode,
        }),
        {
          loading: "Adding address...",
          success: "Address added!",
          error: "Failed to add address",
        }
      );

      return res.data.addresses;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);


// =========================
//   GET ALL ADDRESSES
// =========================
export const getAddress = createAsyncThunk(
  "address/get",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("auth/address");
      return res.data.addresses;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);


// =========================
//   EDIT ADDRESS
// =========================
export const editAddress = createAsyncThunk(
  "address/edit",
  async ({ addressId, updates }, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.post("auth/address/edit", {
          addressId,
          updates,
        }),
        {
          loading: "Updating address...",
          success: "Address updated!",
          error: "Failed to update",
        }
      );

      return res.data.addresses;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);


// =========================
//   REMOVE ADDRESS
// =========================
export const removeAddressItem = createAsyncThunk(
  "address/remove",
  async (addressId, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.post("auth/address/remove", { addressId }),
        {
          loading: "Removing address...",
          success: "Address removed!",
          error: "Failed to remove",
        }
      );

      return res.data.addresses;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);


// =========================
//   CLEAR ALL ADDRESSES
// =========================
export const clearAddress = createAsyncThunk(
  "address/clear",
  async (_, { rejectWithValue }) => {
    try {
      await toast.promise(axiosInstance.delete("auth/address/clear"), {
        loading: "Clearing all addresses...",
        success: "All addresses cleared!",
        error: "Failed to clear",
      });

      return [];
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);


// =========================
//     ADDRESS SLICE
// =========================
const addressSlice = createSlice({
  name: "address",
  initialState: {
    loading: false,
    addresses: [],
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Add Address
      .addCase(addAddress.pending, (state) => {
        state.loading = true;
      })
      .addCase(addAddress.fulfilled, (state, action) => {
        state.loading = false;
        state.addresses = action.payload;
      })
      .addCase(addAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Get Address
      .addCase(getAddress.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAddress.fulfilled, (state, action) => {
        state.loading = false;
        state.addresses = action.payload;
      })
      .addCase(getAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Edit Address
      .addCase(editAddress.pending, (state) => {
        state.loading = true;
      })
      .addCase(editAddress.fulfilled, (state, action) => {
        state.loading = false;
        state.addresses = action.payload;
      })
      .addCase(editAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Remove Address
      .addCase(removeAddressItem.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeAddressItem.fulfilled, (state, action) => {
        state.loading = false;
        state.addresses = action.payload;
      })
      .addCase(removeAddressItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Clear Addresses
      .addCase(clearAddress.pending, (state) => {
        state.loading = true;
      })
      .addCase(clearAddress.fulfilled, (state) => {
        state.loading = false;
        state.addresses = [];
      })
      .addCase(clearAddress.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
  },
});

export default addressSlice.reducer;
