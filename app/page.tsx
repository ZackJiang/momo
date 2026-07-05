import {
  HomeCategoryRail,
  HotSearchLinks,
  ProductSection,
} from "@/components/home-sections";
import { HomeProductCarousel } from "@/components/home-product-carousel";
import {
  categories,
  dealSections,
  getProductsByIds,
  hotSearches,
  products,
} from "@/lib/mock-data";

const featuredProducts = products.filter((product) => product.featured);
const carouselProducts = featuredProducts.length >= 4 ? featuredProducts : products.slice(0, 5);
const todayLimitedSection = dealSections.find((section) => section.id === "today");
const todayLimitedProducts = todayLimitedSection ? getProductsByIds(todayLimitedSection.productIds) : [];

export default function HomePage() {
  return (
    <main className="pb-10">
      <HomeCategoryRail categories={categories} />
      <HomeProductCarousel products={carouselProducts} limitedProducts={todayLimitedProducts} />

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
