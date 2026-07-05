"use client";

import { create } from "zustand";

type UiState = {
  isMobileCategoryOpen: boolean;
  toggleMobileCategory: () => void;
  closeMobileCategory: () => void;
};

export const useUiStore = create<UiState>((set) => ({
  isMobileCategoryOpen: false,
  toggleMobileCategory: () =>
    set((state) => ({ isMobileCategoryOpen: !state.isMobileCategoryOpen })),
  closeMobileCategory: () => set({ isMobileCategoryOpen: false })
}));
