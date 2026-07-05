# AI Chat Log: 商品圖片 Carousel 與今日限定

Date: 2026-07-05
Project: `/Users/zackjiang/Project/momo`

## Original Request

使用者要求在 `app/page.tsx` 的 `HomeCategoryRail` 下方新增 carousel UI，用來展示「傷變圖片」，並參考 momo 官方首頁：

- `https://www.momoshop.com.tw/main/Main.jsp`

經確認後，「傷變圖片」實際需求為「商品圖片」。

## Planning Summary

產出的計劃重點：

- 在首頁分類列下方新增商品圖片 carousel。
- 參考 momo 首頁「分類列後接大型促銷輪播」的資訊架構。
- 不使用 momo 官方素材，也不串接 momo API。
- 圖片與文字來源使用現有 `products` mock data。
- Carousel 顯示商品主圖、分類 badge、商品名稱、商品摘要與 CTA。
- 提供左右切換與頁點切換。
- 不新增第三方 carousel 套件，也不做自動輪播。
- 桌面右側可顯示小型商品入口。

## Implementation Summary

使用者要求實作計劃後，完成：

- 新增 `components/home-product-carousel.tsx`
  - client component。
  - 使用 `useState` 控制 active slide。
  - 使用 `next/image` 顯示商品圖。
  - 使用 lucide `ChevronLeft`、`ChevronRight`、`ArrowRight`、`Sparkles`。
  - 最多顯示 5 個 carousel 商品。

- 更新 `app/page.tsx`
  - 在 `<HomeCategoryRail />` 下方插入 `<HomeProductCarousel />`。
  - 在 `HotSearchLinks` 前顯示 carousel。
  - 使用 featured 商品；不足時 fallback 到 `products.slice(0, 5)`。
  - 移除先前註解 banner 區塊相關的未使用 imports。

## Follow-up Request

使用者接著提出兩點調整：

1. 將「今日強檔」改為「今日限定」。
2. 「今日限定」的產品要與旁邊 carousel 無關，兩者必須彼此獨立。

已完成：

- `HomeProductCarousel` props 從單一 `products` 改為：

```ts
type HomeProductCarouselProps = {
  products: Product[];
  limitedProducts: Product[];
};
```

- carousel slides 使用 `products`。
- 右側「今日限定」使用獨立的 `limitedProducts`。
- `app/page.tsx` 從 `dealSections` 找出 `id === "today"`，再用 `getProductsByIds()` 取得今日限定商品。
- 將「今日強檔」文案同步改為「今日限定」：
  - carousel 右側標題
  - `lib/mock-data.ts` 的 `dealSections` title
  - `lib/mock-data.ts` 的 promo banner CTA
  - `components/footer.tsx` 的優惠活動連結

## Files Changed

- `components/home-product-carousel.tsx`
- `app/page.tsx`
- `lib/mock-data.ts`
- `components/footer.tsx`
- `doc/home-product-carousel-plan.md`
- `.ai-chat-logs/2026-07-05-home-product-carousel.md`

## Verification

已執行並通過：

```bash
npm run lint
```

結果：

- No ESLint warnings or errors

已執行並通過：

```bash
npm run build
```

補充：

- sandbox 內第一次 build 會在 Next.js 建立本機 IPC listener 時遇到 `listen EPERM: operation not permitted 0.0.0.0`。
- 依權限流程用提升權限重跑後，production build 成功。

## Current Status

首頁目前有：

- `HomeCategoryRail` 下方的 momo 風格商品圖片 carousel。
- carousel 商品與右側「今日限定」商品資料彼此獨立。
- 「今日強檔」已統一改名為「今日限定」。
- lint 與 build 皆通過。
