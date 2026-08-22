import axios from 'axios';
import { INITIAL_PRODUCTS, CATEGORIES, VALID_COUPONS } from './mockData';

export const apiClient = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('shopease_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export const productsApi = {
  getProducts: async () => {
    try {
      return { data: INITIAL_PRODUCTS };
    } catch {
      return { data: INITIAL_PRODUCTS };
    }
  },

  getProductById: async (id) => {
    try {
      const localProduct = INITIAL_PRODUCTS.find((p) => p.id === Number(id));
      if (localProduct) return { data: localProduct };
      const res = await apiClient.get(`/products/${id}`);
      return res;
    } catch {
      const fallback = INITIAL_PRODUCTS.find((p) => p.id === Number(id)) || INITIAL_PRODUCTS[0];
      return { data: fallback };
    }
  },

  getCategories: async () => {
    return { data: CATEGORIES };
  },

  validateCoupon: async (code) => {
    const coupon = VALID_COUPONS.find(
      (c) => c.code.toUpperCase() === code.trim().toUpperCase()
    );
    if (coupon) {
      return { data: { valid: true, coupon } };
    }
    return { data: { valid: false, message: 'Invalid or expired promo coupon code' } };
  },
};

export default apiClient;
