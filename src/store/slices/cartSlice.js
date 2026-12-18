import { createSlice } from '@reduxjs/toolkit';
import { CART_STORAGE_KEY } from '../../constants';
import { getActualPrice } from '../../utils';

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadCart(),
  },
  reducers: {
    addToCart: (state, { payload }) => {
      const { product, quantity = 1 } = payload;
      const item = state.items.find((el) => el.id === product.id);
      if (item) {
        item.quantity += quantity;
      } else {
        const { id, title, image, price, discont_price } = product;
        state.items.push({ id, title, image, price, discont_price, quantity });
      }
    },
    changeQuantity: (state, { payload }) => {
      const item = state.items.find((el) => el.id === payload.id);
      if (item) {
        item.quantity = Math.max(1, item.quantity + payload.delta);
      }
    },
    removeFromCart: (state, { payload }) => {
      state.items = state.items.filter((el) => el.id !== payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, changeQuantity, removeFromCart, clearCart } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + getActualPrice(item) * item.quantity, 0);
export const selectIsInCart = (id) => (state) => state.cart.items.some((el) => el.id === id);

export default cartSlice.reducer;
