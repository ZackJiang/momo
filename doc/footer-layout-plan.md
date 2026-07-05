# Footer 加入 Layout 實作計劃

## Summary

在現有 Next.js `RootLayout` 中加入全站共用 Footer，延續目前 momo 風格首頁導購 layout。Footer 參考 momo 官方首頁的服務導覽、會員入口、購物車/結帳與深色頁尾區塊結構，但不複製 momo 官方商標、圖片、完整文案或法務內容。

目標是讓首頁、商品頁、購物車、訂單、登入頁都有一致的頁尾導覽與信任訊息，補足商城型網站的完整 layout。

## Key Changes

- 新增 `components/footer.tsx`，作為全站共用 server component。
- 更新 `app/layout.tsx`，在 `{children}` 後加入 `<Footer />`。
- Footer 採上下兩段：
  - 上半部深藍底資訊區，包含服務亮點、品牌簡介與多欄導覽。
  - 下半部白底版權與 mock demo 說明。
- Footer 連結先導向現有路由：
  - 首頁 `/`
  - 商品列表 `/products`
  - 會員/登入 `/login`
  - 訂單 `/orders`
  - 購物車與結帳 `/cart`

## Implementation Details

- 使用既有 Tailwind CSS 與 `.container-page`，不新增第三方套件。
- 使用 `lucide-react` 圖示呈現安心購物、快速配送、彈性付款、客服協助等信任訊息。
- 桌機版使用多欄導覽；手機版改為單欄或兩欄堆疊，避免文字重疊與水平溢出。
- 未實作的新頁面入口先導向相近既有頁面，例如折價券、登記活動、APP 下載先導向 `/products`。
- Footer 內容為 mock 示意，不宣稱真實 momo 官方服務條款或客服資訊。

## Test Plan

- 基礎檢查：
  - `npm run lint`
  - `npm run build`

- 手動驗收情境：
  - 首頁、商品列表、商品詳情、購物車、訂單、登入頁底部都顯示 Footer。
  - Footer 不與頁面內容產生不自然重疊或過大空白。
  - 手機、平板、桌機寬度下導覽欄位正常換行。
  - Footer 連結可正常導向現有路由。
  - 深色區塊文字對比足夠，hover 狀態清楚。

## Assumptions

- 本次只加入前端靜態 Footer，不新增正式客服、法務、退換貨頁面。
- 品牌名稱維持 `Momo Commerce`。
- 若之後新增正式 CMS、客服或法務頁面，再將 Footer 連結改成真實頁面。
- 目前 `app/page.tsx` 有既有未提交變更，本次 Footer 實作不碰首頁內容。

## Implementation Status

- 已新增 `components/footer.tsx`。
- 已在 `app/layout.tsx` 掛入全站 Footer。
- 已完成深藍服務資訊區、多欄頁尾導覽與白底版權區。
- 已通過 `npm run lint`。
- 已通過 `npm run build`。
