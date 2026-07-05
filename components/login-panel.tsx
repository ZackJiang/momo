"use client";

import { useRouter } from "next/navigation";
import { LogIn, LogOut, UserCircle2 } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";

export function LoginPanel() {
  const router = useRouter();
  const { user, login, logout } = useAuthStore();

  function handleLogin() {
    login();
    router.push("/");
  }

  return (
    <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
      <div className="text-center">
        <UserCircle2 className="mx-auto h-12 w-12 text-brand-600" aria-hidden />
        <h1 className="mt-4 text-2xl font-bold text-ink">會員登入</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          使用 Mock 登入展示會員狀態，後續可替換為正式 Auth 流程。
        </p>
      </div>

      {user ? (
        <div className="mt-6 rounded-md bg-slate-50 p-4 text-sm text-slate-700">
          目前登入：<span className="font-semibold text-ink">{user.name}</span>
          <br />
          {user.email}
        </div>
      ) : null}

      <div className="mt-6 grid gap-3">
        {user ? (
          <button
            type="button"
            onClick={logout}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white font-semibold text-ink hover:border-brand-500 hover:text-brand-600"
          >
            <LogOut className="h-4 w-4" aria-hidden />
            登出
          </button>
        ) : (
          <button
            type="button"
            onClick={handleLogin}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-brand-600 font-semibold text-white hover:bg-brand-700"
          >
            <LogIn className="h-4 w-4" aria-hidden />
            使用 Demo 會員登入
          </button>
        )}
      </div>
    </section>
  );
}
