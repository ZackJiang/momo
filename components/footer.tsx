import Link from "next/link";
import {
  CreditCard,
  Headphones,
  PackageCheck,
  ShieldCheck,
  Store
} from "lucide-react";

const serviceHighlights = [
  {
    label: "安心購物",
    description: "清楚流程與訂單追蹤",
    icon: ShieldCheck
  },
  {
    label: "快速配送",
    description: "商品狀態即時掌握",
    icon: PackageCheck
  },
  {
    label: "彈性付款",
    description: "支援購物車與結帳流程",
    icon: CreditCard
  },
  {
    label: "客服協助",
    description: "會員與訂單問題集中處理",
    icon: Headphones
  }
];

const footerSections = [
  {
    title: "購物說明",
    links: [
      { label: "商品分類", href: "/products" },
      { label: "購物車", href: "/cart" },
      { label: "快速結帳", href: "/cart" },
      { label: "熱門推薦", href: "/products" }
    ]
  },
  {
    title: "會員服務",
    links: [
      { label: "會員登入", href: "/login" },
      { label: "會員中心", href: "/login" },
      { label: "查訂單", href: "/orders" },
      { label: "追蹤清單", href: "/products" }
    ]
  },
  {
    title: "優惠活動",
    links: [
      { label: "折價券", href: "/products" },
      { label: "登記活動", href: "/products" },
      { label: "今日限定", href: "/products" },
      { label: "APP 下載", href: "/products" }
    ]
  },
  {
    title: "關於我們",
    links: [
      { label: "回首頁", href: "/" },
      { label: "品牌理念", href: "/" },
      { label: "客服中心", href: "/login" },
      { label: "服務條款", href: "/login" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="mt-6 border-t border-slate-200 bg-white">
      <section className="bg-[#09355d] text-white">
        <div className="container-page py-10">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex min-w-0 items-start gap-3 rounded-md border border-white/10 bg-white/5 p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-white/10 text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold">{item.label}</h2>
                    <p className="mt-1 text-sm leading-6 text-white/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-[minmax(220px,1.2fr)_minmax(0,3fr)]">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-lg font-bold"
                aria-label="Momo Commerce 首頁"
              >
                <span className="grid h-10 w-10 place-items-center rounded-md bg-brand-600 text-white">
                  <Store className="h-5 w-5" aria-hidden />
                </span>
                <span>Momo Commerce</span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">
                以大型商城的導購節奏整理商品、會員服務與購物流程，讓使用者能快速找到需要的入口。
              </p>
            </div>

            <nav
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
              aria-label="頁尾導覽"
            >
              {footerSections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-sm font-bold text-white">
                    {section.title}
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-white/70">
                    {section.links.map((link) => (
                      <li key={`${section.title}-${link.label}`}>
                        <Link
                          href={link.href}
                          className="transition hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-page flex flex-col gap-3 py-5 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold text-ink">
            © 2026 Momo Commerce. Demo shopping experience.
          </p>
          <p className="leading-6">
            本站為前端展示用 mock 商城，服務說明與優惠資訊皆為示意內容。
          </p>
        </div>
      </section>
    </footer>
  );
}
