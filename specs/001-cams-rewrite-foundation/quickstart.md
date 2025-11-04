# 快速開始指南：CAMS 重構專案

**日期**：2025-11-04
**目的**：提供開發者快速設置和啟動專案的逐步指南

## 概述

本指南將協助您在 10 分鐘內完成 CAMS 重構專案的環境設置、依賴安裝和本地開發伺服器啟動。

## 前置需求

### 必要軟體

- **Node.js**: >= 18.0.0（建議使用 20.x LTS）
- **npm**: >= 9.0.0 或 **pnpm**: >= 8.0.0（推薦使用 pnpm）
- **Git**: 最新穩定版本

### 瀏覽器需求

開發和測試時建議使用以下瀏覽器：
- Google Chrome >= 57
- Mozilla Firefox >= 52
- Safari >= 11
- Microsoft Edge >= 16

確保瀏覽器支援 WebAssembly。

### 編輯器建議

推薦使用以下編輯器以獲得最佳開發體驗：
- **Visual Studio Code**（推薦）
  - 必裝擴充套件：
    - Volar（Vue 3 支援）
    - TypeScript Vue Plugin
    - ESLint
    - Prettier
    - Tailwind CSS IntelliSense

---

## 快速安裝

### 步驟 1：複製專案

```bash
git clone <repository-url> cams-new
cd cams-new
```

### 步驟 2：切換到功能分支

```bash
git checkout 001-cams-rewrite-foundation
```

### 步驟 3：安裝依賴

使用 pnpm（推薦）：
```bash
pnpm install
```

使用 npm：
```bash
npm install
```

### 步驟 4：啟動開發伺服器

```bash
pnpm dev
```

或使用 npm：
```bash
npm run dev
```

開發伺服器將在 `http://localhost:5173` 啟動。

### 步驟 5：開啟瀏覽器

在瀏覽器中開啟 `http://localhost:5173`，您應該會看到 CAMS 監控儀表板頁面。

---

## 專案結構導覽

```
cams-new/
├── src/                    # 原始碼目錄
│   ├── components/         # Vue 元件
│   │   ├── monitor/        # 監控相關元件
│   │   ├── orders/         # 訂單相關元件
│   │   ├── users/          # 使用者相關元件
│   │   └── ui/             # shadcn/vue UI 元件
│   ├── views/              # 頁面視圖
│   ├── stores/             # Pinia stores
│   ├── db/                 # 資料庫層（SQLite + Drizzle ORM）
│   ├── router/             # Vue Router 路由定義
│   ├── types/              # TypeScript 型別定義
│   ├── utils/              # 工具函數
│   ├── App.vue             # 根元件
│   └── main.ts             # 應用程式進入點
├── tests/                  # 測試目錄
│   ├── e2e/                # E2E 測試（Playwright）
│   └── unit/               # 單元測試（Vitest）
├── public/                 # 靜態資源
│   └── data/               # 原始 mock JSON 檔案
├── specs/                  # 功能規格文檔
│   └── 001-cams-rewrite-foundation/
│       ├── spec.md         # 功能規格
│       ├── plan.md         # 實作計畫
│       ├── research.md     # 技術研究
│       ├── data-model.md   # 資料模型
│       └── quickstart.md   # 本文檔
├── package.json            # 專案依賴
├── vite.config.ts          # Vite 配置
├── tsconfig.json           # TypeScript 配置
└── tailwind.config.js      # Tailwind CSS 配置
```

---

## 主要依賴說明

### 核心框架

| 套件 | 版本 | 用途 |
|------|------|------|
| vue | ^3.4.0 | Vue 3 前端框架 |
| vite | ^5.0.0 | 快速建構工具 |
| typescript | ^5.3.0 | TypeScript 支援 |

### 路由與狀態管理

| 套件 | 版本 | 用途 |
|------|------|------|
| vue-router | ^4.2.0 | 頁面路由管理 |
| pinia | ^2.1.0 | 狀態管理 |

### UI 元件庫

| 套件 | 版本 | 用途 |
|------|------|------|
| @radix-vue/vue | ^1.4.0 | 無障礙 UI 元件基礎 |
| tailwindcss | ^3.4.0 | 工具優先 CSS 框架 |
| class-variance-authority | ^0.7.0 | 元件變體管理 |

### 資料庫與 ORM

| 套件 | 版本 | 用途 |
|------|------|------|
| sql.js | ^1.10.0 | SQLite WebAssembly |
| drizzle-orm | ^0.30.0 | 輕量級 TypeScript ORM |

### 測試工具

| 套件 | 版本 | 用途 |
|------|------|------|
| vitest | ^1.2.0 | 單元測試框架 |
| @playwright/test | ^1.41.0 | E2E 測試框架 |

### 開發工具

| 套件 | 版本 | 用途 |
|------|------|------|
| eslint | ^8.56.0 | JavaScript/TypeScript 程式碼檢查 |
| prettier | ^3.2.0 | 程式碼格式化 |

---

## 可用的 npm 腳本

| 命令 | 說明 |
|------|------|
| `pnpm dev` | 啟動開發伺服器（熱模組替換） |
| `pnpm build` | 建構生產版本到 `dist/` 目錄 |
| `pnpm preview` | 預覽生產建構結果 |
| `pnpm lint` | 執行 ESLint 程式碼檢查 |
| `pnpm format` | 執行 Prettier 格式化程式碼 |
| `pnpm type-check` | 執行 TypeScript 型別檢查 |
| `pnpm test:unit` | 執行 Vitest 單元測試 |
| `pnpm test:e2e` | 執行 Playwright E2E 測試 |
| `pnpm db:seed` | 執行資料庫種子腳本（初始化示範資料） |

---

## 開發流程

### 1. 功能開發

1. 確保在正確的功能分支上（`001-cams-rewrite-foundation`）
2. 建立或修改元件（`src/components/`）
3. 更新或建立 Pinia store（`src/stores/`）
4. 定義路由（`src/router/index.ts`）
5. 執行開發伺服器測試功能

### 2. 資料庫操作

#### 初始化資料庫

首次執行應用程式時，SQLite 資料庫會自動初始化並載入示範資料。資料來源：
- `public/data/users.json`
- `public/data/orders.json`
- `public/data/alerts.json`

#### 手動重新初始化

如需重新初始化資料庫：

```bash
# 刪除 IndexedDB 中的資料庫（在瀏覽器開發者工具中）
# Application > IndexedDB > CAMS_Storage > 刪除

# 重新整理頁面即可自動重新初始化
```

#### 檢視資料庫內容

在瀏覽器開發者工具中：
1. 開啟 `Application` 標籤
2. 選擇 `IndexedDB` > `CAMS_Storage` > `databases`
3. 查看 `cams-db` 的二進位資料

### 3. 撰寫測試

#### 單元測試範例（Vitest）

```typescript
// tests/unit/stores/alerts.spec.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import { useAlertsStore } from '@/stores/alerts';

describe('AlertsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('should fetch all alerts', async () => {
    const store = useAlertsStore();
    await store.fetchAllAlerts();
    expect(store.heightAlerts.length).toBeGreaterThan(0);
  });
});
```

執行測試：
```bash
pnpm test:unit
```

#### E2E 測試範例（Playwright）

```typescript
// tests/e2e/monitor.spec.ts
import { test, expect } from '@playwright/test';

test('應該顯示監控儀表板', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  // 檢查頁面標題
  await expect(page).toHaveTitle(/CAMS 監控/);

  // 檢查告警卡片
  await expect(page.locator('text=區塊鏈高度告警')).toBeVisible();
  await expect(page.locator('text=提現告警')).toBeVisible();
});
```

執行測試：
```bash
pnpm test:e2e
```

### 4. 程式碼品質檢查

提交前執行：

```bash
# 型別檢查
pnpm type-check

# 程式碼檢查
pnpm lint

# 格式化程式碼
pnpm format

# 執行所有測試
pnpm test:unit
pnpm test:e2e
```

---

## 常見問題

### Q1：開發伺服器啟動失敗

**問題**：執行 `pnpm dev` 時出現錯誤

**解決方案**：
1. 確認 Node.js 版本 >= 18.0.0
2. 刪除 `node_modules/` 和 `pnpm-lock.yaml`
3. 重新執行 `pnpm install`
4. 檢查 5173 埠是否被佔用

### Q2：SQLite 初始化失敗

**問題**：頁面顯示「資料庫初始化失敗」錯誤

**解決方案**：
1. 檢查瀏覽器是否支援 WebAssembly
2. 確認 `public/data/*.json` 檔案存在
3. 開啟瀏覽器開發者工具查看詳細錯誤訊息
4. 清除瀏覽器快取和 IndexedDB

### Q3：shadcn/vue 元件樣式未正確顯示

**問題**：UI 元件樣式異常

**解決方案**：
1. 確認 Tailwind CSS 配置正確
2. 檢查 `src/assets/styles/global.css` 是否正確匯入
3. 執行 `pnpm build` 重新建構

### Q4：Pinia store 資料未更新

**問題**：頁面資料不即時更新

**解決方案**：
1. 檢查 store 的 `actions` 是否正確呼叫
2. 確認 `computed` 或 `watch` 使用正確
3. 使用 Vue Devtools 檢查 store 狀態

### Q5：測試執行失敗

**問題**：執行 `pnpm test:unit` 或 `pnpm test:e2e` 時失敗

**解決方案**：
- **單元測試**：確認 Vitest 配置正確，檢查測試檔案路徑
- **E2E 測試**：確認 Playwright 瀏覽器已安裝（`pnpm exec playwright install`）

---

## 效能最佳化建議

### 開發階段

1. **使用 Vite HMR**：修改程式碼後自動熱更新，無需重新整理
2. **Vue Devtools**：安裝 Vue 3 Devtools 擴充套件，方便除錯
3. **TypeScript 嚴格模式**：啟用 `strict: true` 以提早發現型別錯誤
4. **ESLint 自動修復**：使用 `pnpm lint --fix` 自動修復簡單問題

### 生產階段

1. **程式碼分割**：Vite 自動進行程式碼分割，確保首次載入快速
2. **Tree Shaking**：未使用的程式碼會在建構時自動移除
3. **資產壓縮**：建構時自動壓縮 JavaScript、CSS 和圖片
4. **CDN 部署**：建構後的 `dist/` 目錄可直接部署到 CDN

---

## 部署指南

### 建構生產版本

```bash
pnpm build
```

建構完成後，所有檔案會產生在 `dist/` 目錄。

### 預覽生產建構

```bash
pnpm preview
```

### 部署到靜態主機

CAMS 重構專案是純前端 SPA，可部署到任何靜態主機：

- **Vercel**：連接 Git 倉庫自動部署
- **Netlify**：拖放 `dist/` 目錄或連接 Git
- **GitHub Pages**：使用 GitHub Actions 自動部署
- **Cloudflare Pages**：快速全球 CDN 部署

部署配置範例（Vercel）：
```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

---

## 進階主題

### 新增 shadcn/vue 元件

shadcn/vue 元件是可複製到專案中的，新增方式：

1. 前往 [shadcn/vue 官網](https://www.shadcn-vue.com/)
2. 選擇需要的元件
3. 複製元件程式碼到 `src/components/ui/`
4. 在業務元件中匯入使用

範例：
```vue
<script setup lang="ts">
import { Button } from '@/components/ui/button';
</script>

<template>
  <Button variant="default">點擊我</Button>
</template>
```

### 自訂 Tailwind 主題

編輯 `tailwind.config.js`：

```javascript
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3B82F6',
          dark: '#1E40AF',
        },
      },
    },
  },
};
```

### 新增 Pinia Store

建立新的 store（範例：`src/stores/settings.ts`）：

```typescript
import { defineStore } from 'pinia';

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    theme: 'light' as 'light' | 'dark',
    language: 'zh-TW',
  }),
  actions: {
    setTheme(theme: 'light' | 'dark') {
      this.theme = theme;
    },
  },
});
```

---

## 支援與資源

### 官方文檔

- [Vue 3 官方文檔](https://vuejs.org/)
- [Vite 官方文檔](https://vitejs.dev/)
- [Pinia 官方文檔](https://pinia.vuejs.org/)
- [shadcn/vue 官方文檔](https://www.shadcn-vue.com/)
- [Drizzle ORM 官方文檔](https://orm.drizzle.team/)
- [sql.js 官方文檔](https://sql.js.org/)

### 社群資源

- [Vue 3 Discord](https://discord.com/invite/vue)
- [Vite Discord](https://chat.vitejs.dev/)
- [Stack Overflow - Vue.js](https://stackoverflow.com/questions/tagged/vue.js)

### 專案規格文檔

- [功能規格](./spec.md)
- [實作計畫](./plan.md)
- [技術研究](./research.md)
- [資料模型](./data-model.md)

---

## 下一步

完成快速開始設置後，建議：

1. 閱讀 [spec.md](./spec.md) 了解功能需求
2. 閱讀 [data-model.md](./data-model.md) 了解資料結構
3. 查看 `src/components/` 了解現有元件
4. 執行 `/speckit.tasks` 命令生成實作任務清單
5. 開始實作優先級 P1 的使用者故事（監控儀表板）

祝您開發順利！如有任何問題，請查閱上述文檔或聯繫專案維護者。
