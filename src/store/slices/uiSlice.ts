/**
 * UI Slice - Redux State Management for UI State
 */

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  // Search & Filters
  searchQuery: string;
  selectedCategory: string | null;
  sortBy: 'title' | 'author' | 'rating' | 'publishedYear';
  sortOrder: 'asc' | 'desc';

  // UI Controls
  isSidebarOpen: boolean;
  isCartOpen: boolean;
  isDarkMode: boolean;
}

const initialState: UIState = {
  searchQuery: '',
  selectedCategory: null,
  sortBy: 'title',
  sortOrder: 'asc',
  isSidebarOpen: false,
  isCartOpen: false,
  isDarkMode: localStorage.getItem('theme') === 'dark',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },

    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategory = action.payload;
    },

    setSortBy: (state, action: PayloadAction<'title' | 'author' | 'rating' | 'publishedYear'>) => {
      state.sortBy = action.payload;
    },

    setSortOrder: (state, action: PayloadAction<'asc' | 'desc'>) => {
      state.sortOrder = action.payload;
    },

    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },

    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.isSidebarOpen = action.payload;
    },

    toggleCart: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },

    setCartOpen: (state, action: PayloadAction<boolean>) => {
      state.isCartOpen = action.payload;
    },

    toggleDarkMode: (state) => {
      state.isDarkMode = !state.isDarkMode;
      localStorage.setItem('theme', state.isDarkMode ? 'dark' : 'light');

      // Update document class
      if (state.isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },

    resetFilters: (state) => {
      state.searchQuery = '';
      state.selectedCategory = null;
      state.sortBy = 'title';
      state.sortOrder = 'asc';
    },
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setSortOrder,
  toggleSidebar,
  setSidebarOpen,
  toggleCart,
  setCartOpen,
  toggleDarkMode,
  resetFilters,
} = uiSlice.actions;

export default uiSlice.reducer;
