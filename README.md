# FITSNAP

FITSNAP 是使用 React、Vite 和 Express 製作的穿搭預覽與 AI 造型建議 app。

## 本機啟動

需要 Node.js 22.12 以上版本與 pnpm。

```bash
pnpm install
pnpm dev
```

開啟終端機顯示的本機網址。AI 造型建議需要在 `.env` 設定 `GEMINI_API_KEY`；天氣預報不需要金鑰。

## 部署到 Vercel

1. 到 [Vercel New Project](https://vercel.com/new)，使用 GitHub 登入並匯入 `CC154154154/FITSNAP`。
2. 在專案的 **Environment Variables** 新增 `GEMINI_API_KEY`，值填 Google AI Studio 建立的 Gemini API key。金鑰只放在 Vercel，不要提交到 GitHub 或寫進程式碼。
3. 保留預設 Node.js 設定並按 **Deploy**。之後推送到 GitHub 的新提交會觸發 Vercel 部署。

部署完成後，Vercel 會提供一個 `https://...vercel.app` 網址。開啟首頁，再檢查 `https://你的網址/api/health` 是否回傳 `{"ok":true}`。

## 資料儲存

此版本沒有使用雲端資料庫；衣櫃與偏好資料保存在每位使用者的瀏覽器中。換裝置或清除瀏覽器資料不會自動同步。
