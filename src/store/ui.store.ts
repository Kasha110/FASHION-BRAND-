'use client';

import { create } from 'zustand';

type CursorVariant = 'default' | 'hover' | 'link' | 'magnetic' | 'hidden' | 'text';

interface UIState {
  cursorVariant: CursorVariant;
  cursorText: string;
  isMenuOpen: boolean;
  isLoading: boolean;
  setCursorVariant: (variant: CursorVariant) => void;
  setCursorText: (text: string) => void;
  toggleMenu: () => void;
  setMenuOpen: (open: boolean) => void;
  setLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  cursorVariant: 'default',
  cursorText: '',
  isMenuOpen: false,
  isLoading: false,
  setCursorVariant: (variant) => set({ cursorVariant: variant }),
  setCursorText: (text) => set({ cursorText: text }),
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  setMenuOpen: (open) => set({ isMenuOpen: open }),
  setLoading: (loading) => set({ isLoading: loading }),
}));
