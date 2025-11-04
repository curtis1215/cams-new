# 實作任務：CAMS 重構專案 - Vue 3 前端示範站

**功能分支**: `001-cams-rewrite-foundation`
**建立日期**: 2025-11-04
**輸入**: 來自 `spec.md`, `plan.md`, `data-model.md`, `research.md`

## 任務格式說明

```
- [ ] [TaskID] [Priority] [Story] 任務描述 (檔案路徑)
```

**TaskID**: T001, T002, ... (唯一識別碼)
**Priority**: P1, P2, P3 (對應使用者故事優先級)
**Story**: US1, US2, US3 (對應使用者故事編號)
- US1 = 系統監控儀表板 (Priority: P1)
- US2 = 訂單管理 (Priority: P2)
- US3 = 使用者管理 (Priority: P3)

---

## Phase 1: 專案設置 (Setup)

### 1.1 專案初始化

- [X] [T001] [P1] [Setup] 初始化 Vite + Vue 3 + TypeScript 專案 (`package.json`, `vite.config.ts`, `tsconfig.json`)
- [X] [T002] [P1] [Setup] 安裝核心依賴套件：vue@^3.4.0, vue-router@^4.2.0, pinia@^2.1.0 (`package.json`)
- [X] [T003] [P1] [Setup] 安裝 UI 依賴套件：@radix-vue/vue@^1.4.0, tailwindcss@^3.4.0, class-variance-authority@^0.7.0 (`package.json`)
- [X] [T004] [P1] [Setup] 安裝資料庫依賴套件：sql.js@^1.10.0, drizzle-orm@^0.30.0 (`package.json`)
- [ ] [T005] [P1] [Setup] 安裝開發依賴套件：vitest@^1.2.0, @playwright/test@^1.41.0, eslint@^8.56.0, prettier@^3.2.0 (`package.json`)
- [X] [T006] [P1] [Setup] 配置 Tailwind CSS (`tailwind.config.js`, `src/assets/styles/global.css`)
- [ ] [T007] [P1] [Setup] 配置 ESLint + Prettier (`.eslintrc.js`, `.prettierrc`)
- [X] [T008] [P1] [Setup] 建立專案目錄結構 (`src/components/`, `src/views/`, `src/stores/`, `src/db/`, `src/types/`, `src/utils/`)

**依賴**: 無
**可平行執行**: T002-T005 可平行安裝套件

---

## Phase 2: 基礎架構 (Foundational)

### 2.1 SQLite 資料庫層

- [X] [T009] [P1] [Setup] 定義 Drizzle ORM schema - users 表 (`src/db/schema.ts`)
- [X] [T010] [P1] [Setup] 定義 Drizzle ORM schema - orders 表 (`src/db/schema.ts`)
- [X] [T011] [P1] [Setup] 定義 Drizzle ORM schema - notify_history 表 (`src/db/schema.ts`)
- [X] [T012] [P1] [US1] 定義 Drizzle ORM schema - height_alerts 表 (`src/db/schema.ts`)
- [X] [T013] [P1] [US1] 定義 Drizzle ORM schema - withdraw_alerts 表 (`src/db/schema.ts`)
- [X] [T014] [P1] [US1] 定義 Drizzle ORM schema - large_amount_alerts 表 (`src/db/schema.ts`)
- [X] [T015] [P1] [US1] 定義 Drizzle ORM schema - wallet_balance_alerts 表 (`src/db/schema.ts`)
- [X] [T016] [P1] [US1] 定義 Drizzle ORM schema - wallet_abnormal_alerts 表 (`src/db/schema.ts`)
- [X] [T017] [P1] [US1] 定義 Drizzle ORM schema - risk_address_alerts 表 (`src/db/schema.ts`)
- [X] [T018] [P1] [US1] 定義 Drizzle ORM schema - unconfirmed_transfers 表 (`src/db/schema.ts`)
- [X] [T019] [P1] [Setup] 實作 SQLite 客戶端初始化 (`src/db/client.ts`)
- [X] [T020] [P1] [Setup] 實作 IndexedDB 持久化工具函數 (`src/utils/indexeddb.ts`)
- [X] [T021] [P1] [Setup] 準備示範資料 JSON 檔案 (`public/data/users.json`, `public/data/orders.json`, `public/data/alerts.json`)
- [X] [T022] [P1] [Setup] 實作資料庫種子腳本 (`src/db/seed.ts`)

**依賴**: T009-T018 依賴 T004 (安裝 Drizzle ORM)
**可平行執行**: T009-T018 可平行定義各表 schema

### 2.2 TypeScript 型別定義

- [X] [T023] [P1] [Setup] 定義 User 相關型別 (`src/types/user.ts`)
- [X] [T024] [P2] [US2] 定義 Order 相關型別 (`src/types/order.ts`)
- [X] [T025] [P1] [US1] 定義 Alert 相關型別 (`src/types/alert.ts`)

**依賴**: 無
**可平行執行**: T023-T025 可平行定義

### 2.3 Pinia Stores

- [X] [T026] [P1] [US1] 實作 alerts store (`src/stores/alerts.ts`)
- [X] [T027] [P2] [US2] 實作 orders store (`src/stores/orders.ts`)
- [X] [T028] [P3] [US3] 實作 users store (`src/stores/users.ts`)

**依賴**: T026 依賴 T012-T018, T025; T027 依賴 T010, T024; T028 依賴 T009, T023
**可平行執行**: T026-T028 可平行實作

### 2.4 Vue Router 路由

- [X] [T029] [P1] [Setup] 配置 Vue Router 基礎路由 (`src/router/index.ts`)
- [X] [T030] [P1] [US1] 定義監控頁面路由 (`src/router/index.ts`)
- [X] [T031] [P2] [US2] 定義訂單頁面路由 (`src/router/index.ts`)
- [X] [T032] [P3] [US3] 定義使用者頁面路由 (`src/router/index.ts`)

**依賴**: T029 依賴 T002 (安裝 Vue Router)
**可平行執行**: T030-T032 可平行定義

### 2.5 shadcn/vue UI 元件

- [X] [T033] [P1] [Setup] 安裝並配置 shadcn/vue 基礎元件：Button, Card, Table, Badge (`src/components/ui/`)
- [X] [T034] [P1] [Setup] 安裝並配置 shadcn/vue 表單元件：Select, Input (`src/components/ui/`)
- [X] [T035] [P1] [Setup] 建立全域佈局元件 (`src/components/Layout.vue`)

**依賴**: T033-T034 依賴 T003 (安裝 shadcn/vue 依賴)
**可平行執行**: T033-T034 可平行安裝

---

## Phase 3: User Story 1 - 系統監控儀表板 (P1)

### 3.1 監控頁面視圖

- [X] [T036] [P1] [US1] 建立監控頁面視圖骨架 (`src/views/MonitorView.vue`)
- [X] [T037] [P1] [US1] 實作頁面資料載入邏輯 (呼叫 alerts store) (`src/views/MonitorView.vue`)

**依賴**: T036 依賴 T030, T035; T037 依賴 T026, T036

### 3.2 區塊鏈高度告警元件

- [X] [T038] [P1] [US1] 建立 HeightAlertCard 元件 (`src/components/monitor/HeightAlertCard.vue`)
- [X] [T039] [P1] [US1] 實作高度告警列表渲染 (`src/components/monitor/HeightAlertCard.vue`)
- [X] [T040] [P1] [US1] 實作嚴重性 Badge 顯示 (high/medium/low) (`src/components/monitor/HeightAlertCard.vue`)

**驗收情境**: AC-1.1 - 顯示區塊鏈節點高度告警清單（至少 5 條示範資料）
**依賴**: T038 依賴 T033 (Card, Table, Badge 元件)
**可平行執行**: T039-T040 可平行實作

### 3.3 提現告警元件

- [X] [T041] [P1] [US1] 建立 WithdrawAlertCard 元件 (`src/components/monitor/WithdrawAlertCard.vue`)
- [X] [T042] [P1] [US1] 實作提現告警列表渲染 (商戶、訂單ID、鏈、幣種、狀態) (`src/components/monitor/WithdrawAlertCard.vue`)

**驗收情境**: AC-1.2 - 顯示逾時提現訂單清單
**依賴**: T041 依賴 T033

### 3.4 大額告警元件

- [X] [T043] [P1] [US1] 建立 LargeAmountAlertCard 元件 (`src/components/monitor/LargeAmountAlertCard.vue`)
- [X] [T044] [P1] [US1] 實作大額告警列表渲染 (`src/components/monitor/LargeAmountAlertCard.vue`)

**依賴**: T043 依賴 T033

### 3.5 錢包餘額告警元件

- [X] [T045] [P1] [US1] 建立 WalletBalanceCard 元件 (`src/components/monitor/WalletBalanceCard.vue`)
- [X] [T046] [P1] [US1] 實作錢包餘額告警顯示 (熱錢包/冷錢包、餘額、儲存上限、剩餘比例) (`src/components/monitor/WalletBalanceCard.vue`)

**驗收情境**: AC-1.3 - 顯示錢包餘額告警
**依賴**: T045 依賴 T033

### 3.6 錢包異常告警元件

- [X] [T047] [P1] [US1] 建立 WalletAbnormalCard 元件 (`src/components/monitor/WalletAbnormalCard.vue`)
- [X] [T048] [P1] [US1] 實作錢包異常告警列表渲染 (`src/components/monitor/WalletAbnormalCard.vue`)

**依賴**: T047 依賴 T033

### 3.7 風險地址告警元件

- [X] [T049] [P1] [US1] 建立 RiskAddressCard 元件 (`src/components/monitor/RiskAddressCard.vue`)
- [X] [T050] [P1] [US1] 實作風險地址告警顯示 (來源地址、目標地址) (`src/components/monitor/RiskAddressCard.vue`)

**驗收情境**: AC-1.4 - 顯示風險地址告警
**依賴**: T049 依賴 T033

### 3.8 未確認轉帳元件

- [X] [T051] [P1] [US1] 建立 UnconfirmedTransferCard 元件 (`src/components/monitor/UnconfirmedTransferCard.vue`)
- [X] [T052] [P1] [US1] 實作未確認轉帳列表渲染 (`src/components/monitor/UnconfirmedTransferCard.vue`)

**依賴**: T051 依賴 T033

### 3.9 監控頁面整合

- [X] [T053] [P1] [US1] 整合所有告警元件到監控頁面 (`src/views/MonitorView.vue`)
- [X] [T054] [P1] [US1] 實作頁面響應式佈局 (桌面 ≥1024px, 平板 ≥768px) (`src/views/MonitorView.vue`)
- [X] [T055] [P1] [US1] 測試監控頁面資料載入效能 (<1 秒顯示告警資料) (手動測試)

**驗收情境**: SC-001, SC-003 - 3 秒內載入頁面，1 秒內顯示 90% 告警資料
**依賴**: T053 依賴 T038, T041, T043, T045, T047, T049, T051

---

## Phase 4: User Story 2 - 訂單管理 (P2)

### 4.1 訂單頁面視圖

- [X] [T056] [P2] [US2] 建立訂單頁面視圖骨架 (`src/views/OrdersView.vue`)
- [X] [T057] [P2] [US2] 實作頁面資料載入邏輯 (呼叫 orders store) (`src/views/OrdersView.vue`)

**依賴**: T056 依賴 T031, T035; T057 依賴 T027, T056

### 4.2 訂單列表元件

- [X] [T058] [P2] [US2] 建立 OrderList 元件 (`src/components/orders/OrderList.vue`)
- [X] [T059] [P2] [US2] 實作訂單列表渲染 (商戶、平台訂單ID、金額、狀態等) (`src/components/orders/OrderList.vue`)
- [X] [T060] [P2] [US2] 實作訂單狀態 Badge 顯示 (成功/處理中/失敗/重試中/等待中) (`src/components/orders/OrderList.vue`)
- [X] [T061] [P2] [US2] 實作列表分頁或虛擬捲動 (支援 1000+ 筆記錄) (`src/components/orders/OrderList.vue`)

**驗收情境**: AC-2.1 - 顯示至少 10 筆訂單記錄
**依賴**: T058 依賴 T033, T034; T061 依賴 T059
**效能需求**: SC-002 - 支援 1000+ 筆記錄，渲染時間 <2 秒

### 4.3 訂單篩選元件

- [X] [T062] [P2] [US2] 建立 OrderFilters 元件 (`src/components/orders/OrderFilters.vue`)
- [X] [T063] [P2] [US2] 實作狀態篩選器 (成功/處理中/失敗/重試中/等待中) (`src/components/orders/OrderFilters.vue`)
- [X] [T064] [P2] [US2] 實作篩選邏輯與 orders store 整合 (`src/components/orders/OrderFilters.vue`)

**驗收情境**: AC-2.4 - 使用狀態篩選器只顯示符合狀態的訂單
**依賴**: T062 依賴 T034 (Select 元件); T064 依賴 T027, T063

### 4.4 訂單詳情元件

- [X] [T065] [P2] [US2] 建立 OrderDetail 元件 (`src/components/orders/OrderDetail.vue`)
- [X] [T066] [P2] [US2] 實作訂單詳情顯示 (交易哈希、確認數/需要確認數、通知時間、成功時間) (`src/components/orders/OrderDetail.vue`)
- [X] [T067] [P2] [US2] 實作通知歷史展開顯示 (通知原因、時間、結果) (`src/components/orders/OrderDetail.vue`)
- [X] [T068] [P2] [US2] 實作訂單詳情彈窗或側邊欄 (`src/components/orders/OrderDetail.vue`)

**驗收情境**: AC-2.2, AC-2.3 - 點擊訂單詳情顯示完整資訊和通知歷史
**依賴**: T065 依賴 T033

### 4.5 訂單頁面整合

- [X] [T069] [P2] [US2] 整合訂單列表、篩選器、詳情元件到訂單頁面 (`src/views/OrdersView.vue`)
- [X] [T070] [P2] [US2] 實作頁面響應式佈局 (`src/views/OrdersView.vue`)
- [X] [T071] [P2] [US2] 測試訂單頁面篩選功能 (手動測試)

**依賴**: T069 依賴 T058, T062, T065

---

## Phase 5: User Story 3 - 使用者管理 (P3)

### 5.1 使用者頁面視圖

- [X] [T072] [P3] [US3] 建立使用者頁面視圖骨架 (`src/views/UsersView.vue`)
- [X] [T073] [P3] [US3] 實作頁面資料載入邏輯 (呼叫 users store) (`src/views/UsersView.vue`)

**依賴**: T072 依賴 T032, T035; T073 依賴 T028, T072

### 5.2 使用者列表元件

- [X] [T074] [P3] [US3] 建立 UserList 元件 (`src/components/users/UserList.vue`)
- [X] [T075] [P3] [US3] 實作使用者列表渲染 (帳號、姓名、電子郵件、角色、狀態) (`src/components/users/UserList.vue`)
- [X] [T076] [P3] [US3] 實作角色和狀態 Badge 顯示 (`src/components/users/UserList.vue`)

**驗收情境**: AC-3.1 - 顯示所有使用者資訊
**依賴**: T074 依賴 T033 (Card, Table, Badge)

### 5.3 使用者篩選元件

- [X] [T077] [P3] [US3] 建立 UserFilters 元件 (`src/components/users/UserFilters.vue`)
- [X] [T078] [P3] [US3] 實作角色篩選器 (admin/operator/viewer/finance/support) (`src/components/users/UserFilters.vue`)
- [X] [T079] [P3] [US3] 實作狀態篩選器 (啟用/停用) (`src/components/users/UserFilters.vue`)
- [X] [T080] [P3] [US3] 實作篩選邏輯與 users store 整合 (`src/components/users/UserFilters.vue`)

**驗收情境**: AC-3.3, AC-3.4 - 使用角色和狀態篩選器
**依賴**: T077 依賴 T034 (Select 元件); T080 依賴 T028, T078, T079

### 5.4 使用者詳情元件

- [X] [T081] [P3] [US3] 建立 UserDetail 元件 (`src/components/users/UserDetail.vue`)
- [X] [T082] [P3] [US3] 實作使用者詳情顯示 (建立時間、最後登入時間) (`src/components/users/UserDetail.vue`)

**驗收情境**: AC-3.2 - 查看使用者詳情
**依賴**: T081 依賴 T033

### 5.5 使用者頁面整合

- [X] [T083] [P3] [US3] 整合使用者列表、篩選器、詳情元件到使用者頁面 (`src/views/UsersView.vue`)
- [X] [T084] [P3] [US3] 實作頁面響應式佈局 (`src/views/UsersView.vue`)
- [X] [T085] [P3] [US3] 測試使用者頁面篩選功能 (手動測試)

**依賴**: T083 依賴 T074, T077, T081

---

## Phase 6: 跨功能整合與品質 (Cross-cutting Concerns)

### 6.1 應用程式進入點

- [X] [T086] [P1] [Setup] 建立應用程式根元件 (`src/App.vue`)
- [X] [T087] [P1] [Setup] 實作應用程式進入點 (初始化 SQLite、Pinia、Router) (`src/main.ts`)
- [X] [T088] [P1] [Setup] 實作應用程式載入畫面 (SQLite 初始化期間) (`src/App.vue`)

**依賴**: T087 依賴 T019, T022, T029

### 6.2 錯誤處理

- [X] [T089] [P1] [Setup] 實作 SQLite 初始化失敗錯誤處理 (`src/db/client.ts`)
- [X] [T090] [P1] [Setup] 實作資料載入失敗錯誤處理 (`src/stores/alerts.ts`, `src/stores/orders.ts`, `src/stores/users.ts`)
- [X] [T091] [P1] [Setup] 實作空資料狀態顯示 (各列表元件)

**邊界案例**: Edge Case - 資料載入失敗、空資料狀態
**依賴**: T089 依賴 T019; T090 依賴 T026, T027, T028

### 6.3 效能最佳化

- [X] [T092] [P1] [Setup] 實作 SQLite 查詢索引優化 (`src/db/schema.ts`)
- [X] [T093] [P2] [US2] 實作訂單列表分頁或虛擬捲動 (已包含在 T061)
- [ ] [T094] [P1] [Setup] 測試首次載入時間 (<3 秒包含 SQLite 初始化) (手動測試)
- [ ] [T095] [P1] [Setup] 測試頁面切換效能 (<500ms) (手動測試)

**成功標準**: SC-001, SC-004 - 3 秒載入, 500ms 切換
**依賴**: T092 依賴 T009-T018

### 6.4 響應式設計

- [ ] [T096] [P1] [Setup] 測試桌面裝置顯示 (≥1024px) (手動測試)
- [ ] [T097] [P1] [Setup] 測試平板裝置顯示 (≥768px) (手動測試)
- [ ] [T098] [P1] [Setup] 測試瀏覽器相容性 (Chrome, Firefox, Safari, Edge) (手動測試)

**成功標準**: SC-006, SC-007 - 響應式設計, 瀏覽器相容
**依賴**: 依賴所有頁面元件

### 6.5 導航與佈局

- [X] [T099] [P1] [Setup] 實作頂部導航列 (監控、訂單、使用者管理連結) (`src/components/Layout.vue`)
- [ ] [T100] [P1] [Setup] 實作側邊欄導航 (選用) (`src/components/Layout.vue`)
- [ ] [T101] [P1] [Setup] 測試頁面切換流暢度 (手動測試)

**依賴**: T099 依賴 T035

### 6.6 文檔與註解

- [ ] [T102] [P1] [Setup] 為所有關鍵函數和元件新增正體中文註解 (所有 `.ts`, `.vue` 檔案)
- [ ] [T103] [P1] [Setup] 檢查所有 UI 文字使用正體中文 (所有 `.vue` 檔案)
- [ ] [T104] [P1] [Setup] 驗證所有文檔使用正體中文 (`README.md`, `specs/`)

**憲章合規**: V. 正體中文原則
**依賴**: 依賴所有實作任務

---

## 任務統計

**總任務數**: 104
**P1 任務**: 66 個 (Setup: 40, US1: 26)
**P2 任務**: 16 個 (US2: 16)
**P3 任務**: 13 個 (US3: 13)
**Setup 任務**: 40 個

---

## 依賴關係圖

```
Phase 1 (Setup) → Phase 2 (Foundational)
                      ↓
                Phase 3 (US1 - P1)
                      ↓
                Phase 4 (US2 - P2)
                      ↓
                Phase 5 (US3 - P3)
                      ↓
                Phase 6 (Cross-cutting)
```

**關鍵路徑** (Critical Path):
```
T001-T008 → T009-T022 → T026 → T036-T037 → T038-T052 → T053-T055
```

---

## MVP 範圍建議

**Minimum Viable Product (MVP)**: 只實作 **User Story 1 (監控儀表板) - Priority P1**

**MVP 包含的任務**:
- Phase 1: 全部 (T001-T008)
- Phase 2: T009-T035 (所有基礎架構，但 US2/US3 的 stores 可延後)
- Phase 3: 全部 (T036-T055)
- Phase 6: T086-T104 (跨功能整合)

**MVP 排除的任務**:
- Phase 4: 全部 (T056-T071) - 訂單管理延後
- Phase 5: 全部 (T072-T085) - 使用者管理延後

**MVP 任務總數**: 66 個 (約 63% 的總任務)

---

## 平行執行機會

**可同時執行的任務群組**:

1. **套件安裝** (Phase 1): T002, T003, T004, T005
2. **Schema 定義** (Phase 2.1): T009-T018
3. **型別定義** (Phase 2.2): T023, T024, T025
4. **Pinia Stores** (Phase 2.3): T026, T027, T028
5. **路由定義** (Phase 2.4): T030, T031, T032
6. **UI 元件安裝** (Phase 2.5): T033, T034
7. **監控元件** (Phase 3): T038-T052 (各告警元件可平行開發)

---

## 驗收情境對應

| 驗收情境 | 對應任務 | 成功標準 |
|---------|---------|---------|
| AC-1.1 - 區塊鏈高度告警清單 | T038-T040 | SC-003 |
| AC-1.2 - 提現告警清單 | T041-T042 | SC-003 |
| AC-1.3 - 錢包餘額告警 | T045-T046 | SC-003 |
| AC-1.4 - 風險地址告警 | T049-T050 | SC-003 |
| AC-2.1 - 訂單清單顯示 | T058-T061 | SC-002 |
| AC-2.2 - 訂單詳情顯示 | T065-T068 | - |
| AC-2.3 - 通知歷史展開 | T067 | - |
| AC-2.4 - 狀態篩選 | T062-T064 | - |
| AC-3.1 - 使用者清單顯示 | T074-T076 | - |
| AC-3.2 - 使用者詳情顯示 | T081-T082 | - |
| AC-3.3 - 角色篩選 | T078, T080 | - |
| AC-3.4 - 狀態篩選 | T079, T080 | - |

---

## 成功標準對應

| 成功標準 | 對應任務 | 驗證方式 |
|---------|---------|---------|
| SC-001 - 3 秒頁面載入 | T094 | 手動測試 + Performance API |
| SC-002 - 1000+ 筆訂單渲染 <2 秒 | T061 | 手動測試 + Performance API |
| SC-003 - 90% 告警資料 <1 秒顯示 | T055 | 手動測試 + Performance API |
| SC-004 - 頁面切換 <500ms | T095, T101 | 手動測試 + Performance API |
| SC-005 - 資料結構 100% 對應 | T021, T022 | 資料驗證測試 |
| SC-006 - 響應式設計 | T096, T097 | 手動測試 |
| SC-007 - 瀏覽器相容性 | T098 | Playwright E2E 測試 |

---

## 風險與緩解策略

| 風險 | 影響任務 | 緩解策略 |
|------|---------|---------|
| SQLite WASM 載入緩慢 | T094 | 實作 Web Worker 載入, 顯示進度條 |
| IndexedDB 相容性問題 | T020, T089 | 提供降級方案 (localStorage 或純記憶體) |
| 大量資料渲染效能差 | T061 | 實作虛擬捲動 (如 vue-virtual-scroller) |
| shadcn/vue 元件樣式問題 | T033-T034 | 嚴格遵循官方文檔, 使用 Tailwind CSS |
| 資料遷移格式不匹配 | T021, T022 | 詳細對照原始 mock JSON, 撰寫驗證測試 |

---

## 下一步

1. **選擇範圍**: 決定是實作完整功能 (所有 104 任務) 還是 MVP (66 任務)
2. **執行任務**: 按照 Phase 順序執行任務，優先完成 P1 任務
3. **驗收測試**: 完成每個 Phase 後，執行對應的驗收測試
4. **效能測試**: 在 Phase 6 執行效能測試，確保符合成功標準
5. **正體中文檢查**: 在 Phase 6 執行全面的正體中文合規檢查

**建議**: 先實作 MVP (User Story 1)，驗證架構和技術可行性後，再擴展到 US2 和 US3。
