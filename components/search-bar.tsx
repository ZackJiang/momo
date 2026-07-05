"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

type SearchBarProps = {
  defaultValue?: string;
  size?: "default" | "large";
};

export function SearchBar({ defaultValue = "", size = "default" }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);
  const isLarge = size === "large";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();

    if (query.trim()) {
      params.set("q", query.trim());
    }

    router.push(params.toString() ? `/products?${params.toString()}` : "/products");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full overflow-hidden rounded-md border border-slate-300 bg-white shadow-sm focus-within:border-brand-500 ${
        isLarge ? "max-w-2xl" : "max-w-xl"
      }`}
      role="search"
    >
      <div className="grid w-12 place-items-center text-slate-400">
        <Search className="h-5 w-5" aria-hidden />
      </div>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="搜尋商品、品牌或類別"
        className={`min-w-0 flex-1 border-0 bg-transparent pr-3 text-ink outline-none placeholder:text-slate-400 ${
          isLarge ? "h-14 text-base" : "h-12 text-sm"
        }`}
      />
      <button
        type="submit"
        className="min-w-[72px] bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700 sm:min-w-[96px]"
      >
        搜尋
      </button>
    </form>
  );
}
