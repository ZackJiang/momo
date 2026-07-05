# AI Chat Log: momo Layout 首頁改版

Date: 2026-07-05
Project: `/Users/zackjiang/Project/momo`

## Original Request

使用者要求分析目前首頁 `app/page.tsx` 與 momo 官方首頁 `https://www.momoshop.com.tw/main/Main.jsp` 的 UI 差異，並判斷是否應參考 momo 的 layout。

分析後結論：

- 目前首頁偏現代品牌型商品展示頁。
- momo 官方首頁偏大型商城導購頁。
- 建議參考 momo 的資訊架構，例如 header、搜尋、會員/購物車入口、活動導流、熱門搜尋與商品推薦區。
- 不建議 1:1 複製 momo 的高密度廣告視覺，應保留現有清爽現代風。

## Planning Summary

使用者要求建立開發計劃。

產出的計劃包含：

- 將首頁改為商城導購型首頁。
- Header 改為兩層式結構，並將搜尋列提升為主要功能。
- 增加 momo 風格服務入口：APP下載、會員中心、查訂單、折價券、購物車、結帳。
- 新增首頁導購內容：熱門搜尋、活動 banner、快捷入口、限時優惠、今日強檔、熱銷推薦。
- 使用 mock data，不串接 momo 官方 API。
- 將計劃寫入 `doc/homepage-momo-layout-plan.md`。

## Implementation Summary

使用者要求實作該計劃。

主要完成內容：

- `components/top-bar.tsx`
  - 改為上下兩層 header。
  - 第一層放服務/會員連結。
  - 第二層放 logo、搜尋列、會員中心、查訂單、折價券、APP、購物車、結帳與登入狀態。

- `app/page.tsx`
  - 移除原本大 hero 標語式版面。
  - 改為商城首頁導購結構。
  - 加入水平分類列、活動 banner、會員/購物快捷入口、熱門搜尋與多個商品推薦區。

- `components/home-sections.tsx`
  - 新增首頁專用元件：
    - `HomeCategoryRail`
    - `HomeQuickPanel`
    - `PromoBannerCard`
    - `HotSearchLinks`
    - `ProductSection`

- `lib/mock-data.ts`
  - 新增首頁 mock data：
    - `hotSearches`
    - `promoBanners`
    - `quickLinks`
    - `dealSections`
    - `getProductsByIds()`

- `lib/types.ts`
  - 新增首頁型別：
    - `PromoBanner`
    - `QuickLink`
    - `DealSection`

## Follow-up UI Correction

使用者指出 momo 官網分類是水平且可滑動，而當時第一版實作是左側垂直分類。

已修正：

- 將 `HomeCategorySidebar` 改為 `HomeCategoryRail`。
- 分類改成首屏上方的水平可滑動 rail。
- 首頁主區塊改為 banner + 快捷入口雙欄 layout。
- 同步更新 `doc/homepage-momo-layout-plan.md`，移除「左側分類 / 三欄分類 layout」描述。

## Dev Server Fix

實作後曾遇到瀏覽器錯誤：

```txt
GET http://localhost:3001/_next/static/chunks/main-app.js?v=1783241036485 net::ERR_ABORTED 404 (Not Found)
```

確認原因：

- dev server 首頁已輸出新的 chunk 版本。
- 瀏覽器仍在請求舊的 `main-app.js?v=1783241036485`。
- 同時 `.next` dev cache 曾因熱更新期間的舊 import 錯誤留下不一致狀態。

處理方式：

- 停掉舊 dev server。
- 確認 `.next` 被 `.gitignore` 忽略且未被 git 追蹤。
- 清除 `.next` 快取。
- 重新啟動 dev server。
- 驗證新的 `main-app.js` chunk 回 `200 OK`。

目前 dev server：

- `http://localhost:3001`

## Documentation Added

已新增：

- `doc/homepage-momo-layout-plan.md`

內容包含：

- Summary
- Key Changes
- Public Interfaces / Types
- Implementation Plan
- Test Plan
- Assumptions
- Implementation Status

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

結果：

- Compiled successfully
- Linting and type checking passed
- Static pages generated successfully

已確認：

- `http://localhost:3001` 回 `200 OK`
- 新的 `/_next/static/chunks/main-app.js?...` 回 `200 OK`

## Current Status

首頁已完成 momo layout 方向改版：

- 兩層式 header
- Header 主搜尋列
- 水平可滑動分類列
- 活動 banner
- 會員/購物快捷入口
- 熱門搜尋
- 限時優惠、今日強檔、熱銷推薦、精選商品分區
- 對應開發計劃文件
- 本次 AI 對話紀錄

## Suggested Next Steps

- 增加更多 mock 分類，讓水平分類列更接近 momo 的滑動密度。
- 將折價券、追蹤清單、結帳入口補成正式頁面。
- 用 Playwright 補 desktop/mobile 視覺回歸與導覽測試。
- 若要更接近 momo，可新增限時倒數、活動 tab、品牌館與排行榜模組。
