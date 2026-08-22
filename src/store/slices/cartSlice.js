import { createSlice } from '@reduxjs/toolkit';
import { SHIPPING_OPTIONS } from '../../services/mockData';

const initialState = {
  items: [],
  appliedCoupon: null,
  selectedShipping: SHIPPING_OPTIONS[0],
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, selectedColor, selectedSize, quantity = 1 } = action.payload;
      const colorName = typeof selectedColor === 'object' ? selectedColor.name : selectedColor;
      
      const existingItem = state.items.find(
        (item) =>
          item.productId === product.id &&
          item.selectedColor === colorName &&
          item.selectedSize === selectedSize
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        const cartItemId = `${product.id}-${colorName || 'default'}-${selectedSize || 'default'}-${Date.now()}`;
        state.items.push({
          cartItemId,
          productId: product.id,
          title: product.title,
          price: product.price,
          image: (typeof selectedColor === 'object' && selectedColor.image) || product.images?.[0] || product.image,
          selectedColor: colorName || 'Default',
          selectedSize: selectedSize || (product.sizes ? product.sizes[0] : 'Standard'),
          quantity,
        });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.cartItemId !== action.payload);
    },
    removeByProductId: (state, action) => {
      state.items = state.items.filter((item) => item.productId !== action.payload);
    },
    toggleCartProduct: (state, action) => {
      const { product, selectedColor, selectedSize } = action.payload;
      const index = state.items.findIndex((item) => item.productId === product.id);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        const colorName = typeof selectedColor === 'object' ? selectedColor.name : selectedColor;
        const cartItemId = `${product.id}-${colorName || 'default'}-${selectedSize || 'default'}-${Date.now()}`;
        state.items.push({
          cartItemId,
          productId: product.id,
          title: product.title,
          price: product.price,
          image: (typeof selectedColor === 'object' && selectedColor.image) || product.images?.[0] || product.image,
          selectedColor: colorName || 'Default',
          selectedSize: selectedSize || (product.sizes ? product.sizes[0] : 'Standard'),
          quantity: 1,
        });
      }
    },
    updateQuantity: (state, action) => {
      const { cartItemId, quantity } = action.payload;
      const item = state.items.find((i) => i.cartItemId === cartItemId);
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter((i) => i.cartItemId !== cartItemId);
        } else {
          item.quantity = quantity;
        }
      }
    },
    applyCoupon: (state, action) => {
      state.appliedCoupon = action.payload;
    },
    removeCoupon: (state) => {
      state.appliedCoupon = null;
    },
    setShippingMethod: (state, action) => {
      state.selectedShipping = action.payload;
    },
    clearCart: (state) => {
      state.items = [];
      state.appliedCoupon = null;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  removeByProductId,
  toggleCartProduct,
  updateQuantity,
  applyCoupon,
  removeCoupon,
  setShippingMethod,
  clearCart,
} = cartSlice.actions;

export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const selectCartDiscount = (state) => {
  const subtotal = selectCartSubtotal(state);
  const coupon = state.cart.appliedCoupon;
  if (!coupon) return 0;
  if (coupon.discountPercent) {
    return (subtotal * coupon.discountPercent) / 100;
  }
  if (coupon.discountFixed) {
    return Math.min(subtotal, coupon.discountFixed);
  }
  return 0;
};

export const selectCartTax = (state) => {
  const subtotal = selectCartSubtotal(state);
  const discount = selectCartDiscount(state);
  return Math.max(0, (subtotal - discount) * 0.08);
};

export const selectCartTotal = (state) => {
  const subtotal = selectCartSubtotal(state);
  const discount = selectCartDiscount(state);
  const shipping = state.cart.selectedShipping?.price || 0;
  const tax = selectCartTax(state);
  return Math.max(0, subtotal - discount + shipping + tax);
};

export const selectCartItemCount = (state) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);

export default cartSlice.reducer;
