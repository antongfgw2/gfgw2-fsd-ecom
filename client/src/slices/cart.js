import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
  hotelId: "",
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cart = [...state.cart, action.payload];
    },
    clearCart: (state, action) => {
      state.cart = [];
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(
        (food) => String(food._id) !== String(action.payload)
      );
    },
    saveHotelId: (state, action) => {
      state.hotelId = action.payload;
    },
  },
});

export const { addToCart, clearCart, removeFromCart, saveHotelId } =
  cartSlice.actions;

export default cartSlice.reducer;
