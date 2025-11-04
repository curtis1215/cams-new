# 技術研究：CAMS 重構專案

**日期**：2025-11-04
**目的**：研究關鍵技術決策、最佳實踐和實作策略

## 概述

本文檔記錄了 CAMS 重構專案的技術研究結果，涵蓋 SQLite schema 設計、Drizzle ORM 遷移策略、Pinia stores 結構、shadcn/vue 元件架構和資料載入策略。

## 1. SQLite Schema 設計（基於 /Dev/cams mock JSON 結構）

### 決策：使用正規化的關聯式 schema，減少資料重複

### 理由
- mock JSON 中存在大量重複資料（如 merchant、chain、coin）
- SQLite 支援外鍵約束，可確保資料完整性
- 正規化結構便於查詢和維護
- 符合憲章的「簡單性」原則（不過度設計，適度正規化）

### 考慮的替代方案
1. **完全扁平化結構（JSON 直接映射）**
   - 優點：遷移簡單，與 mock JSON 完全對應
   - 缺點：大量資料重複，查詢效率低，不符合關聯式資料庫最佳實踐
   - **拒絕原因**：雖然遷移簡單，但會產生維護困難和資料不一致風險

2. **高度正規化（多層次外鍵關聯）**
   - 優點：零資料重複，完美的第三正規化
   - 缺點：查詢複雜度高，JOIN 操作多，過度設計
   - **拒絕原因**：違反「簡單性」原則，對示範站而言過度工程化

3. **混合方案（常用資料正規化，其他保持扁平）** ✅ **選擇此方案**
   - 優點：平衡查詢效率和資料完整性
   - 缺點：需要仔細設計哪些資料需要正規化
   - **選擇原因**：符合 MVP 原則，適度複雜度，易於維護

### Schema 設計重點

**核心資料表**：
- `users`：使用者資料
- `orders`：提現訂單（WithdrawOrder）
- `notify_history`：通知歷史
- `height_alerts`：區塊鏈高度告警
- `withdraw_alerts`：提現告警
- `large_amount_alerts`：大額告警
- `wallet_balance_alerts`：錢包餘額告警
- `wallet_abnormal_alerts`：錢包異常告警
- `risk_address_alerts`：風險地址告警
- `unconfirmed_transfers`：未確認轉帳

**資料關聯**：
- `orders` 與 `notify_history`：一對多關係（一個訂單可有多個通知記錄）
- 其他告警表獨立，不建立外鍵（符合簡單性原則）

### 最佳實踐參考
- [SQLite 官方文檔：資料類型](https://www.sqlite.org/datatype3.html)
- [Drizzle ORM Schema 設計指南](https://orm.drizzle.team/docs/sql-schema-declaration)
- [SQLite 效能最佳化](https://www.sqlite.org/speed.html)

---

## 2. Drizzle ORM 遷移腳本（JSON → SQLite）

### 決策：使用 Drizzle ORM 的 schema 定義 + 自訂種子腳本

### 理由
- Drizzle ORM 提供型別安全的 schema 定義
- 支援 TypeScript，與 Vue 3 + TS 整合良好
- 輕量級，無額外執行時開銷
- 遷移腳本可以直接讀取 mock JSON 並插入 SQLite

### 考慮的替代方案
1. **手動 SQL 腳本**
   - 優點：完全控制，無依賴
   - 缺點：無型別安全，維護困難，容易出錯
   - **拒絕原因**：不符合「品質第一」和「可測試性」原則

2. **TypeORM**
   - 優點：功能豐富，Active Record 模式
   - 缺點：較重量級，學習曲線陡峭
   - **拒絕原因**：違反「簡單性」原則，功能過於複雜

3. **Drizzle ORM** ✅ **選擇此方案**
   - 優點：輕量、型別安全、SQL-like API、零執行時開銷
   - 缺點：相對新的專案，生態系統較小
   - **選擇原因**：完美符合憲章所有原則

### 遷移策略

**步驟**：
1. 定義 Drizzle schema（`src/db/schema.ts`）
2. 建立種子腳本（`src/db/seed.ts`）讀取 `public/data/*.json`
3. 在應用程式首次載入時執行種子腳本
4. 資料庫檔案儲存到 IndexedDB 以實現離線功能

**程式碼範例**（簡化版）：
```typescript
// src/db/schema.ts
import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: integer('id').primaryKey(),
  username: text('username').notNull(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  role: text('role').notNull(),
  status: text('status').notNull(),
  lastLoginTime: text('last_login_time'),
  createTime: text('create_time').notNull(),
});

// src/db/seed.ts
import usersData from '../../public/data/users.json';
import { db } from './client';
import { users } from './schema';

export async function seedDatabase() {
  await db.insert(users).values(usersData.data);
  // ... 其他資料表
}
```

### 最佳實踐參考
- [Drizzle ORM 官方文檔](https://orm.drizzle.team/)
- [sql.js 使用指南](https://sql.js.org/#/)
- [IndexedDB 最佳實踐](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB)

---

## 3. Pinia Stores 結構（alerts、orders、users）

### 決策：每個資料類型對應一個扁平化的 store

### 理由
- 遵循單一職責原則
- 易於測試和維護
- 避免 store 之間的複雜依賴
- 符合 Vue 3 + Pinia 最佳實踐

### 考慮的替代方案
1. **單一大型 store**
   - 優點：集中管理，減少檔案數量
   - 缺點：違反單一職責，難以測試和維護
   - **拒絕原因**：不符合「品質第一」和「可測試性」原則

2. **按功能模組分割（monitor、order、user）**
   - 優點：與頁面對應，易於理解
   - 缺點：alerts store 會包含多種不同的告警資料，耦合度高
   - **拒絕原因**：alerts 包含 6 種類型，放在同一個 store 會過於複雜

3. **按資料類型分割** ✅ **選擇此方案**
   - 優點：清晰的職責劃分，易於測試
   - 缺點：需要在頁面層組合多個 store
   - **選擇原因**：符合所有憲章原則，最佳實踐

### Store 結構設計

**alertsStore**：
- state: `heightAlerts`, `withdrawAlerts`, `largeAmountAlerts`, `walletBalanceAlerts`, `walletAbnormalAlerts`, `riskAddressAlerts`, `unconfirmedTransfers`
- actions: `fetchAllAlerts()`, `getAlertsByType(type)`

**ordersStore**：
- state: `orders`, `selectedOrder`, `filters`
- actions: `fetchOrders()`, `selectOrder(id)`, `filterByStatus(status)`
- getters: `filteredOrders`

**usersStore**：
- state: `users`, `filters`
- actions: `fetchUsers()`, `filterByRole(role)`, `filterByStatus(status)`
- getters: `filteredUsers`

### 程式碼範例（簡化版）：
```typescript
// src/stores/alerts.ts
import { defineStore } from 'pinia';
import { db } from '@/db/client';
import { heightAlerts, withdrawAlerts, /* ... */ } from '@/db/schema';

export const useAlertsStore = defineStore('alerts', {
  state: () => ({
    heightAlerts: [],
    withdrawAlerts: [],
    largeAmountAlerts: [],
    walletBalanceAlerts: [],
    walletAbnormalAlerts: [],
    riskAddressAlerts: [],
    unconfirmedTransfers: [],
  }),
  actions: {
    async fetchAllAlerts() {
      this.heightAlerts = await db.select().from(heightAlerts);
      this.withdrawAlerts = await db.select().from(withdrawAlerts);
      // ... 其他告警類型
    },
  },
});
```

### 最佳實踐參考
- [Pinia 官方文檔](https://pinia.vuejs.org/)
- [Vue 3 Composition API](https://vuejs.org/api/composition-api-setup.html)
- [State Management 最佳實踐](https://vuejs.org/guide/scaling-up/state-management.html)

---

## 4. shadcn/vue 元件架構（監控儀表板、訂單表格、使用者清單）

### 決策：直接使用 shadcn/vue 元件，建立薄業務元件層

### 理由
- shadcn/vue 提供完整的 UI 元件庫
- 採用 Radix Vue 作為無障礙基礎
- 支援 Tailwind CSS 自訂樣式
- 元件可複製到專案中，完全控制

### 考慮的替代方案
1. **Element Plus / Ant Design Vue**
   - 優點：成熟穩定，功能豐富
   - 缺點：樣式難以自訂，打包體積大
   - **拒絕原因**：不符合「簡單性」原則，功能過多

2. **從零手刻 UI 元件**
   - 優點：完全控制，輕量
   - 缺點：開發時間長，無障礙支援困難
   - **拒絕原因**：違反「MVP 優先」原則

3. **shadcn/vue** ✅ **選擇此方案**
   - 優點：現代化、輕量、可自訂、無障礙友善
   - 缺點：相對新的專案，社群較小
   - **選擇原因**：完美符合所有憲章原則

### 元件架構設計

**三層架構**：
1. **shadcn/vue UI 元件**（`src/components/ui/`）：基礎 UI 元件
2. **業務元件**（`src/components/monitor/`, `orders/`, `users/`）：組合 UI 元件，連接 Pinia stores
3. **頁面視圖**（`src/views/`）：組合業務元件，定義頁面佈局

**關鍵元件**：
- **MonitorView.vue**：使用 `<Card>`, `<Table>`, `<Badge>` 元件
- **OrderList.vue**：使用 `<Table>`, `<Select>`, `<Button>` 元件
- **UserList.vue**：使用 `<Table>`, `<Select>`, `<Badge>` 元件

### 程式碼範例（簡化版）：
```vue
<!-- src/components/monitor/HeightAlertCard.vue -->
<template>
  <Card>
    <CardHeader>
      <CardTitle>區塊鏈高度告警</CardTitle>
    </CardHeader>
    <CardContent>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>鏈</TableHead>
            <TableHead>服務高度</TableHead>
            <TableHead>節點高度</TableHead>
            <TableHead>嚴重性</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow v-for="alert in heightAlerts" :key="alert.chain">
            <TableCell>{{ alert.chain }}</TableCell>
            <TableCell>{{ alert.serviceHeight }}</TableCell>
            <TableCell>{{ alert.nodeHeight }}</TableCell>
            <TableCell>
              <Badge :variant="alert.severity === 'high' ? 'destructive' : 'default'">
                {{ alert.severity }}
              </Badge>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAlertsStore } from '@/stores/alerts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableHead, TableRow, TableCell, TableBody } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const alertsStore = useAlertsStore();
const heightAlerts = computed(() => alertsStore.heightAlerts);
</script>
```

### 最佳實踐參考
- [shadcn/vue 官方文檔](https://www.shadcn-vue.com/)
- [Radix Vue 無障礙指南](https://www.radix-vue.com/)
- [Tailwind CSS 最佳實踐](https://tailwindcss.com/docs/utility-first)

---

## 5. 資料載入策略（首次初始化、IndexedDB 持久化）

### 決策：首次載入時從 JSON 初始化 SQLite → 儲存到 IndexedDB → 後續載入從 IndexedDB 恢復

### 理由
- 確保離線可用
- 減少後續載入時間
- 符合 PWA 最佳實踐
- 資料持久化在客戶端

### 考慮的替代方案
1. **每次都從 JSON 重新初始化**
   - 優點：實作簡單
   - 缺點：每次載入都很慢，不支援離線
   - **拒絕原因**：不符合效能目標和離線需求

2. **使用 localStorage 儲存**
   - 優點：API 簡單
   - 缺點：容量限制（通常 5-10MB），無法儲存二進位資料
   - **拒絕原因**：SQLite 資料庫是二進位檔案，localStorage 不適合

3. **使用 IndexedDB** ✅ **選擇此方案**
   - 優點：容量大（通常 >50MB）、支援二進位資料、非同步 API
   - 缺點：API 較複雜
   - **選擇原因**：最適合儲存 SQLite 資料庫檔案

### 實作策略

**流程**：
1. 應用程式啟動 → 檢查 IndexedDB 是否有現有資料庫
2. 如果有 → 從 IndexedDB 載入 SQLite 資料庫
3. 如果沒有 → 初始化 sql.js → 執行種子腳本 → 儲存到 IndexedDB
4. 將 SQLite 資料庫載入到記憶體
5. 初始化 Drizzle ORM 客戶端
6. Pinia stores 從 SQLite 查詢資料

**程式碼範例（簡化版）**：
```typescript
// src/db/client.ts
import initSqlJs from 'sql.js';
import { drizzle } from 'drizzle-orm/sql-js';
import { loadFromIndexedDB, saveToIndexedDB } from '@/utils/indexeddb';
import { seedDatabase } from './seed';

let db: ReturnType<typeof drizzle>;

export async function initializeDatabase() {
  const SQL = await initSqlJs({ locateFile: file => `/sql-wasm/${file}` });

  // 嘗試從 IndexedDB 載入
  const savedDB = await loadFromIndexedDB('cams-db');

  let sqliteDB;
  if (savedDB) {
    // 從 IndexedDB 恢復
    sqliteDB = new SQL.Database(savedDB);
  } else {
    // 首次初始化
    sqliteDB = new SQL.Database();
    await seedDatabase(sqliteDB);
    // 儲存到 IndexedDB
    const data = sqliteDB.export();
    await saveToIndexedDB('cams-db', data);
  }

  db = drizzle(sqliteDB);
  return db;
}

export { db };
```

```typescript
// src/utils/indexeddb.ts
const DB_NAME = 'CAMS_Storage';
const STORE_NAME = 'databases';

export async function saveToIndexedDB(key: string, data: Uint8Array): Promise<void> {
  const db = await openDB();
  const transaction = db.transaction(STORE_NAME, 'readwrite');
  const store = transaction.objectStore(STORE_NAME);
  store.put(data, key);
  await transaction.complete;
}

export async function loadFromIndexedDB(key: string): Promise<Uint8Array | null> {
  const db = await openDB();
  const transaction = db.transaction(STORE_NAME, 'readonly');
  const store = transaction.objectStore(STORE_NAME);
  return (await store.get(key)) || null;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
  });
}
```

### 效能考量

**優化策略**：
- 使用 Web Worker 載入 sql.js，避免阻塞主執行緒
- 分批載入大量資料（如 1000+ 筆訂單）
- 使用虛擬捲動渲染大型列表
- SQLite 查詢使用索引優化

### 最佳實踐參考
- [sql.js 官方文檔](https://sql.js.org/)
- [IndexedDB API 指南](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [Web Worker 使用指南](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers)
- [PWA 最佳實踐](https://web.dev/explore/progressive-web-apps)

---

## 總結

本研究涵蓋了 CAMS 重構專案的五大關鍵技術領域。所有決策都符合專案憲章的五大核心原則：

1. **品質第一**：使用 TypeScript、Drizzle ORM、ESLint/Prettier
2. **可測試性**：Vitest + Playwright，Pinia stores 獨立可測試
3. **MVP 優先**：專注於三個核心功能，不實作額外功能
4. **簡單性**：避免過度設計，選擇輕量級方案
5. **正體中文**：所有文檔和 UI 文字使用正體中文

所有技術選擇都經過評估，拒絕過於複雜或過於簡單的方案，選擇最適合 MVP 示範站的平衡方案。

**下一步**：進入 Phase 1，撰寫 `data-model.md` 和 `quickstart.md`。
