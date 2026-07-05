import Link from "next/link";
import { PackageSearch } from "lucide-react";

export default function OrdersPage() {
  return (
    <main className="container-page py-10">
      <section className="mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-8 text-center shadow-soft">
        <PackageSearch className="mx-auto h-12 w-12 text-brand-600" aria-hidden />
        <h1 className="mt-4 text-2xl font-bold text-ink">查詢訂單</h1>
        <p className="mt-3 text-slate-600">
          第一版提供 Mock 登入與入口展示，正式訂單資料會在後續串接會員與訂單 API。
        </p>
        <Link
          href="/login"
          className="mt-6 inline-flex h-11 items-center rounded-md bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700"
        >
          前往登入
        </Link>
      </section>
    </main>
  );
}
