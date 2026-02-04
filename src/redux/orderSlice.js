import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../helper/axiosInstance";
import { toast } from "react-hot-toast";


// =========================
//   CREATE ORDER
// =========================
export const createOrder = createAsyncThunk(
  "order/create",
  async (orderData, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.post("auth/order/create", orderData),
        {
          loading: "Placing order...",
          success: "Order placed successfully!",
          error: "Failed to place order",
        }
      );

      return res.data.order;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);


// =========================
//   GET MY ORDERS
// =========================
export const getMyOrders = createAsyncThunk(
  "order/getMyOrders",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("auth/order/my-orders");
      return res.data.orders;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);


// =========================
//   SLICE
// =========================
const orderSlice = createSlice({
  name: "order",
  initialState: {
    loading: false,
    orders: [],
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // CREATE ORDER
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.unshift(action.payload);
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // GET MY ORDERS
      .addCase(getMyOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(getMyOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
  },
});

export default orderSlice.reducer;
