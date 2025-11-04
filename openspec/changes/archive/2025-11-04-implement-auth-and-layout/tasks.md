# Tasks: implement-auth-and-layout

實作順序經過精心設計，確保依賴關係正確且能夠漸進式驗證功能。

## Phase 1: Foundation & Dependencies

### Task 1.1: 安裝必要的依賴套件
**Goal**: 安裝專案所需的新依賴

**Steps**:
1. 安裝 `@vueuse/core` (useDark, useToggle)
2. 安裝 `lucide-vue-next` (icons)
3. 驗證 `package.json` 更新

**Validation**:
- [ ] `npm install` 無錯誤
- [ ] `package.json` 包含新依賴
- [ ] TypeScript 可正確導入套件

**Dependencies**: None

---

### Task 1.2: 安裝 shadcn/vue 元件
**Goal**: 生成所需的 shadcn/vue UI 元件

**Steps**:
1. 安裝 `Card` 元件
2. 安裝 `Input` 元件
3. 安裝 `Label` 元件
4. 安裝 `DropdownMenu` 元件
5. 安裝 `ScrollArea` 元件
6. 安裝 `Collapsible` 元件
7. 安裝 `Avatar` 元件
8. 安裝 `Separator` 元件

**Validation**:
- [ ] 所有元件檔案存在於 `src/components/ui/`
- [ ] 元件可正確導入和使用
- [ ] TypeScript 無型別錯誤

**Dependencies**: Task 1.1

---

### Task 1.3: 配置 Tailwind Dark Mode
**Goal**: 設定 Tailwind CSS 支援深色模式

**Steps**:
1. 修改 `tailwind.config.js`，設定 `darkMode: 'class'`
2. 在 `src/assets/index.css` 添加深色模式 CSS 變數
3. 測試 dark class 切換

**Validation**:
- [ ] Tailwind 配置包含 `darkMode: 'class'`
- [ ] CSS 變數正確定義（light 和 dark）
- [ ] 手動切換 dark class 可見顏色變化

**Dependencies**: None (可與 1.1, 1.2 並行)

---

## Phase 2: Routing Infrastructure

### Task 2.1: 擴充路由定義
**Goal**: 建立完整的 27 個路由定義

**Steps**:
1. 修改 `src/router/index.ts`
2. 添加登入路由 `/login`
3. 添加 6 個監控模組路由
4. 添加 7 個訂單模組路由
5. 添加 3 個錢包模組路由
6. 添加 2 個財務模組路由
7. 添加 5 個參數模組路由
8. 添加 4 個系統模組路由
9. 添加 404 路由 `/:pathMatch(.*)*`
10. 設定根路由 `/` 重導向到 `/monitor/dashboard`
11. 為所有路由添加 meta 資訊

**Validation**:
- [ ] 路由配置無語法錯誤
- [ ] 所有 27 個路由已定義
- [ ] 路由使用懶加載（dynamic import）
- [ ] Meta 資訊正確設置

**Dependencies**: Task 1.1

---

### Task 2.2: 建立頁面元件佔位檔案
**Goal**: 建立所有頁面元件的基礎檔案

**Steps**:
1. 建立 `src/views/LoginView.vue`（稍後實作）
2. 建立 `src/views/NotFoundView.vue`
3. 建立 `src/views/monitor/` 目錄和 6 個頁面
4. 建立 `src/views/order/` 目錄和 7 個頁面
5. 建立 `src/views/wallet/` 目錄和 3 個頁面
6. 建立 `src/views/reconciliation/` 目錄和 2 個頁面
7. 建立 `src/views/params/` 目錄和 5 個頁面
8. 建立 `src/views/system/` 目錄和 4 個頁面
9. 每個頁面顯示基本內容：模組名稱、頁面標題、Card 容器

**Validation**:
- [ ] 所有 28 個 View 檔案存在
- [ ] 每個頁面可正常渲染
- [ ] 頁面使用 shadcn/vue Card 元件
- [ ] 無 TypeScript 錯誤

**Dependencies**: Task 1.2, 2.1

---

## Phase 3: Authentication System

### Task 3.1: 實作登入頁面 UI
**Goal**: 建立功能完整的登入頁面介面

**Steps**:
1. 實作 `LoginView.vue` 基本結構
2. 添加 Card 容器
3. 添加 Google OAuth 登入按鈕
4. 添加「或」Separator
5. 添加「管理員登入」展開按鈕
6. 實作可展開的登入表單（username, password, submit button）
7. 使用 lucide-vue-next icons

**Validation**:
- [ ] 登入頁面可訪問（`/login`）
- [ ] UI 元素全部顯示
- [ ] 表單可展開/收合
- [ ] 所有元件使用 shadcn/vue
- [ ] Light/Dark 模式下視覺正常

**Dependencies**: Task 1.2, 2.2

---

### Task 3.2: 實作登入邏輯
**Goal**: 實作 Google OAuth 和管理員登入功能

**Steps**:
1. 實作 `handleGoogleLogin` 函數（模擬 OAuth）
2. 實作 `handleLogin` 函數（管理員登入）
3. 實作表單驗證邏輯
4. 實作 sessionStorage 儲存邏輯
5. 實作登入成功後重導向

**Validation**:
- [ ] Google 登入按鈕可點擊並模擬登入
- [ ] 管理員登入表單可提交
- [ ] 表單驗證正常運作
- [ ] Session 資料正確儲存到 sessionStorage
- [ ] 登入後重導向到 `/monitor/dashboard`

**Dependencies**: Task 3.1

---

### Task 3.3: 實作 Router Guard
**Goal**: 建立路由守衛保護受保護頁面

**Steps**:
1. 在 `router/index.ts` 添加 `beforeEach` guard
2. 實作 session 檢查邏輯
3. 實作未登入重導向邏輯
4. 實作已登入訪問登入頁重導向邏輯

**Validation**:
- [ ] 未登入時訪問受保護路由會重導向到 `/login`
- [ ] 已登入時訪問 `/login` 會重導向到 `/monitor/dashboard`
- [ ] 已登入時可正常訪問所有受保護路由
- [ ] Router guard 邏輯無死循環

**Dependencies**: Task 3.2, 2.1

---

## Phase 4: Layout System

### Task 4.1: 重構 Layout.vue 為側邊欄結構
**Goal**: 將現有頂部導航改為側邊欄佈局

**Steps**:
1. 備份現有 `src/components/Layout.vue`
2. 重新設計 Layout 結構（Header + Sidebar + Content）
3. 設定 Header 固定定位（height: 64px）
4. 設定 Sidebar 固定定位（width: 256px）
5. 設定 Content 區域邊距（ml-64, mt-16）
6. 移除舊的頂部導航

**Validation**:
- [ ] Layout 結構正確（Header、Sidebar、Content）
- [ ] Header 固定在頂部
- [ ] Sidebar 固定在左側
- [ ] Content 區域正確定位
- [ ] 滾動行為正常

**Dependencies**: Task 2.2 (頁面元件存在)

---

### Task 4.2: 實作 AppHeader 元件
**Goal**: 建立包含 Logo、主題切換、使用者選單的 Header

**Steps**:
1. 建立 `src/components/Layout/AppHeader.vue`
2. 添加 Logo 和系統標題
3. 添加 Dark Mode 切換按鈕（使用 `useDark`）
4. 添加 DropdownMenu 使用者選單
5. 從 sessionStorage 讀取使用者名稱
6. 實作登出功能

**Validation**:
- [ ] Header 正確顯示 Logo 和標題
- [ ] Dark Mode 按鈕可切換主題
- [ ] 使用者選單顯示正確的帳號名稱
- [ ] 登出功能正常（清除 session + 重導向）
- [ ] Light/Dark 模式下視覺正常

**Dependencies**: Task 1.1 (useDark), 1.2 (DropdownMenu), 4.1

---

### Task 4.3: 實作 AppSidebar 元件
**Goal**: 建立折疊式導航側邊欄

**Steps**:
1. 建立 `src/components/Layout/AppSidebar.vue`
2. 使用 ScrollArea 包裹導航內容
3. 實作 6 個導航群組（Collapsible）
4. 為每個群組添加對應的導航項目
5. 實作當前路由高亮邏輯
6. 實作自動展開當前群組邏輯
7. 使用 lucide-vue-next icons

**Validation**:
- [ ] Sidebar 顯示所有 6 個導航群組
- [ ] 群組可展開/收合
- [ ] 當前頁面正確高亮
- [ ] 當前所屬群組自動展開
- [ ] 點擊導航項目正確跳轉
- [ ] Sidebar 內容過長時可滾動
- [ ] Light/Dark 模式下視覺正常

**Dependencies**: Task 1.2 (ScrollArea, Collapsible), 2.1 (路由定義), 4.1

---

### Task 4.4: 整合 Layout 元件
**Goal**: 將 Header 和 Sidebar 整合到主 Layout

**Steps**:
1. 在 `MainLayout.vue` 中導入 AppHeader 和 AppSidebar
2. 設置正確的佈局結構
3. 確保 `<router-view>` 在正確位置
4. 測試整體佈局

**Validation**:
- [ ] Header 和 Sidebar 正確顯示
- [ ] Content 區域正確顯示頁面內容
- [ ] 路由切換時佈局保持不變
- [ ] 所有元件協同運作正常

**Dependencies**: Task 4.2, 4.3

---

## Phase 5: Dark Mode Integration

### Task 5.1: 實作 Dark Mode 狀態管理
**Goal**: 設置全域深色模式狀態

**Steps**:
1. 在 `App.vue` 中導入 `useDark` 和 `useToggle`
2. 設置 `isDark` 狀態（預設 light mode）
3. 在根元素動態綁定 `dark` class
4. 添加 CSS 過渡效果

**Validation**:
- [ ] 根元素正確綁定 dark class
- [ ] 主題設定儲存到 localStorage
- [ ] 重新載入後恢復主題設定
- [ ] 主題切換有平滑過渡

**Dependencies**: Task 1.1 (useDark), 1.3 (Tailwind 配置)

---

### Task 5.2: 測試所有頁面 Dark Mode
**Goal**: 確保所有頁面在深色模式下正常顯示

**Steps**:
1. 逐一訪問所有頁面
2. 切換 Dark Mode 測試
3. 檢查元件是否正確適配
4. 修復任何視覺問題

**Validation**:
- [ ] 登入頁面在兩種模式下正常
- [ ] Header 在兩種模式下正常
- [ ] Sidebar 在兩種模式下正常
- [ ] 所有佔位頁面在兩種模式下正常
- [ ] 無視覺錯誤或對比度問題

**Dependencies**: Task 5.1, 4.4

---

## Phase 6: Polish & Testing

### Task 6.1: 添加路由過渡效果
**Goal**: 為路由切換添加平滑過渡

**Steps**:
1. 在 `MainLayout.vue` 的 `<router-view>` 外包裹 `<Transition>`
2. 定義 fade 過渡樣式
3. 測試過渡效果

**Validation**:
- [ ] 路由切換有 fade 效果
- [ ] 過渡時間約 300ms
- [ ] 無視覺閃爍或跳動

**Dependencies**: Task 4.4

---

### Task 6.2: E2E 測試 - 登入流程
**Goal**: 使用 Playwright 測試登入功能

**Steps**:
1. 撰寫 Google OAuth 登入測試
2. 撰寫管理員登入測試
3. 撰寫表單驗證測試
4. 撰寫登出測試
5. 執行測試並修復問題

**Validation**:
- [ ] 所有登入測試通過
- [ ] 測試覆蓋率 > 80%

**Dependencies**: Task 3.3

---

### Task 6.3: E2E 測試 - 導航流程
**Goal**: 測試側邊欄導航功能

**Steps**:
1. 撰寫群組展開/收合測試
2. 撰寫導航項目點擊測試
3. 撰寫當前頁面高亮測試
4. 執行測試並修復問題

**Validation**:
- [ ] 所有導航測試通過
- [ ] 測試覆蓋率 > 80%

**Dependencies**: Task 4.4

---

### Task 6.4: E2E 測試 - Dark Mode
**Goal**: 測試深色模式功能

**Steps**:
1. 撰寫主題切換測試
2. 撰寫主題持久化測試
3. 截圖比對測試（light vs dark）
4. 執行測試並修復問題

**Validation**:
- [ ] 所有 Dark Mode 測試通過
- [ ] 視覺回歸測試通過

**Dependencies**: Task 5.2

---

### Task 6.5: 程式碼品質檢查
**Goal**: 確保程式碼品質

**Steps**:
1. 執行 `npm run lint` 並修復所有錯誤
2. 執行 `npm run type-check` 並修復所有型別錯誤
3. 執行 `npm run format` 格式化程式碼
4. Code review 並優化

**Validation**:
- [ ] Lint 無錯誤
- [ ] TypeScript 無型別錯誤
- [ ] 程式碼格式一致
- [ ] 無 console warnings

**Dependencies**: All previous tasks

---

### Task 6.6: 文檔更新
**Goal**: 更新專案文檔

**Steps**:
1. 更新 README.md（新功能描述）
2. 更新路由表文檔
3. 添加登入說明
4. 添加主題切換說明

**Validation**:
- [ ] README 包含所有新功能
- [ ] 文檔清晰易懂
- [ ] 包含截圖示範（可選）

**Dependencies**: Task 6.5

---

## Parallel Execution Opportunities

以下任務可以並行執行以加速開發：

**Parallel Group 1** (Phase 1):
- Task 1.1, 1.2, 1.3 可以並行執行

**Parallel Group 2** (Phase 2):
- Task 2.1 和 2.2 可以部分並行（先定義路由，同時建立基礎頁面）

**Parallel Group 3** (Phase 4):
- Task 4.2 (AppHeader) 和 4.3 (AppSidebar) 可以並行開發

**Parallel Group 4** (Phase 6):
- Task 6.2, 6.3, 6.4 可以並行執行測試

## Summary

**Total Tasks**: 23 tasks
**Estimated Time**:
- Phase 1: 2 hours
- Phase 2: 4 hours
- Phase 3: 4 hours
- Phase 4: 6 hours
- Phase 5: 2 hours
- Phase 6: 4 hours
- **Total**: ~22 hours (約 3 個工作天)

**Critical Path**:
1.1 → 1.2 → 2.1 → 2.2 → 3.1 → 3.2 → 3.3 → 4.1 → 4.2/4.3 → 4.4 → 5.1 → 5.2 → 6.1 → 6.5 → 6.6

**Key Milestones**:
- ✅ Phase 1 完成：依賴套件就緒
- ✅ Phase 2 完成：路由架構完整
- ✅ Phase 3 完成：登入系統可用
- ✅ Phase 4 完成：側邊欄佈局完整
- ✅ Phase 5 完成：Dark Mode 全面支援
- ✅ Phase 6 完成：測試通過，專案上線準備
