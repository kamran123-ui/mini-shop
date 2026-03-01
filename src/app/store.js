
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/Cart/cartSlice";

// Redux store create
export const store = configureStore({
  reducer: {
    cart: cartReducer, // cart reducer register yani cart name ka ek global box ban gya box ke andar cart item aur quantity rh
  },
  devTools: true, // Redux DevTools enable
});

