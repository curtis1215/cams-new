# Spec: Routing System (routing)

## MODIFIED Requirements

### Requirement: ROUTING-001 - Route Configuration
The system MUST expand the existing basic routing to a complete system with 27 routes

**Before**:
```typescript
routes: [
  { path: '/', component: MonitorView },
  { path: '/orders', component: OrdersView },
  { path: '/users', component: UsersView }
]
```

**After**:
完整的 27 個路由（包含登入頁面）

#### Scenario: Complete route expansion
**Given** The existing basic routing system
**When** The system is upgraded
**Then** The routing system MUST include 27 complete routes covering all modules

---

## ADDED Requirements

### Requirement: ROUTING-002 - Authentication Routes
The system MUST provide: 系統必須包含身份驗證相關路由

#### Scenario: 登入路由
**Given** 路由系統配置
**When** 系統初始化
**Then** 必須包含登入路由：
- Path: `/login`
- Component: `LoginView.vue`
- Meta: `{ requiresAuth: false }`

#### Scenario: 根路由重導向
**Given** 使用者訪問根路徑 `/`
**When** 路由系統處理請求
**Then** 系統應重導向到 `/monitor/dashboard`

---

### Requirement: ROUTING-003 - Monitor Module Routes
The system MUST provide: 系統必須包含完整的監控管理模組路由

#### Scenario: 監控模組路由列表
**Given** 路由系統配置
**When** 定義監控模組路由
**Then** 必須包含以下路由：

| Path | Component | Meta |
|------|-----------|------|
| `/monitor/dashboard` | `MonitorDashboardView.vue` | `{ module: 'monitor', requiresAuth: true }` |
| `/monitor/alert` | `MonitorAlertView.vue` | `{ module: 'monitor', requiresAuth: true }` |
| `/monitor/node-height` | `MonitorNodeHeightView.vue` | `{ module: 'monitor', requiresAuth: true }` |
| `/monitor/asset-monitor` | `MonitorAssetView.vue` | `{ module: 'monitor', requiresAuth: true }` |
| `/monitor/node-height-analysis` | `MonitorNodeAnalysisView.vue` | `{ module: 'monitor', requiresAuth: true }` |
| `/monitor/deposit-withdraw` | `MonitorDepositWithdrawView.vue` | `{ module: 'monitor', requiresAuth: true }` |

---

### Requirement: ROUTING-004 - Order Module Routes
The system MUST provide: 系統必須包含完整的訂單管理模組路由

#### Scenario: 訂單模組路由列表
**Given** 路由系統配置
**When** 定義訂單模組路由
**Then** 必須包含以下路由：

| Path | Component | Meta |
|------|-----------|------|
| `/order/deposit` | `OrderDepositView.vue` | `{ module: 'order', requiresAuth: true }` |
| `/order/withdraw` | `OrderWithdrawView.vue` | `{ module: 'order', requiresAuth: true }` |
| `/order/swap` | `OrderSwapView.vue` | `{ module: 'order', requiresAuth: true }` |
| `/order/lp` | `OrderLpView.vue` | `{ module: 'order', requiresAuth: true }` |
| `/order/transfer` | `OrderTransferView.vue` | `{ module: 'order', requiresAuth: true }` |
| `/order/transaction` | `OrderTransactionView.vue` | `{ module: 'order', requiresAuth: true }` |
| `/order/manual` | `OrderManualView.vue` | `{ module: 'order', requiresAuth: true }` |

---

### Requirement: ROUTING-005 - Wallet Module Routes
The system MUST provide: 系統必須包含完整的錢包管理模組路由

#### Scenario: 錢包模組路由列表
**Given** 路由系統配置
**When** 定義錢包模組路由
**Then** 必須包含以下路由：

| Path | Component | Meta |
|------|-----------|------|
| `/wallet/query` | `WalletQueryView.vue` | `{ module: 'wallet', requiresAuth: true }` |
| `/wallet/transfer` | `WalletTransferView.vue` | `{ module: 'wallet', requiresAuth: true }` |
| `/wallet/token-exchange` | `WalletTokenExchangeView.vue` | `{ module: 'wallet', requiresAuth: true }` |

---

### Requirement: ROUTING-006 - Reconciliation Module Routes
The system MUST provide: 系統必須包含財務管理（對帳）模組路由

#### Scenario: 財務模組路由列表
**Given** 路由系統配置
**When** 定義財務模組路由
**Then** 必須包含以下路由：

| Path | Component | Meta |
|------|-----------|------|
| `/reconciliation/wallet-balance` | `ReconciliationBalanceView.vue` | `{ module: 'reconciliation', requiresAuth: true }` |
| `/reconciliation/wallet-profit-loss` | `ReconciliationProfitLossView.vue` | `{ module: 'reconciliation', requiresAuth: true }` |

---

### Requirement: ROUTING-007 - Params Module Routes
The system MUST provide: 系統必須包含完整的參數管理模組路由

#### Scenario: 參數模組路由列表
**Given** 路由系統配置
**When** 定義參數模組路由
**Then** 必須包含以下路由：

| Path | Component | Meta |
|------|-----------|------|
| `/params/blockchain` | `ParamsBlockchainView.vue` | `{ module: 'params', requiresAuth: true }` |
| `/params/contract-coin` | `ParamsContractCoinView.vue` | `{ module: 'params', requiresAuth: true }` |
| `/params/exchange-pair` | `ParamsExchangePairView.vue` | `{ module: 'params', requiresAuth: true }` |
| `/params/risk-address` | `ParamsRiskAddressView.vue` | `{ module: 'params', requiresAuth: true }` |
| `/params/bankcode` | `ParamsBankcodeView.vue` | `{ module: 'params', requiresAuth: true }` |

---

### Requirement: ROUTING-008 - System Module Routes
The system MUST provide: 系統必須包含完整的系統管理模組路由

#### Scenario: 系統模組路由列表
**Given** 路由系統配置
**When** 定義系統模組路由
**Then** 必須包含以下路由：

| Path | Component | Meta |
|------|-----------|------|
| `/system/users` | `SystemUsersView.vue` | `{ module: 'system', requiresAuth: true }` |
| `/system/roles` | `SystemRolesView.vue` | `{ module: 'system', requiresAuth: true }` |
| `/system/merchants` | `SystemMerchantsView.vue` | `{ module: 'system', requiresAuth: true }` |
| `/system/params` | `SystemParamsView.vue` | `{ module: 'system', requiresAuth: true }` |

---

### Requirement: ROUTING-009 - Lazy Loading
The system MUST provide: 所有路由必須使用懶加載優化效能

#### Scenario: 路由元件懶加載
**Given** 配置任何路由
**When** 定義 component 屬性
**Then** 必須使用動態導入語法：
```typescript
component: () => import('@/views/module/ComponentView.vue')
```

#### Scenario: 懶加載效益
**Given** 使用者訪問任何頁面
**When** 路由系統加載元件
**Then** 系統應：
- 僅加載當前路由所需的元件
- 不加載其他路由的元件
- 減少初始 bundle 大小

---

### Requirement: ROUTING-010 - Route Meta Data
The system MUST provide: 所有路由必須包含適當的 meta 資訊

#### Scenario: 必要的 meta 欄位
**Given** 定義任何受保護路由
**When** 配置路由物件
**Then** meta 必須包含：
- `requiresAuth: boolean` - 是否需要登入
- `module: string` - 所屬模組（monitor, order, wallet, etc.）
- `title?: string` - 頁面標題（可選，用於麵包屑導航）

#### Scenario: 登入路由 meta
**Given** 定義登入路由
**When** 配置 `/login` 路由
**Then** meta 應為：
```typescript
{
  requiresAuth: false,
  title: '登入'
}
```

---

### Requirement: ROUTING-011 - 404 Error Handling
The system MUST provide: 系統必須處理未定義的路由

#### Scenario: 404 頁面路由
**Given** 路由配置完成
**When** 添加 catch-all 路由
**Then** 必須包含：
- Path: `/:pathMatch(.*)*`
- Component: `NotFoundView.vue`
- Meta: `{ requiresAuth: false }`

#### Scenario: 訪問不存在的路由
**Given** 使用者訪問未定義路由（如 `/invalid-path`）
**When** 路由系統處理請求
**Then** 系統應：
1. 顯示 404 頁面
2. 提供返回首頁的連結
3. 記錄錯誤到 console（可選）

---

### Requirement: ROUTING-012 - Route Transitions
The system MUST provide: 路由切換應有平滑過渡效果

#### Scenario: 基本過渡效果
**Given** 使用者導航到新頁面
**When** 路由切換發生
**Then** 系統應：
- 使用 fade 過渡效果
- 過渡時間 300ms
- 保持流暢的使用者體驗

#### Scenario: 過渡實作方式
**Given** 主佈局元件
**When** 使用 `<router-view>`
**Then** 應包裹在 `<Transition>` 元件中：
```vue
<Transition name="fade" mode="out-in">
  <router-view />
</Transition>
```

---

## Cross-References

本規格與以下規格相關：
- **auth** - 路由守衛和權限驗證
- **layout** - Sidebar 導航項目對應的路由
- **dark-mode** - 路由切換時保持主題狀態

## Testing Checklist

- [ ] 所有 27 個路由都已定義
- [ ] 登入路由 `/login` 可訪問
- [ ] 根路由 `/` 正確重導向到 `/monitor/dashboard`
- [ ] 所有監控模組路由（6 個）可訪問
- [ ] 所有訂單模組路由（7 個）可訪問
- [ ] 所有錢包模組路由（3 個）可訪問
- [ ] 所有財務模組路由（2 個）可訪問
- [ ] 所有參數模組路由（5 個）可訪問
- [ ] 所有系統模組路由（4 個）可訪問
- [ ] 所有路由使用懶加載
- [ ] 所有路由包含正確的 meta 資訊
- [ ] 404 頁面正常顯示
- [ ] 路由切換有平滑過渡效果
- [ ] 受保護路由需要登入才能訪問
- [ ] URL 正確更新

## Implementation Notes

**檔案結構**：
```
src/
├── router/
│   └── index.ts          # 主路由配置
└── views/
    ├── LoginView.vue
    ├── NotFoundView.vue
    ├── monitor/          # 6 個頁面
    ├── order/            # 7 個頁面
    ├── wallet/           # 3 個頁面
    ├── reconciliation/   # 2 個頁面
    ├── params/           # 5 個頁面
    └── system/           # 4 個頁面
```

**頁面元件初始實作**：
- 建立佔位元件（顯示頁面標題和模組名稱）
- 使用 shadcn/vue Card 元件包裝
- 預留內容區域供後續開發

**效能考量**：
- 使用路由懶加載減少初始載入時間
- 使用 code splitting 分離各模組
- 預期每個模組 bundle 大小 < 100KB

**路由守衛整合**：
- 在 `router/index.ts` 中設置 `beforeEach` guard
- 檢查 `meta.requiresAuth` 和 sessionStorage
- 參考 auth spec 中的守衛邏輯

#### Scenario: Complete route expansion
**Given** The existing basic routing system
**When** The system is upgraded
**Then** The routing system MUST include 27 complete routes covering all modules
