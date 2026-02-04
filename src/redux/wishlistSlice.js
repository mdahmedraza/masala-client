import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../helper/axiosInstance";
import { toast } from "react-hot-toast";


// =========================
//   ADD TO CART
// =========================
export const addToWishlist = createAsyncThunk(
  "wishlist/add",
  async ({ productId, quantity = 1 }, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.post("auth/wishlist/add", { productId, quantity }),
        {
          loading: "Adding to wishlist...",
          success: "Added to wishlist!",
          error: "Failed to add",
        }
      );

      return res.data.wishlist
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);



// =========================
//   GET USER CART
// =========================
export const getWishlist = createAsyncThunk(
  "wishlist/get",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("auth/wishlist");
      return res.data.wishlist;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);



// =========================
//   REMOVE FROM CART
// =========================
export const removeWishlistItem = createAsyncThunk(
  "wishlist/remove",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.post("auth/wishlist/remove", { productId }),
        {
          loading: "Removing...",
          success: "Item removed",
          error: "Failed to remove",
        }
      );

      return res.data.wishlist;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);



// =========================
//   CLEAR FULL CART
// =========================
export const clearWishlist = createAsyncThunk(
  "wishlist/clear",
  async (_, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.delete("auth/wishlist/clear"),
        {
          loading: "Clearing wishlist...",
          success: "wishlist cleared!",
          error: "Failed to clear wishlist",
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
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    loading: false,
    wishlist: [],
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Add to Cart
      .addCase(addToWishlist.pending, (state) => {
        state.loading = true;
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.wishlist = action.payload;
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Get Cart
      .addCase(getWishlist.pending, (state) => {
        state.loading = true;
      })
      .addCase(getWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.wishlist = action.payload;
      })
      .addCase(getWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Remove Cart Item
      .addCase(removeWishlistItem.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeWishlistItem.fulfilled, (state, action) => {
        state.loading = false;
        state.wishlist = action.payload;
      })
      .addCase(removeWishlistItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // Clear Cart
      .addCase(clearWishlist.pending, (state) => {
        state.loading = true;
      })
      .addCase(clearWishlist.fulfilled, (state) => {
        state.loading = false;
        state.wishlist = [];
      })
      .addCase(clearWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
  },
});

export default wishlistSlice.reducer;
