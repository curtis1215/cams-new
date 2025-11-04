# Spec: Layout System (layout)

## MODIFIED Requirements

### Requirement: LAYOUT-001 - Main Layout Structure
The system MUST provide: 將現有的頂部導航佈局改為側邊欄佈局

#### Scenario: 登入後顯示側邊欄佈局
**Given** 使用者已登入
**When** 使用者訪問任何受保護頁面
**Then** 系統應顯示包含以下結構的佈局：
- 固定頂部 Header（高度 64px）
- 左側固定 Sidebar（寬度 256px）
- 主要內容區（左邊距 256px，上邊距 64px）

**Before**:
- Layout 使用頂部導航
- 無側邊欄
- 導航項目在 Header 中

**After**:
- Layout 使用側邊欄導航
- Header 僅包含 Logo、主題切換、使用者選單
- 導航項目移到左側 Sidebar

---

## ADDED Requirements

### Requirement: LAYOUT-002 - App Header Component
The system MUST provide: Header 必須包含系統標題、主題切換和使用者選單

#### Scenario: Header 佈局和內容
**Given** 使用者已登入
**When** Header 渲染
**Then** Header 應包含（從左到右）：
1. **Logo 區域**：
   - 文字「CAMS 監控系統」
   - 字體大小 `text-xl`
   - 粗體 `font-bold`
2. **右側區域**：
   - Dark Mode 切換按鈕
   - 使用者選單（DropdownMenu）

#### Scenario: Header 固定定位
**Given** 使用者在任何頁面
**When** 頁面滾動
**Then** Header 應：
- 保持固定在頁面頂部（`position: fixed`）
- Z-index 為 1000（在其他元素之上）
- 寬度為 100%
- 背景色使用 `bg-background` with `border-b`

#### Scenario: 使用者選單內容
**Given** 使用者點擊 Header 右上角的使用者選單
**When** 選單展開
**Then** 選單應顯示：
- 使用者名稱（從 session 讀取）
- 分隔線（Separator）
- 「登出」選項

#### Scenario: 使用者選單登出操作
**Given** 使用者選單已展開
**When** 使用者點擊「登出」
**Then** 系統應：
1. 清除 sessionStorage 中的使用者資料
2. 重導向到 `/login` 頁面
3. 關閉選單

---

### Requirement: LAYOUT-003 - App Sidebar Component
The system MUST provide: Sidebar 必須提供折疊式導航選單

#### Scenario: Sidebar 基本結構
**Given** 使用者已登入
**When** Sidebar 渲染
**Then** Sidebar 應：
- 固定在左側（`position: fixed`）
- 寬度 256px（`w-64`）
- 高度為 `calc(100vh - 64px)`（扣除 Header 高度）
- 上邊距 64px（在 Header 下方）
- 背景色 `bg-muted/40`
- 右邊框 `border-r`

#### Scenario: Sidebar 導航群組
**Given** Sidebar 渲染
**When** 使用者查看導航選單
**Then** 應顯示以下群組（Collapsible）：
1. **監控管理** - 包含 6 個子項目
2. **訂單管理** - 包含 7 個子項目
3. **錢包管理** - 包含 3 個子項目
4. **財務管理** - 包含 2 個子項目
5. **參數管理** - 包含 5 個子項目
6. **系統管理** - 包含 4 個子項目

#### Scenario: 導航群組展開/收合
**Given** 使用者在 Sidebar
**When** 使用者點擊任何群組標題
**Then** 該群組應：
- 切換展開/收合狀態
- 顯示/隱藏子項目
- 顯示展開/收合圖示（ChevronDown/ChevronRight）

#### Scenario: 當前頁面高亮顯示
**Given** 使用者在特定頁面（如 `/monitor/dashboard`）
**When** Sidebar 渲染
**Then** 系統應：
1. 自動展開對應的群組（監控管理）
2. 高亮顯示當前項目（資料監控）
3. 使用不同背景色標示（`bg-secondary`）

#### Scenario: 導航項目點擊
**Given** 使用者在 Sidebar
**When** 使用者點擊任何導航項目
**Then** 系統應：
1. 導航到對應路由
2. 更新 URL
3. 更新當前頁面高亮

---

### Requirement: LAYOUT-004 - Responsive Layout Behavior
The system MUST provide: 佈局必須在不同螢幕尺寸下正確顯示（Desktop 優先）

#### Scenario: Desktop 佈局（> 1024px）
**Given** 螢幕寬度大於 1024px
**When** 頁面渲染
**Then** 佈局應：
- Header 寬度 100%
- Sidebar 固定顯示在左側
- 主要內容左邊距 256px

#### Scenario: 主要內容區域定位
**Given** 佈局渲染完成
**When** 使用者查看主要內容區
**Then** 內容區應：
- 上邊距 64px（Header 高度）
- 左邊距 256px（Sidebar 寬度）
- Padding 24px（`p-6`）
- 最小高度 `calc(100vh - 64px)`

#### Scenario: 滾動行為
**Given** 頁面內容超過視窗高度
**When** 使用者滾動頁面
**Then**：
- Header 保持固定在頂部
- Sidebar 保持固定在左側
- Sidebar 內容可獨立滾動（使用 ScrollArea）
- 主要內容區正常滾動

---

### Requirement: LAYOUT-005 - UI Component Requirements
The system MUST provide: 佈局元件必須使用 shadcn/vue 元件

#### Scenario: Header 元件清單
**Given** 實作 AppHeader.vue
**When** 選擇 UI 元件
**Then** 必須使用：
- `Button` - Dark Mode 切換按鈕
- `DropdownMenu` - 使用者選單
  - `DropdownMenuTrigger`
  - `DropdownMenuContent`
  - `DropdownMenuItem`
  - `DropdownMenuSeparator`
- `Avatar` - 使用者頭像（可選）
- Icons from `lucide-vue-next` - 所有圖示

#### Scenario: Sidebar 元件清單
**Given** 實作 AppSidebar.vue
**When** 選擇 UI 元件
**Then** 必須使用：
- `ScrollArea` - 可滾動導航區域
- `Collapsible` - 折疊式群組
  - `CollapsibleTrigger`
  - `CollapsibleContent`
- `Button` (variant: `ghost`) - 導航項目
- Icons from `lucide-vue-next` - 群組和項目圖示

---

### Requirement: LAYOUT-006 - Navigation Menu Structure
The system MUST provide: 側邊欄導航選單必須反映完整的系統結構

#### Scenario: 監控管理群組
**Given** Sidebar 渲染
**When** 「監控管理」群組展開
**Then** 應顯示以下項目：
1. 資料監控（Dashboard） → `/monitor/dashboard`
2. 告警監控（Alert） → `/monitor/alert`
3. 節點高度監控 → `/monitor/node-height`
4. 資產監控 → `/monitor/asset-monitor`
5. 節點高度分析 → `/monitor/node-height-analysis`
6. 充提時長分析 → `/monitor/deposit-withdraw`

#### Scenario: 訂單管理群組
**Given** Sidebar 渲染
**When** 「訂單管理」群組展開
**Then** 應顯示以下項目：
1. 充值查詢 → `/order/deposit`
2. 提現查詢 → `/order/withdraw`
3. 兌換訂單 → `/order/swap`
4. LP 訂單 → `/order/lp`
5. 轉帳查詢 → `/order/transfer`
6. 交易明細 → `/order/transaction`
7. 手動訂單 → `/order/manual`

#### Scenario: 錢包管理群組
**Given** Sidebar 渲染
**When** 「錢包管理」群組展開
**Then** 應顯示以下項目：
1. 錢包查詢 → `/wallet/query`
2. 錢包轉帳 → `/wallet/transfer`
3. 代幣兌換 → `/wallet/token-exchange`

#### Scenario: 財務管理群組
**Given** Sidebar 渲染
**When** 「財務管理」群組展開
**Then** 應顯示以下項目：
1. 錢包餘額 → `/reconciliation/wallet-balance`
2. 錢包損益 → `/reconciliation/wallet-profit-loss`

#### Scenario: 參數管理群組
**Given** Sidebar 渲染
**When** 「參數管理」群組展開
**Then** 應顯示以下項目：
1. 區塊鏈管理 → `/params/blockchain`
2. 合約幣種 → `/params/contract-coin`
3. 兌換對 → `/params/exchange-pair`
4. 風險地址 → `/params/risk-address`
5. 銀行代碼 → `/params/bankcode`

#### Scenario: 系統管理群組
**Given** Sidebar 渲染
**When** 「系統管理」群組展開
**Then** 應顯示以下項目：
1. 使用者管理 → `/system/users`
2. 角色管理 → `/system/roles`
3. 商戶管理 → `/system/merchants`
4. 系統參數 → `/system/params`

---

### Requirement: LAYOUT-007 - Layout Performance
The system MUST provide: 佈局必須優化效能以減少不必要的重渲染

#### Scenario: Sidebar 項目渲染優化
**Given** Sidebar 包含多個導航項目
**When** 路由變化
**Then** 系統應：
- 使用 `v-memo` 優化項目列表渲染
- 僅更新當前選中狀態
- 不重新渲染整個 Sidebar

#### Scenario: Header 使用者選單優化
**Given** 使用者選單存在
**When** Header 渲染
**Then** 選單內容應：
- 使用 `lazy` 載入
- 僅在點擊時渲染內容
- 關閉時不銷毀 DOM（保持在 virtual DOM）

---

### Requirement: LAYOUT-008 - Layout Accessibility
The system MUST provide: 佈局必須符合無障礙標準

#### Scenario: 鍵盤導航支援
**Given** 使用者使用鍵盤
**When** 使用者按 Tab 鍵
**Then** 焦點應按順序移動：
1. Skip to main content（可選）
2. Dark Mode 切換按鈕
3. 使用者選單觸發器
4. Sidebar 導航項目（依序）

#### Scenario: ARIA 標籤
**Given** 佈局元件渲染
**When** 螢幕閱讀器解析頁面
**Then** 應包含適當的 ARIA 標籤：
- Header: `role="banner"`
- Sidebar: `role="navigation"`, `aria-label="主要導航"`
- Main Content: `role="main"`
- 導航項目: `aria-current="page"` (當前頁面)

#### Scenario: 焦點管理
**Given** 使用者點擊導航項目
**When** 路由變化完成
**Then** 焦點應：
- 移動到主要內容區域
- 允許鍵盤使用者繼續互動

---

## Cross-References

本規格與以下規格相關：
- **auth** - 登入後才顯示此佈局
- **routing** - 導航項目對應的路由定義
- **dark-mode** - Header 的主題切換按鈕

## Testing Checklist

- [ ] 登入後正確顯示側邊欄佈局
- [ ] Header 固定在頂部且保持可見
- [ ] Sidebar 固定在左側且保持可見
- [ ] 主要內容區正確定位（左邊距和上邊距）
- [ ] Header 使用者選單正確顯示帳號名稱
- [ ] 使用者選單登出功能正常
- [ ] Sidebar 所有導航群組正確顯示
- [ ] 導航群組展開/收合功能正常
- [ ] 當前頁面在 Sidebar 中正確高亮
- [ ] 點擊導航項目正確跳轉
- [ ] 頁面滾動時 Header 和 Sidebar 保持固定
- [ ] Sidebar 內容過長時可獨立滾動
- [ ] 所有 UI 元件使用 shadcn/vue
- [ ] 鍵盤導航正常運作
- [ ] ARIA 標籤正確設置
- [ ] 在 Desktop 尺寸下佈局正常

## Implementation Notes

**元件檔案**：
- `src/components/Layout/MainLayout.vue` - 主佈局容器
- `src/components/Layout/AppHeader.vue` - Header 元件
- `src/components/Layout/AppSidebar.vue` - Sidebar 元件

**樣式策略**：
- 使用 Tailwind CSS utility classes
- 使用 CSS variables for theming
- 固定定位使用 `fixed` + `z-index` 管理層級

**狀態管理**：
- Sidebar 展開狀態使用 local ref（不需全域狀態）
- 當前路由從 `useRoute()` 讀取
- 使用者名稱從 sessionStorage 讀取

**效能考量**：
- 使用 `v-memo` 優化導航列表
- 使用 `lazy` 加載 DropdownMenu 內容
- 使用 ScrollArea 虛擬滾動（如果項目過多）
