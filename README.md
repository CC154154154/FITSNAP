# FITSNAP

FITSNAP 是使用 React、Vite 和 Express 製作的穿搭預覽與 AI 造型建議 app。

## 本機啟動

需要 Node.js 22.12 以上版本與 pnpm。

```bash
pnpm install
pnpm dev
```

開啟終端機顯示的本機網址。AI 造型建議需要在 `.env` 設定 `GEMINI_API_KEY`；天氣預報不需要金鑰。

## 部署到 Render

專案根目錄的 `render.yaml` 已設定 Render Blueprint。到 [Render Dashboard](https://dashboard.render.com/)，選擇 **New → Blueprint**，連結 GitHub 並選擇 FITSNAP repo。建立服務時，Render 會要求提供 `GEMINI_API_KEY`；請貼上 Google AI Studio 建立的 Gemini API key，不要放進 GitHub 或程式碼。

部署完成後，Render 會提供一個 `https://...onrender.com` 網址。可以開啟該網址確認首頁，並檢查 `https://你的網址/api/health` 是否回傳 `{"ok":true}`。免費方案閒置一段時間後可能進入休眠，初次載入會較慢。

## 資料儲存

此版本沒有使用雲端資料庫；衣櫃與偏好資料保存在每位使用者的瀏覽器中。換裝置或清除瀏覽器資料不會自動同步。
