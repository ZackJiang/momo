import { CategoryNav } from "@/components/category-nav";
import { ProductGrid } from "@/components/product-grid";
import { SearchBar } from "@/components/search-bar";
import { categories, filterProducts } from "@/lib/mock-data";

type ProductsPageProps = {
  searchParams: {
    q?: string;
    category?: string;
  };
};

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  const query = searchParams.q?.trim() ?? "";
  const category = searchParams.category ?? "";
  const filteredProducts = filterProducts({ query, category });
  const activeCategory = categories.find((item) => item.slug === category);

  return (
    <main className="container-page py-8">
      <div className="mb-6 space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-ink">商品列表</h1>
          <p className="mt-2 text-slate-600">
            {activeCategory ? `${activeCategory.name} 類別` : "全部商品"}
            {query ? `，搜尋「${query}」` : ""}
          </p>
        </div>
        <SearchBar defaultValue={query} />
        <CategoryNav categories={categories} activeCategory={category} />
      </div>

      <ProductGrid products={filteredProducts} emptyQuery={query} />
    </main>
  );
}
