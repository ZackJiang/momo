import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function CartPage() {
  return (
    <main className="container-page py-10">
      <section className="mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-8 text-center shadow-soft">
        <ShoppingCart className="mx-auto h-12 w-12 text-brand-600" aria-hidden />
        <h1 className="mt-4 text-2xl font-bold text-ink">購物車</h1>
        <p className="mt-3 text-slate-600">
          購物車流程暫列為下一階段。本頁先保留入口，方便後續接上商品數量、折扣與結帳。
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex h-11 items-center rounded-md bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700"
        >
          繼續逛商品
        </Link>
      </section>
    </main>
  );
}
