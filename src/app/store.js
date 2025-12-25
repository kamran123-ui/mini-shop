
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/Cart/cartSlice";

// Redux store create
export const store = configureStore({
  reducer: {
    cart: cartReducer, // cart reducer register
  },
  devTools: true, // Redux DevTools enable
});

