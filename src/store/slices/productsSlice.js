import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productsApi } from '../../services/api';
import { INITIAL_PRODUCTS, CATEGORIES } from '../../services/mockData';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productsApi.getProducts();
      return response.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  items: INITIAL_PRODUCTS,
  categories: CATEGORIES,
  selectedCategory: 'all',
  searchQuery: '',
  selectedBrand: 'All',
  priceRange: [0, 100000],
  minRating: 0,
  inStockOnly: false,
  sortBy: 'popular',
  loading: false,
  error: null,
  activeProduct: null,
};

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedBrand: (state, action) => {
      state.selectedBrand = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    setMinRating: (state, action) => {
      state.minRating = action.payload;
    },
    setInStockOnly: (state, action) => {
      state.inStockOnly = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.selectedCategory = 'all';
      state.searchQuery = '';
      state.selectedBrand = 'All';
      state.priceRange = [0, 100000];
      state.minRating = 0;
      state.inStockOnly = false;
      state.sortBy = 'popular';
    },
    setActiveProduct: (state, action) => {
      state.activeProduct = action.payload;
    },
    addProductReview: (state, action) => {
      const { productId, review } = action.payload;
      const product = state.items.find((p) => p.id === productId);
      if (product) {
        product.reviews = [review, ...(product.reviews || [])];
        product.reviewCount += 1;
        const sum = product.reviews.reduce((acc, r) => acc + r.rating, 0);
        product.rating = Number((sum / product.reviews.length).toFixed(2));
      }
      if (state.activeProduct && state.activeProduct.id === productId) {
        state.activeProduct = { ...product };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSelectedCategory,
  setSearchQuery,
  setSelectedBrand,
  setPriceRange,
  setMinRating,
  setInStockOnly,
  setSortBy,
  resetFilters,
  setActiveProduct,
  addProductReview,
} = productsSlice.actions;

export default productsSlice.reducer;
