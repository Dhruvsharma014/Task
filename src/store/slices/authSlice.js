import { createSlice } from '@reduxjs/toolkit';

const initialUser = {
  id: 'usr_001',
  name: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  phone: '+1 (555) 234-5678',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
  tier: 'Gold Member',
  rewardPoints: 1250,
  joinedDate: 'January 2026',
};

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  hasSeenOnboarding: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = {
        ...(state.user || initialUser),
        email: action.payload?.email || initialUser.email,
        name: action.payload?.name || (action.payload?.email ? action.payload.email.split('@')[0] : initialUser.name),
      };
      state.error = null;
    },
    demoLogin: (state) => {
      state.isAuthenticated = true;
      state.user = initialUser;
      state.error = null;
    },
    signup: (state, action) => {
      state.isAuthenticated = true;
      state.user = {
        id: `usr_${Date.now()}`,
        name: action.payload.name || 'New Shopper',
        email: action.payload.email,
        phone: action.payload.phone || '+1 (555) 000-0000',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        tier: 'Bronze Member',
        rewardPoints: 100,
        joinedDate: 'Just now',
      };
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
    updateProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    completeOnboarding: (state) => {
      state.hasSeenOnboarding = true;
    },
    resetOnboarding: (state) => {
      state.hasSeenOnboarding = false;
    },
  },
});

export const {
  login,
  demoLogin,
  signup,
  clearAuthError,
  logout,
  updateProfile,
  completeOnboarding,
  resetOnboarding,
} = authSlice.actions;

export default authSlice.reducer;
