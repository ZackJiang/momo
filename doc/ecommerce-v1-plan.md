# Next.js 電商網站 v1 實作計劃

## Summary

從空專案建立一個 SSR 電商前台，使用 **React + Next.js App Router + Zustand + Tailwind CSS**。第一版聚焦瀏覽體驗：首頁、Top bar、搜尋、商品類別、產品列表、產品細節、商品圖片、特色與評價。

資料來源採 **Mock 資料**；登入採 **Mock 登入狀態**；購物車第一版只做 Top bar 入口與數量顯示，不實作完整購物流程。

## Key Changes

- 建立 Next.js 專案結構，使用 App Router：
  - `/` 首頁
  - `/products` 商品列表，支援搜尋與類別篩選
  - `/products/[slug]` 商品細節頁
  - `/login` Mock 登入頁
  - `/orders` Mock 查訂單頁
  - `/cart` 購物車入口占位頁

- 建立核心 Mock 資料模型：
  - `Product`: id, slug, name, category, price, images, summary, features, rating, reviewCount, reviews
  - `Category`: id, name, slug
  - `Review`: id, author, rating, content, createdAt
  - `MockUser`: id, name, email

- SSR 實作方式：
  - 首頁、商品列表、商品細節由 Server Components 讀取 mock product data
  - 搜尋與類別篩選透過 URL query params，例如 `/products?q=phone&category=electronics`
  - 商品細節使用 slug 查找資料，找不到時回傳 `notFound()`

- Zustand 狀態：
  - `useAuthStore`: mock login/logout、current user
  - `useUiStore`: mobile category menu 等 UI 狀態預留
  - 購物車暫不實作 item 管理，只在 Top bar 保留入口與預設數字顯示

- UI 組件：
  - `TopBar`: 登入狀態、查訂單、購物車按鈕
  - `SearchBar`: 關鍵字搜尋並導向商品列表
  - `CategoryNav`: 商品類別導覽
  - `ProductGrid` / `ProductCard`: 商品列表
  - `ProductImageGallery`: 商品圖片切換
  - `ProductFeatures`: 商品特色
  - `ProductReviews`: 評價摘要與評論列表

## UI / UX Direction

- 整體風格採現代電商前台：乾淨、資訊密度適中、商品優先。
- 首頁第一屏直接呈現搜尋、類別與精選商品，不做純行銷 landing page。
- Top bar 在桌面版完整顯示登入、查訂單、購物車；手機版收斂但保留主要操作。
- 商品列表支援空狀態，例如搜尋不到商品時顯示友善提示與返回全部商品操作。
- 商品細節頁清楚呈現圖片、價格、特色、評分與評論。

## Test Plan

- 基礎檢查：
  - `npm run lint`
  - `npm run build`

- 手動驗收情境：
  - 首頁可看到 Top bar、搜尋、類別、商品列表。
  - 搜尋商品後 URL 更新，列表正確篩選。
  - 點選類別後只顯示該類別商品。
  - 點選商品卡可進入 `/products/[slug]`。
  - 商品細節頁顯示圖片、特色、評分與評論。
  - Mock 登入後 Top bar 顯示使用者狀態。
  - 查訂單與購物車入口可進入占位頁。
  - 手機與桌面版版面不重疊、不破版。

## Assumptions

- 專案目前是空目錄，會從零建立 Next.js 應用。
- 第一版不串接正式後端、不做金流、不做完整購物車與結帳。
- 商品圖片先使用遠端 mock images。
- 語系以繁體中文為主。
- Tailwind CSS 使用預設設計 token，再補少量品牌色與 layout utility。

## Implementation Status

- 已建立 Next.js 13 App Router 專案。
- 已完成首頁、商品列表、商品細節、Mock 登入、查訂單與購物車入口頁。
- 已完成 mock 商品、分類、評價與 mock user 資料。
- 已完成 Zustand mock auth store。
- 已完成 Tailwind CSS 基礎視覺與響應式版面。
- 已通過 `npm run lint`。
- 已通過 `npm run build`。
