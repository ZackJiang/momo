"use client";

import Link from "next/link";
import {
  BadgePercent,
  Download,
  LogIn,
  LogOut,
  PackageSearch,
  ShoppingCart,
  Store,
  UserRound
} from "lucide-react";
import { SearchBar } from "@/components/search-bar";
import { useAuthStore } from "@/stores/auth-store";

export function TopBar() {
  const { user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="border-b border-slate-100 bg-slate-50">
        <div className="container-page flex min-h-9 items-center justify-between gap-4 py-1.5 text-xs font-semibold text-slate-600">
          <nav className="hidden items-center gap-4 md:flex" aria-label="服務導覽">
            <Link href="/" className="hover:text-brand-600">
              回首頁
            </Link>
            <Link href="/products" className="hover:text-brand-600">
              APP下載
            </Link>
            <Link href="/products" className="hover:text-brand-600">
              點點賺分潤
            </Link>
            <Link href="/products?category=home" className="hover:text-brand-600">
              書店
            </Link>
          </nav>
          <nav className="flex min-w-0 flex-1 items-center justify-end gap-3 overflow-x-auto" aria-label="會員服務">
            <Link href="/login" className="shrink-0 hover:text-brand-600">
              {user ? user.name : "登入"}
            </Link>
            <Link href="/login" className="shrink-0 hover:text-brand-600">
              註冊
            </Link>
            <Link href="/login" className="shrink-0 hover:text-brand-600">
              會員中心
            </Link>
            <Link href="/orders" className="shrink-0 hover:text-brand-600">
              查訂單
            </Link>
            <Link href="/products" className="shrink-0 hover:text-brand-600">
              追蹤清單
            </Link>
            <Link href="/products" className="shrink-0 hover:text-brand-600">
              折價券
            </Link>
          </nav>
        </div>
      </div>

      <div className="container-page grid gap-3 py-3 lg:grid-cols-[220px_1fr_auto] lg:items-center">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 font-bold text-ink" aria-label="Momo Commerce 首頁">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-brand-600 text-white">
              <Store className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-lg">Momo Commerce</span>
          </Link>
          {user ? (
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-ink hover:border-brand-500 hover:text-brand-600 lg:hidden"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              <span className="max-w-[92px] truncate">{user.name}</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-9 items-center gap-2 rounded-md bg-brand-600 px-3 text-sm font-semibold text-white hover:bg-brand-700 lg:hidden"
            >
              <LogIn className="h-4 w-4" aria-hidden />
              <span>登入</span>
            </Link>
          )}
        </div>

        <SearchBar />

        <nav className="hidden items-center justify-end gap-2 lg:flex" aria-label="主要導覽">
          <Link
            href="/login"
            className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <UserRound className="h-4 w-4" aria-hidden />
            <span>會員中心</span>
          </Link>
          <Link
            href="/orders"
            className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <PackageSearch className="h-4 w-4" aria-hidden />
            <span>查訂單</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <BadgePercent className="h-4 w-4" aria-hidden />
            <span>折價券</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <Download className="h-4 w-4" aria-hidden />
            <span>APP</span>
          </Link>
          <Link
            href="/cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden />
            <span>購物車</span>
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-xs text-white">
              0
            </span>
          </Link>
          <Link
            href="/cart"
            className="inline-flex h-10 items-center rounded-md bg-brand-600 px-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            結帳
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
