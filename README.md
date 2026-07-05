# Momo Commerce v1

一個以 momo 類大型商城資訊架構為參考的電商前台練習專案。專案使用 **Next.js App Router、React、TypeScript、Tailwind CSS、Zustand** 實作，重點放在商品瀏覽、搜尋篩選、商品詳情與 mock 會員狀態，並保留後續串接真實服務的擴充空間。

> 面試官若想看設計與實作過程，請參考 [doc/](doc/) 與 [.ai-chat-logs/](.ai-chat-logs/)。

## 專案目標

- 建立一個可瀏覽、可搜尋、可進入商品詳情的 SSR 電商前台。
- 以繁體中文電商使用情境設計首頁、導購、商品卡與商品詳情頁。
- 使用 mock data 快速呈現完整前台流程，避免第一版被後端、金流與會員系統綁住。
- 透過文件記錄需求拆解、架構思考、實作取捨與後續演進方向。

## 功能範圍

- 首頁商城導購：分類列、商品圖片 carousel、熱門搜尋、多個商品推薦區。
- 商品列表：支援關鍵字搜尋與類別篩選，使用 URL query params 表達狀態。
- 商品詳情：商品圖片、價格、分類、摘要、特色、評分與評論。
- Mock 會員登入：使用 Zustand persist 保存 demo 使用者狀態。
- 右側快捷工具列：桌機版顯示最近瀏覽、購物車、結帳與 TOP。
- 最近瀏覽商品：商品詳情頁自動記錄，使用 Zustand persist 保存最近 5 筆。
- 查訂單與購物車入口：目前為前台流程占位頁，保留完整購物流程的擴充點。
- Responsive UI：桌面與手機版皆可瀏覽主要商城內容。

## 技術棧

- Framework: Next.js 13 App Router
- UI: React 18, Tailwind CSS
- Language: TypeScript
- State Management: Zustand
- Icons: lucide-react
- Data: local mock data

## 快速開始

```bash
npm install
npm run dev
```

開發伺服器預設啟動於：

```text
http://localhost:3000
```

常用指令：

```bash
npm run lint
npm run build
npm run start
```

## 專案結構

```text
app/
  page.tsx                 首頁
  products/page.tsx        商品列表與搜尋篩選
  products/[slug]/page.tsx 商品詳情
  login/page.tsx           Mock 登入
  orders/page.tsx          查訂單占位頁
  cart/page.tsx            購物車占位頁

components/
  top-bar.tsx              全站 Header、搜尋與會員入口
  home-product-carousel.tsx 首頁商品輪播
  home-sections.tsx        首頁分類、熱門搜尋、商品分區
  floating-side-toolbar.tsx 桌機右側快捷工具列與最近瀏覽
  product-view-tracker.tsx 商品詳情瀏覽紀錄追蹤
  product-*.tsx            商品卡、商品格線、圖片、特色、評論

lib/
  mock-data.ts             商品、分類、首頁區塊 mock data
  types.ts                 共用型別
  utils.ts                 格式化工具

stores/
  auth-store.ts            Mock 會員登入狀態
  recently-viewed-store.ts 最近瀏覽商品持久化狀態
  ui-store.ts              UI 狀態預留

doc/                       需求拆解、實作計劃與驗收紀錄
.ai-chat-logs/             AI 協作過程與對話紀錄
```

## 架構說明

### Rendering 與路由

專案採用 Next.js App Router。首頁、商品列表與商品詳情頁主要由 Server Components 讀取本地 mock data，商品詳情頁透過 `generateStaticParams()` 產生靜態商品路由，找不到商品時使用 `notFound()`。

商品列表的搜尋與分類使用 URL query params，例如：

```text
/products?q=耳機
/products?category=electronics
```

這樣做的好處是狀態可分享、可重新整理，也更接近真實電商搜尋頁的行為。

### Data Layer

目前資料集中在 `lib/mock-data.ts`，並以 `lib/types.ts` 定義 `Product`、`Category`、`Review`、`DealSection`、`ViewedProduct` 等型別。第一版刻意不建立過度抽象的 repository 或 API client，因為目前資料來源單純，直接 mock 更利於展示 UI 與流程。

未來若串接後端，可將 `mock-data.ts` 替換為 API fetch layer，頁面與 components 仍可沿用既有型別與資料形狀。

### State Management

全站會員狀態使用 Zustand，`auth-store.ts` 透過 persist middleware 將 demo user 存在瀏覽器端。這讓 Top bar 與登入頁能共享狀態，同時避免在 mock 階段引入完整 auth provider。

最近瀏覽商品也使用 Zustand persist，`recently-viewed-store.ts` 將商品詳情頁瀏覽過的商品保存為最小資料形狀，最多保留 5 筆，供桌機右側工具列顯示。

購物車目前尚未管理 item 狀態，只保留入口與商品詳情頁 CTA，避免第一版同時處理庫存、優惠、結帳、金流等高耦合流程。

### UI 組件切分

UI 以可重用但不過度泛化為原則：

- `TopBar` 處理全站導覽、搜尋與會員入口。
- `FloatingSideToolbar` 處理桌機右側瀏覽記錄、購物車、結帳與 TOP 快捷入口。
- `ProductViewTracker` 在商品詳情頁寫入最近瀏覽紀錄。
- `HomeProductCarousel` 處理首頁主視覺商品輪播。
- `ProductGrid` / `ProductCard` 處理商品列表呈現。
- `ProductImageGallery`、`ProductFeatures`、`ProductReviews` 組成商品詳情頁。

首頁參考大型商城的導購結構，但沒有複製 momo 官方素材、文案或商標；視覺上保留紅色品牌感、商品導向與適中的資訊密度。

## Tradeoffs

- 使用 mock data 而非真實 API：能快速展示完整前台體驗，但尚未涵蓋 loading、error、pagination、server cache 與資料一致性問題。
- 使用 Zustand 做 mock auth：足以展示登入狀態切換，但不包含 token、session refresh、權限與資安處理。
- 商品列表使用 query params 篩選：簡潔、可分享，適合目前資料量；大量商品時需改為後端搜尋、排序與分頁。
- Carousel 手寫互動而非導入套件：功能可控、依賴少，但若未來需要自動播放、手勢、無障礙細節與複雜動畫，可能改用成熟 carousel library。
- 最近瀏覽只存瀏覽器端 localStorage：適合 mock 前台展示，但不支援跨裝置、會員同步或後端推薦分析。
- 購物車與訂單先做入口占位：讓導覽流程完整，但實際購物流程仍需後續補上 cart store、checkout、order model 與 API。
- 遠端圖片使用 Unsplash mock images：方便展示商品視覺，但正式環境需要圖片 CDN、授權控管、尺寸策略與 fallback。

## 驗收方式

自動檢查：

```bash
npm run lint
npm run build
```

手動驗收重點：

- 首頁可看到分類列、商品 carousel、熱門搜尋與推薦商品區。
- 搜尋會導向 `/products?q=...` 並正確篩選。
- 類別會導向 `/products?category=...` 並正確篩選。
- 商品卡可進入 `/products/[slug]`。
- 商品詳情頁可看到圖片、價格、特色、評分與評論。
- 商品詳情頁瀏覽後，桌機右側工具列會顯示最近瀏覽商品。
- 最近瀏覽最多保留 5 筆，重整後仍存在，重複商品會移到最上方。
- 右側工具列的購物車與結帳入口會導向 `/cart`，TOP 可回到頁首。
- 手機版不顯示右側工具列，避免遮擋主要內容。
- Mock 登入後 Header 會員狀態會更新。
- `/orders` 與 `/cart` 可作為後續流程入口。
- Desktop 與 mobile 版面不重疊、不溢出。

## 後續演進方向

- 串接真實商品 API，加入 loading、error、empty state、pagination 與排序。
- 實作購物車 store，支援加入商品、數量調整、刪除、金額小計與持久化。
- 補上 checkout flow、訂單模型、付款狀態與訂單查詢。
- 導入正式會員系統，處理登入、登出、session、權限與使用者資料。
- 建立商品收藏、折價券、追蹤清單等會員功能。
- 加入測試：component tests、route tests、重要使用者流程的 e2e tests。
- 優化效能：圖片尺寸策略、server cache、bundle 分析、首頁 critical rendering path。
- 強化可近用性：鍵盤操作、焦點狀態、ARIA 標籤、表單錯誤提示。

## 文件與 AI 協作紀錄

- [doc/](doc/)：包含各階段需求拆解、實作計劃、驗收方式與 implementation status，適合快速了解每次改動的背景與決策。
- [.ai-chat-logs/](.ai-chat-logs/)：保留 AI 協作過程與對話紀錄，面試時可用來查看需求如何被拆解、討論與落地。
