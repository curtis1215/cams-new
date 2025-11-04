# CAMS 重構專案 - Vue 3 前端示範站

純前端的 Vue 3 示範站，展示 CAMS 系統的監控儀表板、訂單管理和使用者管理功能。

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 啟動開發伺服器

```bash
npm run dev
```

開發伺服器將在 `http://localhost:5173` 啟動。

### 建構生產版本

```bash
npm run build
```

## 📦 技術棧

- **前端框架**: Vue 3.4+ (Composition API)
- **建構工具**: Vite 5.x
- **型別系統**: TypeScript 5.3+
- **路由管理**: Vue Router 4.x
- **狀態管理**: Pinia 2.x
- **UI 元件**: shadcn/vue + Radix Vue
- **樣式**: Tailwind CSS 3.4+
- **資料庫**: SQLite (sql.js WASM)
- **ORM**: Drizzle ORM 0.30+
- **測試**: Vitest + Playwright
- **程式碼品質**: ESLint + Prettier

## 📁 專案結構

```
src/
├── components/     # Vue 元件
│   ├── monitor/    # 監控相關元件
│   ├── orders/     # 訂單相關元件
│   ├── users/      # 使用者相關元件
│   └── ui/         # shadcn/vue UI 元件
├── views/          # 頁面視圖
├── stores/         # Pinia stores
├── db/             # 資料庫層（SQLite + Drizzle）
├── router/         # Vue Router 路由
├── types/          # TypeScript 型別定義
├── utils/          # 工具函數
└── assets/         # 靜態資源
```

## 🎯 功能特性

### ✅ 已完成（Phase 1-2）

- ✅ 完整專案設置（Vite + Vue 3 + TypeScript）
- ✅ SQLite 資料庫層（10 個資料表）
- ✅ Drizzle ORM Schema 定義
- ✅ IndexedDB 持久化
- ✅ Pinia Stores（alerts, orders, users）
- ✅ Vue Router 路由配置
- ✅ TypeScript 型別定義
- ✅ 示範資料（6 使用者、10 訂單、21 告警）
- ✅ ESLint + Prettier 配置
- ✅ Tailwind CSS 配置

### ⏳ 進行中（Phase 3-6）

- ⏳ 監控儀表板實作
- ⏳ 訂單管理實作
- ⏳ 使用者管理實作
- ⏳ shadcn/vue UI 元件
- ⏳ E2E 測試
- ⏳ 單元測試

## 📝 可用指令

| 指令 | 說明 |
|------|------|
| `npm run dev` | 啟動開發伺服器 |
| `npm run build` | 建構生產版本 |
| `npm run preview` | 預覽生產建構 |
| `npm run lint` | 執行 ESLint 檢查 |
| `npm run format` | 格式化程式碼 |
| `npm run type-check` | TypeScript 型別檢查 |
| `npm run test:unit` | 執行單元測試 |
| `npm run test:e2e` | 執行 E2E 測試 |

## 📖 文檔

完整的專案文檔位於 `specs/001-cams-rewrite-foundation/` 目錄：

- `spec.md` - 功能規格
- `plan.md` - 實作計畫
- `research.md` - 技術研究
- `data-model.md` - 資料模型
- `quickstart.md` - 快速開始指南
- `tasks.md` - 實作任務清單

## 🔧 開發注意事項

### 資料庫初始化

首次運行時，SQLite 資料庫會自動從 `public/data/*.json` 初始化並儲存到 IndexedDB。

### 離線功能

資料庫儲存在瀏覽器的 IndexedDB 中，支援離線使用。

### 瀏覽器支援

需要支援 WebAssembly 的現代瀏覽器：
- Chrome 57+
- Firefox 52+
- Safari 11+
- Edge 16+

## 📊 實作進度

| Phase | 進度 | 狀態 |
|-------|------|------|
| Phase 1: 專案設置 | 100% | ✅ 完成 |
| Phase 2: 基礎架構 | 85% | 🔄 進行中 |
| Phase 3: 監控儀表板 | 0% | ⏳ 待開始 |
| Phase 4: 訂單管理 | 0% | ⏳ 待開始 |
| Phase 5: 使用者管理 | 0% | ⏳ 待開始 |
| Phase 6: 整合品質 | 0% | ⏳ 待開始 |

**總進度**: 31/104 任務完成（30%）

## 📄 授權

本專案為示範專案，僅供學習參考。

---

**建立日期**: 2025-11-04  
**功能分支**: `001-cams-rewrite-foundation`
