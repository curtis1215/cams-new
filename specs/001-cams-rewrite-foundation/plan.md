# 實作計畫：CAMS 重構專案 - Vue 3 前端示範站

**分支**: `001-cams-rewrite-foundation` | **日期**: 2025-11-04 | **規格**: [spec.md](./spec.md)
**輸入**: 功能規格來自 `/specs/001-cams-rewrite-foundation/spec.md`

**備註**: 此檔案由 `/speckit.plan` 命令填寫。

## 摘要

建立一個純前端的 Vue 3 示範站，從原始 CAMS 專案遷移資料結構（不包含業務邏輯），使用 SQLite (sql.js WASM) 儲存示範資料取代 mock JSON。採用現代化的技術棧（Vite、Pinia、shadcn/vue）重新設計 UI/UX，實作監控儀表板、訂單管理和使用者管理三大核心功能。

## 技術背景

**語言/版本**: JavaScript/TypeScript + Vue 3.4+
**主要依賴**:
- Vite 5.x（建構工具）
- Vue Router 4.x（路由管理）
- Pinia 2.x（狀態管理）
- shadcn/vue（UI 元件庫）
- sql.js 1.x（SQLite WebAssembly）
- Drizzle ORM 0.30+（資料存取層）

**儲存**: SQLite（透過 sql.js 在瀏覽器中執行，資料持久化至 IndexedDB）
**測試**: Vitest（單元測試）+ Playwright（E2E 測試）
**目標平台**: 現代瀏覽器（Chrome 57+、Firefox 52+、Safari 11+、Edge 16+，需支援 WebAssembly）
**專案類型**: web（單頁應用程式 SPA）
**效能目標**:
- 首次載入時間 <3 秒（包含 SQLite 初始化）
- 頁面切換 <500ms
- 列表渲染 <2 秒（支援 1000+ 筆記錄）
- 告警資料顯示 <1 秒

**約束**:
- 純前端應用（無後端 API）
- 離線可用（首次載入後）
- 響應式設計（支援桌面 ≥1024px、平板 ≥768px）
- SQLite 資料庫大小 <10MB（示範資料）

**規模/範圍**:
- 3 個主要頁面（監控、訂單、使用者）
- 9 個資料實體（User、6 種 Alert、UnconfirmedTransfer、WithdrawOrder、NotifyHistory）
- ~20 個 shadcn/vue 元件
- 預計程式碼規模 ~5000 行

## 憲章檢查

*關卡：必須在 Phase 0 研究前通過。Phase 1 設計後重新檢查。*

### I. 品質第一
- ✅ **通過**：所有程式碼將遵循 Vue 3 和 TypeScript 最佳實踐
- ✅ **通過**：使用 ESLint + Prettier 強制執行程式碼風格
- ✅ **通過**：Drizzle ORM 提供型別安全的資料存取
- ✅ **通過**：錯誤處理：SQLite 初始化失敗顯示友善錯誤訊息

### II. 可測試性（不可妥協）
- ✅ **通過**：使用 Vitest 撰寫單元測試（Store、Utils、資料存取層）
- ✅ **通過**：使用 Playwright 撰寫 E2E 測試（使用者故事驗收情境）
- ✅ **通過**：Pinia stores 獨立可測試（無副作用）
- ✅ **通過**：元件設計符合單一職責，易於測試

### III. MVP 優先
- ✅ **通過**：按優先級實作（P1 監控 → P2 訂單 → P3 使用者）
- ✅ **通過**：每個使用者故事可獨立交付
- ✅ **通過**：不實作資料編輯功能（只有查看和篩選）
- ✅ **通過**：不實作使用者認證（所有使用者可直接存取）

### IV. 簡單性（反對過度設計）
- ✅ **通過**：直接使用 Drizzle ORM，不引入額外的 Repository 模式
- ✅ **通過**：使用 Vue Router 的標準路由，不實作複雜的路由守衛
- ✅ **通過**：Pinia stores 扁平結構，每個 store 對應一個資料類型
- ✅ **通過**：不引入狀態機（訂單狀態直接使用字串枚舉）
- ✅ **通過**：shadcn/vue 元件直接使用，不建立額外的抽象層

### V. 正體中文
- ✅ **通過**：所有文檔使用正體中文
- ✅ **通過**：所有 UI 文字使用正體中文
- ✅ **通過**：程式碼註解使用正體中文
- ✅ **通過**：變數名稱使用英文（符合慣例）

### 測試紀律
- ✅ **通過**：關鍵功能（SQLite 初始化、資料載入）將採用 TDD
- ✅ **通過**：不會為了通過測試而跳過或註解測試

### 功能範圍控制
- ✅ **通過**：只實作規格中明確要求的功能
- ✅ **通過**：不新增使用者認證、權限控制、資料編輯功能

### 程式碼組織
- ✅ **通過**：遵循 Vite + Vue 3 標準專案結構
- ✅ **通過**：測試檔案與原始碼分離（tests/ 目錄）

### 複雜度管理
- ✅ **通過**：不引入複雜的設計模式
- ✅ **通過**：依賴項已最小化（Vite、Vue Router、Pinia、shadcn/vue、sql.js、Drizzle）

**結論**：✅ 所有憲章檢查項目通過，可以進入 Phase 0 研究階段。

## 專案結構

### 文檔（此功能）

```text
specs/001-cams-rewrite-foundation/
├── plan.md              # 此檔案 (/speckit.plan 命令輸出)
├── research.md          # Phase 0 輸出 (/speckit.plan 命令)
├── data-model.md        # Phase 1 輸出 (/speckit.plan 命令)
├── quickstart.md        # Phase 1 輸出 (/speckit.plan 命令)
├── checklists/          # 品質檢查清單
│   └── requirements.md  # 需求品質檢查清單
└── tasks.md             # Phase 2 輸出 (/speckit.tasks 命令 - 不由 /speckit.plan 建立)
```

### 原始碼（專案根目錄）

```text
src/
├── components/          # Vue 元件
│   ├── monitor/         # 監控儀表板元件
│   │   ├── HeightAlertCard.vue
│   │   ├── WithdrawAlertCard.vue
│   │   ├── LargeAmountAlertCard.vue
│   │   ├── WalletBalanceCard.vue
│   │   └── RiskAddressCard.vue
│   ├── orders/          # 訂單管理元件
│   │   ├── OrderList.vue
│   │   ├── OrderDetail.vue
│   │   └── OrderFilters.vue
│   ├── users/           # 使用者管理元件
│   │   ├── UserList.vue
│   │   ├── UserDetail.vue
│   │   └── UserFilters.vue
│   └── ui/              # shadcn/vue UI 元件
│       ├── button.vue
│       ├── card.vue
│       ├── table.vue
│       ├── select.vue
│       └── ...
├── views/               # 頁面視圖
│   ├── MonitorView.vue  # 監控頁面
│   ├── OrdersView.vue   # 訂單頁面
│   └── UsersView.vue    # 使用者頁面
├── stores/              # Pinia stores
│   ├── alerts.ts        # 告警資料 store
│   ├── orders.ts        # 訂單資料 store
│   └── users.ts         # 使用者資料 store
├── db/                  # 資料庫層
│   ├── schema.ts        # Drizzle ORM schema
│   ├── migrations/      # 資料庫遷移
│   │   └── 0001_initial.ts
│   ├── client.ts        # SQLite 客戶端初始化
│   └── seed.ts          # 示範資料種子
├── router/              # Vue Router
│   └── index.ts         # 路由定義
├── utils/               # 工具函數
│   ├── indexeddb.ts     # IndexedDB 持久化
│   └── formatters.ts    # 資料格式化
├── types/               # TypeScript 型別定義
│   ├── alert.ts
│   ├── order.ts
│   └── user.ts
├── App.vue              # 根元件
└── main.ts              # 應用程式進入點

tests/
├── e2e/                 # Playwright E2E 測試
│   ├── monitor.spec.ts
│   ├── orders.spec.ts
│   └── users.spec.ts
└── unit/                # Vitest 單元測試
    ├── stores/
    │   ├── alerts.spec.ts
    │   ├── orders.spec.ts
    │   └── users.spec.ts
    └── db/
        ├── client.spec.ts
        └── seed.spec.ts

public/                  # 靜態資源
└── data/                # 原始 mock JSON（遷移前）
    ├── alerts.json
    ├── orders.json
    └── users.json
```

**結構決策**：採用標準的 Vue 3 + Vite 單頁應用程式結構。選擇此結構因為：
1. 純前端專案，不需要 backend/ 和 frontend/ 分離
2. 遵循 Vue 3 生態系統的最佳實踐
3. shadcn/vue 元件放在 components/ui/ 以便與業務元件區分
4. Pinia stores 按資料類型分離（alerts、orders、users）對應三個主要功能
5. 資料庫層（db/）獨立出來，包含 schema、migrations、client、seed
6. 測試按類型分離（e2e/ 和 unit/）符合測試金字塔原則

## 複雜度追蹤

> **僅在憲章檢查有違規需要證明時填寫**

無違規項目需要記錄。所有技術決策符合簡單性原則。
