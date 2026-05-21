# PhotoColor — RAW 照片編輯器

基於 Node.js + React 的網頁應用程式，提供類似 Adobe Lightroom 的 RAW 照片調色與 JPG 轉換功能。

## 功能特色

- **RAW 檔案解析**：支援 Canon CR2/CR3 與 Sony ARW 格式
- **基礎調色**：白平衡、曝光、對比度、亮部/陰影、清晰度、飽和度等
- **色調曲線**：RGB 複合與個別通道三次樣條插值曲線編輯
- **HSL 調整**：8 個色相通道獨立色相/飽和度/明度調整
- **JPG 匯出**：品質設定、自訂解析度、sRGB/Adobe RGB 色彩空間
- **即時預覽**：Web Worker 加速運算，500ms 內更新預覽
- **直方圖**：亮度與 RGB 色彩分佈即時顯示
- **操作歷史**：50 步 Undo/Redo，非破壞性編輯

## 技術架構

| 層級 | 技術 |
|------|------|
| 前端框架 | React 18 + TypeScript |
| 建置工具 | Vite |
| 狀態管理 | Zustand |
| 後端框架 | Express.js + TypeScript |
| RAW 解碼 | LibRaw (node-libraw) |
| 影像輸出 | Sharp |
| 前端運算 | Web Worker + Canvas API |
| 程式碼品質 | ESLint + Prettier |

## 快速開始

### 前置需求

- Node.js 18+
- npm 9+

### 安裝

```bash
# 安裝前端依賴
npm install

# 安裝後端依賴
cd server && npm install
```

### 開發

```bash
# 同時啟動前端與後端開發伺服器
npm run dev

# 僅啟動前端
npm run dev:client

# 僅啟動後端
npm run dev:server
```

前端預設運行於 `http://localhost:5173`，後端 API 運行於 `http://localhost:3001`。

### 建置

```bash
# 建置前後端
npm run build

# 啟動生產環境
npm start
```

### 程式碼品質

```bash
# ESLint 檢查
npm run lint

# 自動修復
npm run lint:fix

# Prettier 格式化
npm run format

# 格式檢查
npm run format:check
```

## 專案結構

```
photocolor/
├── src/                    # 前端原始碼
│   ├── components/         # React 元件
│   ├── workers/            # Web Worker
│   ├── store/              # Zustand 狀態管理
│   ├── services/           # API 呼叫服務
│   ├── utils/              # 工具函式
│   └── types/              # TypeScript 型別定義
├── server/                 # 後端原始碼
│   └── src/
│       ├── routes/         # API 路由
│       ├── services/       # 業務邏輯服務
│       ├── middleware/     # 中介層
│       └── utils/          # 工具函式
├── DOC/                    # 階段性開發文件
├── public/                 # 靜態資源
└── .kiro/specs/            # 功能規格文件
```

## 開發階段

| 階段 | 功能 | 狀態 |
|------|------|------|
| 第一階段 | RAW 解析、基礎調色、JPG 匯出 | 進行中 |
| 第二階段 | 色調曲線、HSL 調整、預覽功能 | 未開始 |
| 第三階段 | 批次處理、預設管理、鏡頭校正 | 未開始 |

## 授權

ISC
