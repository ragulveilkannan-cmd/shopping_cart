import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchTerm: '',
  selectedCategory: 'all',
  priceRange: [0, 1000],
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    resetFilters: (state) => {
      state.searchTerm = '';
      state.selectedCategory = 'all';
      state.priceRange = [0, 1000];
    },
  },
});

export const {
  setSearchTerm,
  setSelectedCategory,
  setPriceRange,
  resetFilters,
} = productsSlice.actions;

export default productsSlice.reducer;
