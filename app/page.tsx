import {
  HomeCategoryRail,
  HomeQuickPanel,
  HotSearchLinks,
  ProductSection,
  PromoBannerCard,
} from "@/components/home-sections";
import {
  categories,
  dealSections,
  getProductsByIds,
  hotSearches,
  products,
  promoBanners,
  quickLinks,
} from "@/lib/mock-data";

const featuredProducts = products.filter((product) => product.featured);

export default function HomePage() {
  return (
    <main className="pb-10">
      <HomeCategoryRail categories={categories} />

      {/* <section className="border-b border-slate-200 bg-white">
        <div className="container-page grid gap-4 py-5 lg:grid-cols-[1fr_300px]">
          <div className="space-y-4">
            <PromoBannerCard banner={promoBanners[0]} />
            <div className="grid gap-4 sm:grid-cols-2">
              {promoBanners.slice(1).map((banner) => (
                <div key={banner.id} className="min-h-[180px]">
                  <PromoBannerCard banner={banner} compact />
                </div>
              ))}
              <div className="rounded-lg border border-brand-100 bg-brand-50 p-5">
                <p className="text-sm font-bold text-brand-700">登記活動</p>
                <h2 className="mt-2 text-xl font-bold text-ink">
                  每日簽到拿優惠
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  將活動、折價券與推薦商品集中在首頁，逛起來更像大型商城入口。
                </p>
              </div>
            </div>
          </div>
          <HomeQuickPanel quickLinks={quickLinks} />
        </div>
      </section> */}

      <HotSearchLinks hotSearches={hotSearches} />

      {dealSections.map((section) => (
        <ProductSection
          key={section.id}
          title={section.title}
          description={section.description}
          products={getProductsByIds(section.productIds)}
        />
      ))}

      <ProductSection
        title="精選商品"
        description="熱門、評價高、適合快速瀏覽的商品。"
        products={featuredProducts}
      />
    </main>
  );
}
