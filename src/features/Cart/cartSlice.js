// Samjho:
// Cart = business data
// Redux predictable + scalable
// Action + Reducer ek jagah (Toolkit magic )

// Samjho:
// Same product multiple baar duplicate nahi hoga
// Quantity handle hogi (Amazon jaisa)

import { createSlice } from "@reduxjs/toolkit";
// Cart slice
const cartSlice = createSlice({
  name: "cart",

  // Cart ab items + quantity rakhega
  initialState: [], 
// reducers ka use logic likhne ke liye hota h 
// yani item add ya del change karna h to reducers ke andar likhate h
  reducers: {
    // ADD TO CART
    addToCart: (state, action) => {
      // Check karo item pehle se cart me hai ya nahi
      const existingItem = state.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        // Agar hai → quantity +1
        existingItem.qty += 1;
      } else {
        // Agar nahi → new item add with qty = 1
        state.push({ ...action.payload, qty: 1 });// ...action.payload: Iska matlab hai product ki saari purani details (name, price, image)
      }
    },

    // REMOVE FROM CART (sirf quantity kam)
    removeFromCart: (state, action) => {
     //Kya ho raha hai?: Hum cart (state) mein dhoond rahe hain ki kya koi aisa item pehle se hai jiski id wahi hai jo hum abhi add kar rahe hain (action.payload.id).
      const itemIndex = state.findIndex(
        (item) => item.id === action.payload
      );

      if (state[itemIndex].qty > 1) {
        // Qty zyada hai → sirf -1
        state[itemIndex].qty -= 1;
      } else {
        // Qty 1 hai → item pura remove
        state.splice(itemIndex, 1);
      }
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
