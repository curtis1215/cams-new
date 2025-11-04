# 資料模型：CAMS 重構專案

**日期**：2025-11-04
**目的**：定義 SQLite 資料庫 schema、實體關聯和驗證規則

## 概述

本文檔定義了 CAMS 重構專案的完整資料模型，基於原始 /Dev/cams 專案的 mock JSON 結構設計。採用適度正規化的關聯式 schema，平衡查詢效率和資料完整性。

## 資料庫設計原則

1. **適度正規化**：減少資料重複，但不過度正規化
2. **型別安全**：使用 Drizzle ORM 提供 TypeScript 型別定義
3. **查詢效率**：為常用查詢欄位建立索引
4. **資料完整性**：使用外鍵約束（orders 與 notify_history）
5. **簡單維護**：避免複雜的多層次關聯

## 實體關聯圖（ERD）

```
users                    orders                     notify_history
├── id (PK)             ├── key (PK)               ├── key (PK)
├── username            ├── merchant               ├── order_key (FK → orders.key)
├── name                ├── platform_order_id      ├── reason
├── email               ├── merchant_order_id      ├── notify_time
├── role                ├── transfer_id            └── result
├── status              ├── tx_hash
├── last_login_time     ├── amount
└── create_time         ├── usdt_value
                        ├── address
height_alerts           ├── order_status
├── id (PK, AUTOINCR)   ├── notify_status
├── chain               ├── create_time
├── service_height      ├── success_time
├── node_height         └── notify_time
├── chain_height
├── alert_reason        unconfirmed_transfers
├── severity            ├── transfer_id (PK)
└── duration            ├── wallet_id
                        ├── chain
withdraw_alerts         ├── coin
├── id (PK, AUTOINCR)   ├── transfer_amount
├── merchant            ├── time
├── order_id            └── duration
├── chain
├── coin                wallet_balance_alerts
├── create_time         ├── id (PK, AUTOINCR)
├── alert_reason        ├── merchant
├── status              ├── wallet_id
└── duration            ├── wallet_type
                        ├── current_balance
large_amount_alerts     ├── storage_limit
├── id (PK, AUTOINCR)   ├── remaining_level
├── merchant            └── duration
├── order_id
├── chain               wallet_abnormal_alerts
├── coin                ├── id (PK, AUTOINCR)
├── amount              ├── wallet_id
├── usdt_value          ├── wallet_type
├── user_id             ├── chain
└── duration            ├── coin
                        ├── reason
risk_address_alerts     ├── time
├── id (PK, AUTOINCR)   └── duration
├── merchant
├── chain
├── coin
├── from_address
├── to_address
├── user_id
└── duration
```

## 資料表定義

### 1. users（使用者）

**描述**：系統使用者資料

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY | 使用者 ID |
| username | TEXT | NOT NULL, UNIQUE | 帳號 |
| name | TEXT | NOT NULL | 姓名 |
| email | TEXT | NOT NULL, UNIQUE | 電子郵件 |
| role | TEXT | NOT NULL | 角色（admin, operator, viewer, finance, support） |
| status | TEXT | NOT NULL | 狀態（enabled, disabled） |
| last_login_time | TEXT | | 最後登入時間（ISO 8601 格式） |
| create_time | TEXT | NOT NULL | 建立時間（ISO 8601 格式） |

**索引**：
- `idx_users_role` ON (role)
- `idx_users_status` ON (status)

**驗證規則**：
- `role` 必須為 'admin', 'operator', 'viewer', 'finance', 'support' 之一
- `status` 必須為 'enabled', 'disabled' 之一
- `email` 必須符合電子郵件格式

---

### 2. orders（提現訂單）

**描述**：提現訂單資料，包含交易資訊和狀態

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| key | TEXT | PRIMARY KEY | 訂單唯一鍵 |
| merchant | TEXT | NOT NULL | 商戶名稱 |
| platform_order_id | TEXT | NOT NULL, UNIQUE | 平台訂單 ID |
| merchant_order_id | TEXT | NOT NULL | 商戶訂單 ID |
| transfer_id | TEXT | | 轉帳 ID |
| show_transfer_detail | INTEGER | NOT NULL DEFAULT 0 | 是否顯示轉帳詳情（0/1） |
| tx_hash | TEXT | | 交易哈希 |
| amount | TEXT | NOT NULL | 金額 |
| usdt_value | TEXT | NOT NULL | USDT 等值金額 |
| address | TEXT | NOT NULL | 錢包地址 |
| order_status | TEXT | NOT NULL | 訂單狀態 |
| notify_status | TEXT | NOT NULL | 通知狀態 |
| create_time | TEXT | NOT NULL | 建立時間 |
| success_time | TEXT | | 成功時間 |
| notify_time | TEXT | | 通知時間 |
| confirmations | TEXT | | 當前確認數 |
| required_confirmations | TEXT | | 需要確認數 |

**索引**：
- `idx_orders_status` ON (order_status)
- `idx_orders_merchant` ON (merchant)
- `idx_orders_create_time` ON (create_time)

**驗證規則**：
- `order_status` 必須為 'confirming', 'processing', 'failed', 'retrying', 'waiting', 'success' 之一
- `notify_status` 必須為 'success', 'timeout', 'retrying' 之一
- `show_transfer_detail` 必須為 0 或 1

---

### 3. notify_history（通知歷史）

**描述**：訂單通知歷史記錄

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| key | TEXT | PRIMARY KEY | 通知記錄唯一鍵 |
| order_key | TEXT | NOT NULL, FOREIGN KEY → orders.key | 關聯的訂單鍵 |
| reason | TEXT | NOT NULL | 通知原因 |
| notify_time | TEXT | NOT NULL | 通知時間 |
| result | TEXT | NOT NULL | 通知結果（successful, failed） |

**索引**：
- `idx_notify_history_order` ON (order_key)

**外鍵約束**：
- `order_key` REFERENCES `orders(key)` ON DELETE CASCADE

---

### 4. height_alerts（區塊鏈高度告警）

**描述**：區塊鏈節點高度告警資料

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 告警 ID |
| chain | TEXT | NOT NULL | 區塊鏈名稱（ETH, BSC, TRON, POLYGON, ARBITRUM） |
| service_height | TEXT | NOT NULL | 服務高度 |
| node_height | TEXT | NOT NULL | 節點高度 |
| chain_height | TEXT | NOT NULL | 鏈高度 |
| alert_reason | TEXT | NOT NULL | 告警原因 |
| severity | TEXT | NOT NULL | 嚴重性（high, medium, low） |
| duration | INTEGER | NOT NULL | 持續時間（分鐘） |

**索引**：
- `idx_height_alerts_chain` ON (chain)
- `idx_height_alerts_severity` ON (severity)

**驗證規則**：
- `severity` 必須為 'high', 'medium', 'low' 之一

---

### 5. withdraw_alerts（提現告警）

**描述**：提現訂單逾時告警

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 告警 ID |
| merchant | TEXT | NOT NULL | 商戶名稱 |
| order_id | TEXT | NOT NULL | 訂單 ID |
| chain | TEXT | NOT NULL | 區塊鏈名稱 |
| coin | TEXT | NOT NULL | 幣種 |
| create_time | TEXT | NOT NULL | 建立時間 |
| alert_reason | TEXT | NOT NULL | 告警原因 |
| status | TEXT | NOT NULL | 訂單狀態 |
| duration | INTEGER | NOT NULL | 持續時間（分鐘） |

**索引**：
- `idx_withdraw_alerts_merchant` ON (merchant)
- `idx_withdraw_alerts_status` ON (status)

---

### 6. large_amount_alerts（大額告警）

**描述**：大額提現告警

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 告警 ID |
| merchant | TEXT | NOT NULL | 商戶名稱 |
| order_id | TEXT | NOT NULL | 訂單 ID |
| chain | TEXT | NOT NULL | 區塊鏈名稱 |
| coin | TEXT | NOT NULL | 幣種 |
| amount | TEXT | NOT NULL | 金額 |
| usdt_value | TEXT | NOT NULL | USDT 等值金額 |
| user_id | TEXT | NOT NULL | 使用者 ID |
| duration | INTEGER | NOT NULL | 持續時間（分鐘） |

**索引**：
- `idx_large_amount_alerts_merchant` ON (merchant)

---

### 7. wallet_balance_alerts（錢包餘額告警）

**描述**：錢包餘額不足或超限告警

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 告警 ID |
| merchant | TEXT | NOT NULL | 商戶名稱 |
| wallet_id | TEXT | NOT NULL | 錢包 ID |
| wallet_type | TEXT | NOT NULL | 錢包類型（熱錢包, 冷錢包） |
| current_balance | TEXT | NOT NULL | 當前餘額 |
| storage_limit | TEXT | NOT NULL | 儲存上限 |
| remaining_level | INTEGER | NOT NULL | 剩餘比例（%） |
| duration | INTEGER | NOT NULL | 持續時間（分鐘） |

**索引**：
- `idx_wallet_balance_alerts_merchant` ON (merchant)
- `idx_wallet_balance_alerts_wallet` ON (wallet_id)

---

### 8. wallet_abnormal_alerts（錢包異常告警）

**描述**：錢包異常情況告警（轉帳失敗、確認延遲等）

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 告警 ID |
| wallet_id | TEXT | NOT NULL | 錢包 ID |
| wallet_type | TEXT | NOT NULL | 錢包類型（熱錢包, 冷錢包） |
| chain | TEXT | NOT NULL | 區塊鏈名稱 |
| coin | TEXT | NOT NULL | 幣種 |
| reason | TEXT | NOT NULL | 異常原因 |
| time | TEXT | NOT NULL | 發生時間 |
| duration | INTEGER | NOT NULL | 持續時間（分鐘） |

**索引**：
- `idx_wallet_abnormal_alerts_wallet` ON (wallet_id)

---

### 9. risk_address_alerts（風險地址告警）

**描述**：涉及風險地址的交易告警

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT | 告警 ID |
| merchant | TEXT | NOT NULL | 商戶名稱 |
| chain | TEXT | NOT NULL | 區塊鏈名稱 |
| coin | TEXT | NOT NULL | 幣種 |
| from_address | TEXT | NOT NULL | 來源地址 |
| to_address | TEXT | NOT NULL | 目標地址 |
| user_id | TEXT | NOT NULL | 使用者 ID |
| duration | INTEGER | NOT NULL | 持續時間（分鐘） |

**索引**：
- `idx_risk_address_alerts_merchant` ON (merchant)
- `idx_risk_address_alerts_from` ON (from_address)
- `idx_risk_address_alerts_to` ON (to_address)

---

### 10. unconfirmed_transfers（未確認轉帳）

**描述**：未確認的轉帳交易

| 欄位 | 型別 | 約束 | 說明 |
|------|------|------|------|
| transfer_id | TEXT | PRIMARY KEY | 轉帳 ID |
| wallet_id | TEXT | NOT NULL | 錢包 ID |
| chain | TEXT | NOT NULL | 區塊鏈名稱 |
| coin | TEXT | NOT NULL | 幣種 |
| transfer_amount | TEXT | NOT NULL | 轉帳金額 |
| time | TEXT | NOT NULL | 時間 |
| duration | INTEGER | NOT NULL | 持續時間（分鐘） |

**索引**：
- `idx_unconfirmed_transfers_wallet` ON (wallet_id)

---

## Drizzle ORM Schema 範例

```typescript
// src/db/schema.ts
import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

// Users table
export const users = sqliteTable('users', {
  id: integer('id').primaryKey(),
  username: text('username').notNull().unique(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  role: text('role').notNull(),
  status: text('status').notNull(),
  lastLoginTime: text('last_login_time'),
  createTime: text('create_time').notNull(),
}, (table) => ({
  roleIdx: index('idx_users_role').on(table.role),
  statusIdx: index('idx_users_status').on(table.status),
}));

// Orders table
export const orders = sqliteTable('orders', {
  key: text('key').primaryKey(),
  merchant: text('merchant').notNull(),
  platformOrderId: text('platform_order_id').notNull().unique(),
  merchantOrderId: text('merchant_order_id').notNull(),
  transferId: text('transfer_id'),
  showTransferDetail: integer('show_transfer_detail').notNull().default(0),
  txHash: text('tx_hash'),
  amount: text('amount').notNull(),
  usdtValue: text('usdt_value').notNull(),
  address: text('address').notNull(),
  orderStatus: text('order_status').notNull(),
  notifyStatus: text('notify_status').notNull(),
  createTime: text('create_time').notNull(),
  successTime: text('success_time'),
  notifyTime: text('notify_time'),
  confirmations: text('confirmations'),
  requiredConfirmations: text('required_confirmations'),
}, (table) => ({
  statusIdx: index('idx_orders_status').on(table.orderStatus),
  merchantIdx: index('idx_orders_merchant').on(table.merchant),
  createTimeIdx: index('idx_orders_create_time').on(table.createTime),
}));

// Notify History table
export const notifyHistory = sqliteTable('notify_history', {
  key: text('key').primaryKey(),
  orderKey: text('order_key').notNull().references(() => orders.key, { onDelete: 'cascade' }),
  reason: text('reason').notNull(),
  notifyTime: text('notify_time').notNull(),
  result: text('result').notNull(),
}, (table) => ({
  orderIdx: index('idx_notify_history_order').on(table.orderKey),
}));

// Height Alerts table
export const heightAlerts = sqliteTable('height_alerts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  chain: text('chain').notNull(),
  serviceHeight: text('service_height').notNull(),
  nodeHeight: text('node_height').notNull(),
  chainHeight: text('chain_height').notNull(),
  alertReason: text('alert_reason').notNull(),
  severity: text('severity').notNull(),
  duration: integer('duration').notNull(),
}, (table) => ({
  chainIdx: index('idx_height_alerts_chain').on(table.chain),
  severityIdx: index('idx_height_alerts_severity').on(table.severity),
}));

// ... 其他告警表類似結構
```

## TypeScript 型別定義

```typescript
// src/types/user.ts
export type UserRole = 'admin' | 'operator' | 'viewer' | 'finance' | 'support';
export type UserStatus = 'enabled' | 'disabled';

export interface User {
  id: number;
  username: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLoginTime?: string;
  createTime: string;
}

// src/types/order.ts
export type OrderStatus = 'confirming' | 'processing' | 'failed' | 'retrying' | 'waiting' | 'success';
export type NotifyStatus = 'success' | 'timeout' | 'retrying';

export interface Order {
  key: string;
  merchant: string;
  platformOrderId: string;
  merchantOrderId: string;
  transferId?: string;
  showTransferDetail: boolean;
  txHash?: string;
  amount: string;
  usdtValue: string;
  address: string;
  orderStatus: OrderStatus;
  notifyStatus: NotifyStatus;
  createTime: string;
  successTime?: string;
  notifyTime?: string;
  confirmations?: string;
  requiredConfirmations?: string;
}

// src/types/alert.ts
export type AlertSeverity = 'high' | 'medium' | 'low';
export type Chain = 'ETH' | 'BSC' | 'TRON' | 'POLYGON' | 'ARBITRUM';

export interface HeightAlert {
  id: number;
  chain: Chain;
  serviceHeight: string;
  nodeHeight: string;
  chainHeight: string;
  alertReason: string;
  severity: AlertSeverity;
  duration: number;
}

// ... 其他告警型別
```

## 資料遷移策略

### 從 mock JSON 到 SQLite

1. **讀取原始 JSON 檔案**（`public/data/*.json`）
2. **轉換資料格式**：
   - 日期時間保持 ISO 8601 格式字串
   - 布林值轉換為 0/1 整數
   - 數字金額保持字串格式（避免浮點數精度問題）
3. **批次插入 SQLite**：
   - 使用 Drizzle ORM 的 `insert().values()` 批次插入
   - 包裹在事務中確保原子性
4. **驗證資料完整性**：
   - 檢查記錄數量
   - 驗證外鍵約束
   - 檢查必填欄位

### 種子腳本範例

```typescript
// src/db/seed.ts
import { db } from './client';
import { users, orders, heightAlerts, /* ... */ } from './schema';
import usersData from '../../public/data/users.json';
import ordersData from '../../public/data/orders.json';
import alertsData from '../../public/data/alerts.json';

export async function seedDatabase() {
  try {
    // 使用者資料
    await db.insert(users).values(usersData.data);

    // 訂單資料
    await db.insert(orders).values(ordersData.tableData);

    // 告警資料
    await db.insert(heightAlerts).values(alertsData.heightAlertData);
    await db.insert(withdrawAlerts).values(alertsData.withdrawAlertData);
    await db.insert(largeAmountAlerts).values(alertsData.largeAmountData);
    await db.insert(walletBalanceAlerts).values(alertsData.walletBalanceData);
    await db.insert(walletAbnormalAlerts).values(alertsData.walletAbnormalData);
    await db.insert(riskAddressAlerts).values(alertsData.riskAddressData);
    await db.insert(unconfirmedTransfers).values(alertsData.unconfirmedTransferData);

    // 通知歷史
    await db.insert(notifyHistory).values(ordersData.notifyHistoryData);

    console.log('✅ 資料庫種子資料載入完成');
  } catch (error) {
    console.error('❌ 資料庫種子資料載入失敗:', error);
    throw error;
  }
}
```

## 查詢範例

### 常用查詢

```typescript
// 1. 取得所有告警資料
const alerts = {
  heightAlerts: await db.select().from(heightAlerts),
  withdrawAlerts: await db.select().from(withdrawAlerts),
  // ...
};

// 2. 依狀態篩選訂單
const processingOrders = await db
  .select()
  .from(orders)
  .where(eq(orders.orderStatus, 'processing'));

// 3. 取得訂單及其通知歷史（JOIN）
const orderWithHistory = await db
  .select()
  .from(orders)
  .leftJoin(notifyHistory, eq(orders.key, notifyHistory.orderKey))
  .where(eq(orders.key, '1'));

// 4. 依角色篩選使用者
const adminUsers = await db
  .select()
  .from(users)
  .where(eq(users.role, 'admin'));
```

## 效能最佳化

### 索引策略
- 為常用查詢欄位建立索引（role、status、merchant、chain）
- 複合索引用於多欄位查詢（如 merchant + create_time）
- 避免過多索引影響插入效能

### 查詢最佳化
- 使用 `select()` 指定需要的欄位，避免 `SELECT *`
- 大量資料使用分頁或限制結果數量（`limit()`, `offset()`）
- 複雜查詢使用 CTE（Common Table Expressions）提高可讀性

## 資料驗證

### 應用層驗證

```typescript
// src/utils/validators.ts
export function validateUserRole(role: string): role is UserRole {
  return ['admin', 'operator', 'viewer', 'finance', 'support'].includes(role);
}

export function validateOrderStatus(status: string): status is OrderStatus {
  return ['confirming', 'processing', 'failed', 'retrying', 'waiting', 'success'].includes(status);
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
```

## 總結

此資料模型設計符合專案憲章的所有原則：

- **品質第一**：使用 Drizzle ORM 提供型別安全，建立索引確保查詢效率
- **可測試性**：清晰的 schema 定義，易於撰寫測試
- **MVP 優先**：只包含必要的資料表和欄位，不過度設計
- **簡單性**：適度正規化，避免複雜的多層次關聯
- **正體中文**：所有說明使用正體中文

**下一步**：撰寫 `quickstart.md` 提供專案快速開始指南。
