'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { CartItem, Product } from '@/types/product';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, size: string, color: string) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    immer((set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, size, color) => {
        set((state) => {
          const existing = state.items.find(
            (item) => item.product.id === product.id && item.size === size && item.color === color
          );
          if (existing) {
            existing.quantity += 1;
          } else {
            state.items.push({ product, quantity: 1, size, color });
          }
        });
        get().openCart();
      },

      removeItem: (productId, size, color) => {
        set((state) => {
          state.items = state.items.filter(
            (item) => !(item.product.id === productId && item.size === size && item.color === color)
          );
        });
      },

      updateQuantity: (productId, size, color, quantity) => {
        set((state) => {
          const item = state.items.find(
            (item) => item.product.id === productId && item.size === size && item.color === color
          );
          if (item) {
            if (quantity <= 0) {
              state.items = state.items.filter((i) => i !== item);
            } else {
              item.quantity = quantity;
            }
          }
        });
      },

      clearCart: () => set((state) => { state.items = []; }),
      toggleCart: () => set((state) => { state.isOpen = !state.isOpen; }),
      openCart: () => set((state) => { state.isOpen = true; }),
      closeCart: () => set((state) => { state.isOpen = false; }),

      totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: () => get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    })),
    {
      name: 'nexus-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
