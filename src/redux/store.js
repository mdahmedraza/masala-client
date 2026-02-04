import { configureStore } from "@reduxjs/toolkit";
import authSliceReducer from "../redux/authSlice";
import categorySliceReducer from '../redux/categorySlice';
import productSliceReducer from '../redux/productSlice';
import cartSliceReducer from '../redux/cartSlice';
import wishlistSliceReducer from '../redux/wishlistSlice';
import addressSliceReducer from '../redux/addressSlice';
import orderSliceReducer from '../redux/orderSlice';

const store = configureStore({
  reducer: {
    auth: authSliceReducer,
    category: categorySliceReducer,
    product: productSliceReducer,
    cart: cartSliceReducer,
    wishlist: wishlistSliceReducer,
    address: addressSliceReducer,
    order: orderSliceReducer,
  },
});

export default store;
