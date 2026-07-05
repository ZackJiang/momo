# 首頁改版計劃：參考 momo Layout 的現代商城首頁

## Summary

將首頁從「品牌型商品展示頁」調整為「商城導購型首頁」，參考 momo 官方首頁的資訊架構：頂部服務列、主搜尋列、分類導購、活動 banner、會員/購物車快捷入口、熱門搜尋與多個商品推薦區。

視覺方向保留目前專案的乾淨現代風，不 1:1 複製 momo 官方首頁的高密度廣告視覺。

## Key Changes

- 重構首頁首屏：
  - 首屏上方為水平可滑動商品分類列。
  - 主區塊為主要活動 banner 與次要活動入口。
  - 右側為會員、查訂單、追蹤清單、折價券、購物車、結帳等快捷入口。

- 調整 Header：
  - 將搜尋列提升為 header 的主要功能。
  - 增加 momo 風格的服務入口列，例如 APP下載、會員中心、查訂單、折價券、購物車。
  - 保留現有 mock 登入/登出狀態切換邏輯。

- 增加導購內容：
  - 新增「猜你想搜 / 熱門搜尋」。
  - 新增「限時優惠」、「今日強檔」、「熱銷推薦」商品分區。
  - 保留原本「精選商品」，但下移成首頁內容流的一部分。

- 調整視覺密度：
  - 延續紅色品牌主色，讓頁面更接近 momo / 大型商城印象。
  - 增加資訊量，但維持卡片與區塊清楚可掃描。

## Public Interfaces / Types

- 在 `lib/types.ts` 增加首頁用型別：
  - `PromoBanner`
  - `QuickLink`
  - `DealSection`

- 在 `lib/mock-data.ts` 增加首頁 mock data：
  - `hotSearches`
  - `promoBanners`
  - `quickLinks`
  - `dealSections`
  - `getProductsByIds()`

- 新增首頁專用 component：
  - `HomeCategoryRail`
  - `HomeQuickPanel`
  - `PromoBannerCard`
  - `HotSearchLinks`
  - `ProductSection`

## Implementation Plan

- 更新 `components/top-bar.tsx`：
  - 改為上下兩層 header。
  - 第一層顯示服務/會員連結。
  - 第二層顯示 logo、主搜尋列、會員中心、查訂單、折價券、APP、購物車與結帳入口。

- 更新 `app/page.tsx`：
  - 移除原本的大 hero 標語式版面。
  - 改成「水平分類列 + banner/快捷入口」商城 layout。
  - 接上熱門搜尋、活動 banner、快捷入口與多個推薦商品區。

- 補首頁資料：
  - 使用現有 mock products 分配到不同推薦區。
  - 不新增真實 API，也不串接 momo 官方資料。

- 響應式設計：
  - Desktop 使用水平分類列與 banner/快捷入口雙欄 layout。
  - Tablet / mobile 依序堆疊分類、banner、快捷入口與商品分區。
  - 分類列維持水平滑動，會員服務入口保留可掃描性，不讓文字重疊或溢出。

## Test Plan

- 基礎檢查：
  - `npm run lint`
  - `npm run build`

- 手動驗收情境：
  - 首頁可看到兩層式 header 與主搜尋列。
  - 搜尋仍可導向 `/products?q=...`。
  - 分類仍可導向 `/products?category=...`。
  - 登入/登出狀態下 header 顯示正常。
  - 快捷入口可導向現有路由，例如 `/login`、`/orders`、`/cart`、`/products`。
  - 商品卡可正常進入商品詳情頁。
  - Desktop/mobile 版面不重疊、不破版。

## Assumptions

- 這次只做前端首頁與 mock data 改版，不串接真實 momo API。
- 不 1:1 複製 momo 官方 UI、圖片、文案或商標素材，只參考 layout 與導購結構。
- 品牌名稱維持 `Momo Commerce`。
- 缺少正式折價券、追蹤清單、結帳頁時，相關入口先導向現有頁面。
- 現有商品資料量不足時，允許重複使用 mock products 分配到不同推薦區。

## Implementation Status

- 已完成兩層式 `TopBar` 與 header 搜尋列。
- 已完成首頁水平分類列與商城首屏 layout。
- 已完成活動 banner、會員/購物快捷入口。
- 已完成熱門搜尋與多個商品推薦區。
- 已完成首頁用 mock data 與型別。
- 已通過 `npm run lint`。
- 已通過 `npm run build`。
- 開發伺服器可用網址：`http://localhost:3001`。
