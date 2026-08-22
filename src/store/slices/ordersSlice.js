import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_ORDERS } from '../../services/mockData';
import { generateOrderId } from '../../utils/formatters';

const initialState = {
  orders: INITIAL_ORDERS,
  activeOrder: INITIAL_ORDERS[0],
};

export const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder: (state, action) => {
      const { items, subtotal, shippingFee, discount, tax, total, address, paymentMethod } =
        action.payload;
      const newOrder = {
        id: generateOrderId(),
        date: new Date().toISOString().split('T')[0],
        status: 'In Progress',
        trackingStep: 1,
        estimatedDelivery: 'In 2-3 business days',
        carrier: 'ShopEase Express Prime',
        items,
        subtotal,
        shippingFee,
        discount,
        tax,
        total,
        address: typeof address === 'object' ? `${address.street}, ${address.city}, ${address.state} ${address.zip}` : address,
        paymentMethod: paymentMethod || 'Credit Card (•••• 4242)',
      };
      state.orders.unshift(newOrder);
      state.activeOrder = newOrder;
    },
    cancelOrder: (state, action) => {
      const orderId = action.payload;
      const order = state.orders.find((o) => o.id === orderId);
      if (order) {
        order.status = 'Cancelled';
      }
      if (state.activeOrder && state.activeOrder.id === orderId) {
        state.activeOrder.status = 'Cancelled';
      }
    },
    advanceTrackingStep: (state, action) => {
      const orderId = action.payload;
      const order = state.orders.find((o) => o.id === orderId);
      if (order && order.status === 'In Progress') {
        if (order.trackingStep < 4) {
          order.trackingStep += 1;
          if (order.trackingStep === 4) {
            order.status = 'Delivered';
          }
        }
      }
      if (state.activeOrder && state.activeOrder.id === orderId) {
        state.activeOrder = { ...order };
      }
    },
    setActiveOrder: (state, action) => {
      state.activeOrder = action.payload;
    },
  },
});

export const { placeOrder, cancelOrder, advanceTrackingStep, setActiveOrder } =
  ordersSlice.actions;

export default ordersSlice.reducer;
