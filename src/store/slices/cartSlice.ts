/**
 * Cart Slice - Redux State Management for Shopping Cart
 */

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Book } from '@/types/api';

interface CartItem {
  book: Book;
  selected: boolean;
}

interface CartState {
  items: CartItem[];
}

// Load cart from localStorage
const loadCartFromStorage = (): CartItem[] => {
  try {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      return parsed.items || [];
    }
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
  }
  return [];
};

const initialState: CartState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Book>) => {
      // Check if book already exists in cart
      const existingItem = state.items.find(
        (item) => item.book.id === action.payload.id
      );

      if (!existingItem) {
        state.items.push({
          book: action.payload,
          selected: true,
        });
        // Persist to localStorage
        localStorage.setItem('cart', JSON.stringify({ items: state.items }));
      }
    },

    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.book.id !== action.payload
      );
      // Persist to localStorage
      localStorage.setItem('cart', JSON.stringify({ items: state.items }));
    },

    toggleItemSelection: (state, action: PayloadAction<number>) => {
      const item = state.items.find((item) => item.book.id === action.payload);
      if (item) {
        item.selected = !item.selected;
        // Persist to localStorage
        localStorage.setItem('cart', JSON.stringify({ items: state.items }));
      }
    },

    toggleSelectAll: (state) => {
      const allSelected = state.items.every((item) => item.selected);
      state.items.forEach((item) => {
        item.selected = !allSelected;
      });
      // Persist to localStorage
      localStorage.setItem('cart', JSON.stringify({ items: state.items }));
    },

    clearCart: (state) => {
      state.items = [];
      // Persist to localStorage
      localStorage.setItem('cart', JSON.stringify({ items: state.items }));
    },

    removeSelectedItems: (state) => {
      state.items = state.items.filter((item) => !item.selected);
      // Persist to localStorage
      localStorage.setItem('cart', JSON.stringify({ items: state.items }));
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  toggleItemSelection,
  toggleSelectAll,
  clearCart,
  removeSelectedItems,
} = cartSlice.actions;

export default cartSlice.reducer;
