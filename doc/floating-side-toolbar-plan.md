# 右側瀏覽記錄工具列計劃

## Summary

在全站加入參考 momo 首頁右側欄的固定工具列，桌機版顯示在畫面右側，包含「瀏覽記錄、購物車、結帳、TOP」。

瀏覽記錄採 client-side 持久化：使用者進入商品詳情頁時自動記錄最近瀏覽商品，重整後仍保留。手機版隱藏工具列，避免遮擋主要購物內容。

## Key Changes

- 新增右側工具列：
  - 固定在 desktop 右側，`lg` 以上顯示。
  - 顯示最近瀏覽商品縮圖，最多 5 筆。
  - 購物車與結帳入口先導向現有 `/cart`。
  - TOP 按鈕使用平滑捲動回頁首。

- 新增瀏覽記錄狀態：
  - 使用 Zustand `persist` 儲存在 `localStorage`。
  - 儲存最小商品資料：`id`、`slug`、`name`、`price`、`image`。
  - 同商品重複瀏覽時移到最上方，不重複新增。
  - 最多保留最近 5 個商品。

- 商品詳情頁接入記錄：
  - 進入商品詳情頁後由 client component 自動呼叫 `addViewedProduct(product)`。
  - 不改動商品資料來源，不串接後端或 momo API。

## Public Interfaces / Types

- 在 `lib/types.ts` 增加：
  - `ViewedProduct`

- 新增 store：
  - `stores/recently-viewed-store.ts`
  - API：`items`、`addViewedProduct(product)`、`clearViewedProducts()`

- 新增 components：
  - `components/floating-side-toolbar.tsx`
  - `components/product-view-tracker.tsx`

## Implementation Plan

- 建立 `useRecentlyViewedStore`：
  - 使用 Zustand persist middleware。
  - 將完整 `Product` 轉成 `ViewedProduct` 後保存。
  - 新紀錄插入陣列開頭，移除同 id 舊紀錄，最後裁切為 5 筆。

- 建立 `ProductViewTracker`：
  - 使用 `"use client"`。
  - 在 `useEffect` 內寫入目前商品。
  - 回傳 `null`，只負責追蹤行為，不渲染 UI。

- 建立 `FloatingSideToolbar`：
  - 使用 `"use client"`。
  - 從 store 讀取最近瀏覽商品。
  - 為避免 hydration mismatch，mount 後再渲染持久化資料。
  - 使用 `next/image` 顯示縮圖，lucide icons 顯示工具列動作。

- 接入全站：
  - 在 `app/layout.tsx` 加入 `<FloatingSideToolbar />`。
  - 在 `app/products/[slug]/page.tsx` 加入 `<ProductViewTracker product={product} />`。

## Test Plan

- 基礎檢查：
  - `npm run lint`
  - `npm run build`

- 手動驗收情境：
  - 進入任一商品詳情頁後，右側「瀏覽記錄」出現該商品縮圖。
  - 連續瀏覽多個商品後，最新商品在最上方，最多 5 筆。
  - 重整頁面後瀏覽記錄仍存在。
  - 點擊瀏覽記錄縮圖可回到商品詳情頁。
  - 點擊購物車與結帳入口導向 `/cart`。
  - 點擊 TOP 可回到頁首。
  - 手機寬度不顯示右側工具列，內容不被遮擋。

## Assumptions

- 不 1:1 複製 momo 官方 UI、商標或素材，只參考右側工具列的功能與位置。
- 目前購物車流程尚未實作，所以購物車/結帳入口都先導向現有 `/cart`。
- 瀏覽記錄只記錄本專案 mock 商品，不追蹤外部商品或匿名使用者跨裝置資料。

## Implementation Status

- 已新增 `stores/recently-viewed-store.ts`。
- 已新增 `components/floating-side-toolbar.tsx`。
- 已新增 `components/product-view-tracker.tsx`。
- 已在 `app/layout.tsx` 接入全站右側工具列。
- 已在 `app/products/[slug]/page.tsx` 接入商品瀏覽追蹤。
- 已在 `lib/types.ts` 新增 `ViewedProduct`。
- 已通過 `npm run lint`。
- 已通過 `npm run build`。
