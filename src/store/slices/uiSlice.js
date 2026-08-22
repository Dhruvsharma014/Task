import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_NOTIFICATIONS } from '../../services/mockData';

const initialState = {
  isDarkMode: false,
  isMobileFrame: true,
  activeTab: 'home',
  currency: 'INR',
  notifications: INITIAL_NOTIFICATIONS,
  toast: {
    isVisible: false,
    message: '',
    type: 'info',
  },
  activeModal: null,
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.isDarkMode = !state.isDarkMode;
    },
    setDarkMode: (state, action) => {
      state.isDarkMode = action.payload;
    },
    toggleMobileFrame: (state) => {
      state.isMobileFrame = !state.isMobileFrame;
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    setCurrency: (state, action) => {
      state.currency = action.payload;
    },
    showToast: (state, action) => {
      state.toast = {
        isVisible: true,
        id: Date.now(),
        message: typeof action.payload === 'string' ? action.payload : action.payload.message,
        type: (typeof action.payload === 'object' && action.payload.type) || 'info',
      };
    },
    hideToast: (state) => {
      state.toast = {
        isVisible: false,
        message: '',
        type: 'info',
      };
    },
    markAllNotificationsRead: (state) => {
      state.notifications.forEach((n) => (n.isRead = true));
    },
    markNotificationRead: (state, action) => {
      const notif = state.notifications.find((n) => n.id === action.payload);
      if (notif) notif.isRead = true;
    },
    setActiveModal: (state, action) => {
      state.activeModal = action.payload;
    },
  },
});

export const {
  toggleDarkMode,
  setDarkMode,
  toggleMobileFrame,
  setActiveTab,
  setCurrency,
  showToast,
  hideToast,
  markAllNotificationsRead,
  markNotificationRead,
  setActiveModal,
} = uiSlice.actions;

export const selectUnreadNotificationsCount = (state) =>
  state.ui.notifications.filter((n) => !n.isRead).length;

export default uiSlice.reducer;
