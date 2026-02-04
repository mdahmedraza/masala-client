import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../helper/axiosInstance";
import { toast } from "react-hot-toast";


// =========================
//   ADD TO CART
// =========================
export const addToCart = createAsyncThunk(
  "cart/add",
  async ({ productId, quantity = 1 }, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.post("auth/cart/add", { productId, quantity }),
        {
          loading: "Adding to cart...",
          success: "Added to cart!",
          error: "Failed to add",
        }
      );

      return res.data.cart;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);



// =========================
//   GET USER CART
// =========================
export const getCart = createAsyncThunk(
  "cart/get",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("auth/cart");
      return res.data.cart;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);



// =========================
//   REMOVE FROM CART
// =========================
export const removeCartItem = createAsyncThunk(
  "cart/remove",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.post("auth/cart/remove", { productId }),
        {
          loading: "Removing...",
          success: "Item removed",
          error: "Failed to remove",
        }
      );

      return res.data.cart;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);



// =========================
//   CLEAR FULL CART
// =========================
export const clearCart = createAsyncThunk(
  "cart/clear",
  async (_, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.delete("auth/cart/clear"),
        {
          loading: "Clearing cart...",
          success: "Cart cleared!",
          error: "Failed to clear cart",
        }
      );

      return [];
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);



// =========================
//       CART SLICE
// =========================
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    loading: false,
    cart: [],
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Add to Cart
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Get Cart
      .addCase(getCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Remove Cart Item
      .addCase(removeCartItem.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Clear Cart
      .addCase(clearCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.loading = false;
        state.cart = [];
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
  },
});

export default cartSlice.reducer;
