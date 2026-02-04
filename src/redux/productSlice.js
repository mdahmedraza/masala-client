import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../helper/axiosInstance";
import { toast } from "react-hot-toast";


// =========================
//    GET ALL PRODUCTS
// =========================
export const getAllProducts = createAsyncThunk(
  "product/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await toast.promise(
        axiosInstance.get("dashboard/products"),
        {
          loading: "Loading products...",
          success: "Products loaded",
          error: "Failed to load products",
        }
      );

      return res.data; // { success, products }
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);


// =========================
//    GET PRODUCT BY ID
// =========================
export const getProductById = createAsyncThunk(
  "product/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`dashboard/products/${id}`);
      return res.data.product; // { success, product }
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: err.message });
    }
  }
);


// =========================
//       SLICE
// =========================
const productSlice = createSlice({
  name: "product",
  initialState: {
    loading: false,
    products: [],
    singleProduct: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // ----- Get All -----
      .addCase(getAllProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
      })
      .addCase(getAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })

      // ----- Get by ID -----
      .addCase(getProductById.pending, (state) => {
        state.loading = true;
        state.singleProduct = null;
        state.error = null;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.singleProduct = action.payload; // product object
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
  },
});

export default productSlice.reducer;



// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import axiosInstance from "../helper/axiosInstance";
// import { toast } from "react-hot-toast";

// // GET ALL CATEGORIES
// export const getAllProducts = createAsyncThunk(
//   "product/getAll",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await toast.promise(
//         axiosInstance.get("dashboard/products"),
//         {
//           loading: "Loading categories...",
//           success: "Categories loaded",
//           error: "Failed to load categories",
//         }
//       );

//       return res.data; // assume: { success, categories: [...] }
//     } catch (err) {
//       return rejectWithValue(err.response?.data || { message: err.message });
//     }
//   }
// );

// const productSlice = createSlice({
//   name: "product",
//   initialState: {
//     loading: false,
//     products: [],
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(getAllProducts.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(getAllProducts.fulfilled, (state, action) => {
//         state.loading = false;
//         state.products = action.payload.products; // backend se jo aayega
//       })
//       .addCase(getAllProducts.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message;
//       });
//   },
// });

// export default productSlice.reducer;
