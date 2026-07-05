"use client";

import Link from "next/link";
import { LogIn, LogOut, PackageSearch, ShoppingCart, Store } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";

export function TopBar() {
  const { user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink" aria-label="Momo Commerce 首頁">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-brand-600 text-white">
            <Store className="h-5 w-5" aria-hidden />
          </span>
          <span className="hidden text-lg sm:inline">Momo Commerce</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3" aria-label="主要導覽">
          <Link
            href="/orders"
            className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <PackageSearch className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">查訂單</span>
          </Link>
          <Link
            href="/cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">購物車</span>
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-xs text-white">
              0
            </span>
          </Link>
          {user ? (
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-ink hover:border-brand-500 hover:text-brand-600"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              <span className="max-w-[92px] truncate">{user.name}</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-brand-600 px-3 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <LogIn className="h-4 w-4" aria-hidden />
              <span>登入</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
