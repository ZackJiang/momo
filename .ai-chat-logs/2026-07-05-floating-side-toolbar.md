# AI Chat Log: 右側瀏覽記錄工具列

Date: 2026-07-05
Project: `/Users/zackjiang/Project/momo`

## Original Request

使用者指出 momo 官方首頁 `https://www.momoshop.com.tw/main/Main.jsp` 最右側有「瀏覽記錄」，希望加入目前專案。

經檢查專案後確認：

- 專案使用 Next.js App Router、React、TypeScript、Tailwind CSS、Zustand。
- 已有首頁、商品列表、商品詳情、mock 會員狀態。
- 商品詳情頁的「加入購物車」目前仍是靜態 CTA。
- 尚未有 cart store 或最近瀏覽 store。

## Planning Summary

先參考 momo 首頁右側工具列的功能位置，再依現有專案架構產出計劃。

使用者選擇的方案：

- 做完整右側工具列，而不是只做瀏覽記錄。
- 瀏覽記錄使用最近商品持久化。
- 商品詳情頁自動加入最近瀏覽。
- 最多保留最近 5 筆。
- 使用 `localStorage` 重整後仍保留。
- 手機版隱藏工具列，只在 desktop 顯示。

產出的計劃包含：

- 新增 `ViewedProduct` 型別。
- 新增 Zustand persist store。
- 新增右側工具列 component。
- 新增商品瀏覽追蹤 component。
- 將工具列接入 root layout。
- 將追蹤接入商品詳情頁。

## Implementation Summary

使用者要求實作計劃後，完成：

- `lib/types.ts`
  - 新增 `ViewedProduct`。

- `stores/recently-viewed-store.ts`
  - 新增 `useRecentlyViewedStore`。
  - 使用 Zustand `persist` 儲存到 `momo-recently-viewed`。
  - `addViewedProduct(product)` 將完整商品轉為最小瀏覽紀錄資料。
  - 同商品重複瀏覽時移到最上方。
  - 最多保留 5 筆。
  - `clearViewedProducts()` 可清空紀錄。

- `components/product-view-tracker.tsx`
  - 新增 client component。
  - 以 `useEffect` 在商品詳情頁載入時記錄商品。
  - 不渲染任何畫面。

- `components/floating-side-toolbar.tsx`
  - 新增 desktop-only 固定右側工具列。
  - 顯示「瀏覽記錄」標題、商品縮圖、商品價格。
  - 空狀態顯示「尚無記錄」。
  - 可清除瀏覽記錄。
  - 瀏覽記錄縮圖連到 `/products/[slug]`。
  - 購物車與結帳入口連到 `/cart`。
  - TOP 按鈕平滑捲回頁首。
  - mount 後再渲染持久化資料，避免 hydration mismatch。

- `app/layout.tsx`
  - 全站接入 `<FloatingSideToolbar />`。

- `app/products/[slug]/page.tsx`
  - 商品詳情頁接入 `<ProductViewTracker product={product} />`。

## Files Changed

- `app/layout.tsx`
- `app/products/[slug]/page.tsx`
- `components/floating-side-toolbar.tsx`
- `components/product-view-tracker.tsx`
- `stores/recently-viewed-store.ts`
- `lib/types.ts`
- `doc/floating-side-toolbar-plan.md`
- `.ai-chat-logs/2026-07-05-floating-side-toolbar.md`
- `README.md`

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

## Documentation Follow-up

使用者要求：

1. 將計劃寫到 `doc/`。
2. 更新本次對話到 `.ai-chat-logs/`。
3. 檢查是否需要更新 `README.md`。

處理結果：

- 新增 `doc/floating-side-toolbar-plan.md`。
- 新增 `.ai-chat-logs/2026-07-05-floating-side-toolbar.md`。
- 判斷 README 需要更新，因為功能範圍、狀態管理、專案結構與驗收重點都應反映新增的右側工具列與瀏覽記錄 store。

## Current Status

專案目前已具備：

- momo 風格桌機右側工具列。
- 最近瀏覽商品持久化。
- 商品詳情頁自動記錄瀏覽商品。
- 最近瀏覽縮圖導回商品詳情頁。
- 購物車、結帳與 TOP 快捷入口。
- 對應計劃文件與 AI 對話紀錄。
