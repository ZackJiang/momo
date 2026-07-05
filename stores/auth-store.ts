"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MockUser } from "@/lib/types";

type AuthState = {
  user: MockUser | null;
  login: () => void;
  logout: () => void;
};

const demoUser: MockUser = {
  id: "user-demo",
  name: "Demo 會員",
  email: "demo@momo.local"
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: () => set({ user: demoUser }),
      logout: () => set({ user: null })
    }),
    {
      name: "momo-auth"
    }
  )
);
