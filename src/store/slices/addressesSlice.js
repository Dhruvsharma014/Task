import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_ADDRESSES } from '../../services/mockData';

const initialState = {
  addresses: INITIAL_ADDRESSES,
  selectedAddressId: INITIAL_ADDRESSES[0].id,
};

export const addressesSlice = createSlice({
  name: 'addresses',
  initialState,
  reducers: {
    selectAddress: (state, action) => {
      state.selectedAddressId = action.payload;
    },
    addAddress: (state, action) => {
      const newAddress = {
        ...action.payload,
        id: `addr-${Date.now()}`,
      };
      if (newAddress.isDefault) {
        state.addresses.forEach((a) => (a.isDefault = false));
      }
      state.addresses.push(newAddress);
      state.selectedAddressId = newAddress.id;
    },
    setDefaultAddress: (state, action) => {
      state.addresses.forEach((a) => {
        a.isDefault = a.id === action.payload;
      });
      state.selectedAddressId = action.payload;
    },
    deleteAddress: (state, action) => {
      state.addresses = state.addresses.filter((a) => a.id !== action.payload);
      if (state.selectedAddressId === action.payload && state.addresses.length > 0) {
        state.selectedAddressId = state.addresses[0].id;
      }
    },
  },
});

export const { selectAddress, addAddress, setDefaultAddress, deleteAddress } =
  addressesSlice.actions;

export const selectCurrentAddress = (state) =>
  state.addresses.addresses.find((a) => a.id === state.addresses.selectedAddressId) ||
  state.addresses.addresses[0];

export default addressesSlice.reducer;
