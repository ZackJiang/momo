# 商品圖片 Carousel：momo 風格首頁主視覺

## Summary

在 `HomeCategoryRail` 下方新增商品圖片 carousel，參考 momo 首頁「分類後接大型促銷輪播」的資訊架構，但圖片來源使用現有 `products` 商品資料，不串接 momo 資料，也不使用 momo 官方素材。

視覺方向保留目前專案的現代商城風格，並加入大型商品橫幅、紅色 CTA、左右切換按鈕、頁點切換與桌面右側「今日限定」商品入口。

## Key Changes

- 新增首頁商品 carousel：
  - 主圖使用 `product.images[0]`。
  - 標題使用 `product.name`。
  - 副標使用 `product.summary`。
  - 分類 badge 使用 `product.categoryName`。
  - CTA 連到 `/products/[slug]`。

- 將 carousel 放在首頁分類列下方：
  - 位置在 `<HomeCategoryRail />` 後、`HotSearchLinks` 前。
  - 使用 `featuredProducts`，不足時 fallback 到 `products.slice(0, 5)`。

- 新增桌面右側「今日限定」區塊：
  - 使用獨立傳入的 `limitedProducts`。
  - 不從 carousel slides 派生資料，兩者彼此獨立。
  - 手機版維持精簡 carousel，不顯示右側商品入口。

## Public Interfaces / Types

- 新增 client component：
  - `components/home-product-carousel.tsx`
  - Export: `HomeProductCarousel`

- Component props：

```ts
type HomeProductCarouselProps = {
  products: Product[];
  limitedProducts: Product[];
};
```

## Implementation Plan

- 建立獨立 client component：
  - 使用 `"use client"`。
  - 用 React `useState` 管理目前 slide。
  - 用 `useMemo` 限制 carousel 最多顯示 5 個商品。
  - 不新增第三方 carousel 套件。

- Carousel 互動：
  - `ChevronLeft` / `ChevronRight` 按鈕切換上一張與下一張。
  - 底部頁點可直接切換指定商品。
  - 不做自動輪播，避免干擾使用者與測試不穩定。

- 今日限定商品：
  - 在 `app/page.tsx` 從 `dealSections` 找出 `id === "today"`。
  - 用 `getProductsByIds()` 取得獨立商品清單。
  - 傳入 `HomeProductCarousel` 的 `limitedProducts`。

- 文案一致性：
  - 將原本「今日強檔」統一改為「今日限定」。
  - 同步更新首頁商品區、footer 連結與 promo banner CTA。

## Test Plan

- 基礎檢查：
  - `npm run lint`
  - `npm run build`

- 手動驗收情境：
  - carousel 出現在分類列下方。
  - 左右按鈕可切換商品。
  - 頁點可切換商品並顯示 active 狀態。
  - CTA 可導到正確商品詳情頁。
  - 右側「今日限定」商品與 carousel 商品資料彼此獨立。
  - Desktop / mobile 不重疊、不溢出，商品圖正常顯示。

## Assumptions

- 使用者所說「傷變圖片」已確認為「商品圖片」。
- 不重啟已註解的 `PromoBannerCard` / `HomeQuickPanel` 區塊。
- 不複製 momo 官方圖片、文案或商標素材，只參考首頁輪播位置與導購形式。
- 現有商品資料量有限時，carousel 可使用 featured 商品或 fallback 到前 5 個商品。

## Implementation Status

- 已新增 `components/home-product-carousel.tsx`。
- 已在 `app/page.tsx` 接上 carousel 與獨立的今日限定資料。
- 已將「今日強檔」同步改為「今日限定」。
- 已通過 `npm run lint`。
- 已通過 `npm run build`。
