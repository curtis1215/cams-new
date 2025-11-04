# Proposal: implement-auth-and-layout

## 概述

實作完整的身份驗證系統與現代化側邊欄佈局，將 CAMS 系統從基礎架構升級為功能完整的企業級應用。本提案涵蓋登入系統、側邊欄導航、路由管理、深色模式支援等核心功能。

## 動機

當前 CAMS 新專案 (cams-new) 僅有基礎架構和簡單的頂部導航，缺少：
1. **身份驗證系統** - 無登入頁面和權限控制
2. **側邊欄導航** - 目前使用頂部導航，不符合企業級系統慣例
3. **完整路由** - 僅有 3 個基礎路由，需要移植舊專案的完整路由結構
4. **深色模式** - 需要實作主題切換功能
5. **使用者體驗** - 缺少帳號顯示、登出等基本功能

## 目標

### 核心功能
1. **登入系統 (Auth)**
   - 使用 shadcn/vue 實作登入頁面
   - 支援 Google OAuth 登入（模擬）
   - 支援管理員帳號密碼登入
   - Session 管理與權限控制

2. **側邊欄佈局 (Layout)**
   - 左側固定側邊欄導航
   - Header 右上角顯示帳號
   - 點擊帳號展開選單可登出
   - 響應式設計支援

3. **完整路由系統 (Routing)**
   - 監控管理模組（6 個頁面）
   - 訂單管理模組（7 個頁面）
   - 錢包管理模組（3 個頁面）
   - 參數管理模組（5 個頁面）
   - 系統管理模組（4 個頁面）
   - 財務管理模組（2 個頁面）

4. **深色模式 (Dark Mode)**
   - 預設 Light Mode
   - Header 提供主題切換開關
   - 支援 shadcn/vue 主題系統

## 技術方案

### UI 框架決策
- **完全使用 shadcn/vue** 實作所有 UI 元件
- 不使用 Ant Design Vue，確保設計一致性
- 使用 Radix Vue 作為底層無障礙組件庫

### 路由結構
```
/login                    # 登入頁面
/                         # 重導向到 /monitor/dashboard
/monitor                  # 監控管理
  /dashboard              # 資料監控
  /alert                  # 告警監控
  /node-height            # 節點高度監控
  /asset-monitor          # 資產監控
  /node-height-analysis   # 節點高度分析
  /deposit-withdraw       # 充提時長分析
/wallet                   # 錢包管理
  /query                  # 錢包查詢
  /transfer               # 錢包轉帳
  /token-exchange         # 代幣兌換
/order                    # 訂單管理
  /deposit                # 充值查詢
  /withdraw               # 提現查詢
  /swap                   # 兌換訂單
  /lp                     # LP 訂單
  /transfer               # 轉帳查詢
  /transaction            # 交易明細
  /manual                 # 手動訂單
/reconciliation           # 財務管理
  /wallet-balance         # 錢包餘額
  /wallet-profit-loss     # 錢包損益
/params                   # 參數管理
  /blockchain             # 區塊鏈管理
  /contract-coin          # 合約幣種
  /exchange-pair          # 兌換對
  /risk-address           # 風險地址
  /bankcode               # 銀行代碼
/system                   # 系統管理
  /users                  # 使用者管理
  /roles                  # 角色管理
  /merchants              # 商戶管理
  /params                 # 系統參數
```

### 佈局架構
```
App.vue
├─ LoginView.vue (未登入時顯示)
└─ MainLayout.vue (登入後顯示)
   ├─ AppHeader (固定頂部)
   │  ├─ Logo & Title
   │  ├─ Dark Mode Toggle
   │  └─ User Dropdown Menu
   │     └─ Logout
   └─ Content Area
      ├─ AppSidebar (左側固定)
      │  └─ Navigation Menu (折疊式)
      └─ Main Content
         └─ <router-view />
```

## 規格影響範圍

本提案將建立以下新規格：

### 1. `specs/auth` - 身份驗證規格
- 登入頁面需求
- Session 管理
- 路由守衛

### 2. `specs/layout` - 佈局規格
- Header 元件需求
- Sidebar 元件需求
- 響應式行為

### 3. `specs/routing` - 路由規格
- 完整路由定義
- 路由權限控制
- 導航行為

### 4. `specs/dark-mode` - 深色模式規格
- 主題切換需求
- 顏色系統定義
- 元件適配

## 實作計畫概要

### Phase 1: 身份驗證系統
1. 建立登入頁面元件（shadcn/vue）
2. 實作 session 管理
3. 設置路由守衛

### Phase 2: 側邊欄佈局
1. 重構 Layout.vue 為側邊欄結構
2. 建立 AppSidebar 元件
3. 建立 AppHeader 元件與使用者選單

### Phase 3: 完整路由建置
1. 建立所有模組路由定義
2. 建立佔位頁面元件
3. 設置側邊欄導航綁定

### Phase 4: 深色模式
1. 實作主題切換邏輯
2. 配置 Tailwind 深色模式
3. 測試所有元件深色模式適配

## 成功標準

- [x] 使用者可以透過登入頁面登入系統
- [x] 登入後顯示側邊欄導航佈局
- [x] Header 右上角顯示使用者帳號與登出選單
- [x] 所有路由都已建立並可導航
- [x] 深色模式可正常切換且視覺正確
- [x] UI 完全使用 shadcn/vue 實作
- [x] 響應式設計在各種螢幕尺寸下正常運作

## 風險與考量

### 技術風險
- **shadcn/vue 元件完整性** - 可能需要自行實作缺少的元件
- **深色模式適配** - 需要確保所有 shadcn/vue 元件支援深色模式

### 實作考量
- **漸進式實作** - 先建立路由架構，頁面內容可後續填充
- **保持簡潔** - 登入系統使用 session 模擬，不實作完整後端對接
- **設計一致性** - 所有元件必須遵循 shadcn/vue 設計規範

## 參考資料

- 舊專案 (Dev/cams) 的佈局結構
- shadcn/vue 官方文檔
- Radix Vue 組件庫文檔
