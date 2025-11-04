# E2E 測試指南

**測試框架**: Playwright v1.56.1
**專案**: CAMS 重構專案 - Vue 3 前端示範站
**狀態**: ✅ 已配置

## 🚀 快速開始

### 執行測試

```bash
# 執行所有測試
npm run test:e2e

# UI 互動模式（推薦用於開發）
npm run test:e2e:ui

# 除錯模式（逐步執行）
npm run test:e2e:debug

# 只執行特定測試
npx playwright test example.spec.ts

# 有頭模式（可見瀏覽器）
npx playwright test --headed
```

### 錄製測試

```bash
# 自動生成測試程式碼
npx playwright codegen http://localhost:5173

# 指定特定頁面
npx playwright codegen http://localhost:5173/orders
```

### 查看報告

```bash
# 查看 HTML 測試報告
npx playwright show-report
```

## 📝 測試範例

### 基本頁面測試

```typescript
import { test, expect } from '@playwright/test';

test('應該顯示頁面標題', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/CAMS/);
});
```

### 元素互動測試

```typescript
test('點擊按鈕後顯示內容', async ({ page }) => {
  await page.goto('/');

  // 點擊按鈕
  await page.click('button:text("顯示詳情")');

  // 驗證內容顯示
  await expect(page.locator('.details')).toBeVisible();
});
```

### 表單填寫測試

```typescript
test('篩選訂單', async ({ page }) => {
  await page.goto('/orders');

  // 選擇狀態
  await page.selectOption('select[name="status"]', 'processing');

  // 驗證篩選結果
  const rows = await page.locator('table tbody tr').count();
  expect(rows).toBeGreaterThan(0);
});
```

### API 模擬測試

```typescript
test('模擬 API 回應', async ({ page }) => {
  // 攔截 API 請求
  await page.route('**/api/alerts', route => {
    route.fulfill({
      status: 200,
      body: JSON.stringify({ data: mockAlerts })
    });
  });

  await page.goto('/');
  await expect(page.locator('.alert-card')).toHaveCount(5);
});
```

## 🎯 CAMS 專案測試計畫

根據 `specs/001-cams-rewrite-foundation/spec.md` 的驗收情境：

### User Story 1 - 監控儀表板 (P1)

**測試檔案**: `monitor.spec.ts`

- [ ] AC-1.1: 區塊鏈高度告警顯示至少 5 條資料
- [ ] AC-1.2: 提現告警列表顯示
- [ ] AC-1.3: 錢包餘額告警顯示
- [ ] AC-1.4: 風險地址告警顯示

```typescript
// tests/e2e/monitor.spec.ts
test('監控儀表板顯示所有告警', async ({ page }) => {
  await page.goto('/');

  // 驗證區塊鏈高度告警
  await expect(page.locator('text=區塊鏈高度告警')).toBeVisible();
  const heightAlerts = await page.locator('.height-alerts tbody tr').count();
  expect(heightAlerts).toBeGreaterThanOrEqual(5);

  // 驗證提現告警
  await expect(page.locator('text=提現告警')).toBeVisible();

  // 驗證錢包餘額告警
  await expect(page.locator('text=錢包餘額告警')).toBeVisible();

  // 驗證風險地址告警
  await expect(page.locator('text=風險地址告警')).toBeVisible();
});
```

### User Story 2 - 訂單管理 (P2)

**測試檔案**: `orders.spec.ts`

- [ ] AC-2.1: 訂單清單顯示至少 10 筆記錄
- [ ] AC-2.2: 訂單詳情頁面
- [ ] AC-2.3: 通知歷史展開功能
- [ ] AC-2.4: 狀態篩選功能

```typescript
// tests/e2e/orders.spec.ts
test('訂單管理完整流程', async ({ page }) => {
  await page.goto('/orders');

  // AC-2.1: 驗證訂單清單
  const orders = await page.locator('table tbody tr').count();
  expect(orders).toBeGreaterThanOrEqual(10);

  // AC-2.2: 點擊訂單詳情
  await page.click('table tbody tr:first-child');
  await expect(page.locator('.order-detail')).toBeVisible();

  // AC-2.3: 展開通知歷史
  await page.click('button:text("通知歷史")');
  await expect(page.locator('.notify-history')).toBeVisible();

  // AC-2.4: 測試狀態篩選
  await page.selectOption('select[name="status"]', 'success');
  const filteredOrders = await page.locator('table tbody tr').count();
  expect(filteredOrders).toBeGreaterThan(0);
});
```

### User Story 3 - 使用者管理 (P3)

**測試檔案**: `users.spec.ts`

- [ ] AC-3.1: 使用者清單顯示
- [ ] AC-3.2: 使用者詳情顯示
- [ ] AC-3.3: 角色篩選功能
- [ ] AC-3.4: 狀態篩選功能

```typescript
// tests/e2e/users.spec.ts
test('使用者管理完整流程', async ({ page }) => {
  await page.goto('/users');

  // AC-3.1: 驗證使用者清單
  await expect(page.locator('table')).toBeVisible();

  // AC-3.2: 查看使用者詳情
  await page.click('table tbody tr:first-child');
  await expect(page.locator('.user-detail')).toBeVisible();

  // AC-3.3: 角色篩選
  await page.selectOption('select[name="role"]', 'admin');

  // AC-3.4: 狀態篩選
  await page.selectOption('select[name="status"]', 'enabled');
});
```

## 🎨 測試組織

### 推薦目錄結構

```
tests/e2e/
├── README.md                    # 本檔案
├── example.spec.ts              # 範例測試
├── monitor.spec.ts              # 監控頁面測試 (US1)
├── orders.spec.ts               # 訂單管理測試 (US2)
├── users.spec.ts                # 使用者管理測試 (US3)
├── fixtures/                    # 測試 Fixtures
│   └── authenticated-page.ts    # 已認證的頁面 fixture
├── helpers/                     # 測試輔助函數
│   ├── page-objects.ts          # Page Object Model
│   └── test-data.ts             # 測試資料
└── screenshots/                 # 截圖（自動生成）
```

### Page Object Model (推薦)

```typescript
// tests/e2e/helpers/page-objects.ts
export class MonitorPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async getHeightAlertsCount() {
    return await this.page.locator('.height-alerts tbody tr').count();
  }

  async isHeightAlertVisible() {
    return await this.page.locator('text=區塊鏈高度告警').isVisible();
  }
}

// 使用
test('使用 Page Object', async ({ page }) => {
  const monitorPage = new MonitorPage(page);
  await monitorPage.goto();
  expect(await monitorPage.getHeightAlertsCount()).toBeGreaterThan(5);
});
```

## 🔧 配置與最佳實踐

### Playwright 配置

配置檔案: `playwright.config.ts`

- **baseURL**: `http://localhost:5173`
- **瀏覽器**: Chromium (預設)
- **重試**: CI 環境中失敗重試 2 次
- **截圖**: 失敗時自動截圖
- **影片**: 失敗時保留影片
- **Trace**: 首次重試時收集追蹤資訊

### 最佳實踐

1. **使用有意義的測試名稱**
   ```typescript
   test('監控頁面應該顯示區塊鏈高度告警清單', async ({ page }) => {
     // ...
   });
   ```

2. **使用 Page Object Model**
   - 封裝頁面互動邏輯
   - 提高測試可維護性
   - 減少重複程式碼

3. **使用 Fixtures**
   - 預先設置測試環境
   - 提供可重用的測試資料
   - 簡化測試設置

4. **等待策略**
   ```typescript
   // ✅ 好：使用自動等待
   await page.click('button');
   await expect(page.locator('.result')).toBeVisible();

   // ❌ 差：使用固定延遲
   await page.click('button');
   await page.waitForTimeout(5000);
   ```

5. **選擇器優先順序**
   ```typescript
   // 1. Role 選擇器（最穩定）
   await page.click('role=button[name="提交"]');

   // 2. 文字選擇器
   await page.click('text=提交');

   // 3. Test ID（為測試添加）
   await page.click('[data-testid="submit-button"]');

   // 4. CSS 選擇器（最後選擇）
   await page.click('button.submit-btn');
   ```

## 📊 效能測試

### 測量頁面載入時間

```typescript
test('頁面載入效能', async ({ page }) => {
  const startTime = Date.now();
  await page.goto('/');
  const loadTime = Date.now() - startTime;

  // SC-001: 3 秒內載入頁面
  expect(loadTime).toBeLessThan(3000);
  console.log(`頁面載入時間: ${loadTime}ms`);
});
```

### 測量渲染效能

```typescript
test('列表渲染效能', async ({ page }) => {
  await page.goto('/orders');

  const startTime = Date.now();
  await page.waitForSelector('table tbody tr');
  const renderTime = Date.now() - startTime;

  // SC-002: 渲染時間 < 2 秒
  expect(renderTime).toBeLessThan(2000);
  console.log(`列表渲染時間: ${renderTime}ms`);
});
```

## 🐛 除錯技巧

### 1. 使用 Playwright Inspector

```bash
# 啟動除錯模式
npx playwright test --debug

# 除錯特定測試
npx playwright test monitor.spec.ts --debug
```

### 2. 暫停執行

```typescript
test('除錯測試', async ({ page }) => {
  await page.goto('/');

  // 暫停執行，開啟除錯器
  await page.pause();

  // 繼續測試...
});
```

### 3. 截圖

```typescript
test('截圖除錯', async ({ page }) => {
  await page.goto('/');

  // 全頁截圖
  await page.screenshot({ path: 'screenshots/full-page.png', fullPage: true });

  // 特定元素截圖
  await page.locator('.alert-card').screenshot({ path: 'screenshots/alert-card.png' });
});
```

### 4. 查看 Trace

```bash
# 查看測試追蹤
npx playwright show-trace trace.zip
```

## 📚 參考資源

### 官方文檔
- [Playwright 官方文檔](https://playwright.dev/)
- [Playwright API 參考](https://playwright.dev/docs/api/class-playwright)
- [最佳實踐](https://playwright.dev/docs/best-practices)

### CAMS 專案文檔
- **專案規格**: `specs/001-cams-rewrite-foundation/spec.md`
- **實作計畫**: `specs/001-cams-rewrite-foundation/plan.md`
- **任務清單**: `specs/001-cams-rewrite-foundation/tasks.md`
- **安裝指南**: `PLAYWRIGHT_SETUP.md`
- **SuperClaude MCP**: `~/.claude/MCP_Playwright.md`

### 社群資源
- [Playwright Discord](https://discord.com/invite/playwright-807756831384403968)
- [Playwright GitHub](https://github.com/microsoft/playwright)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/playwright)

---

**維護日期**: 2025-11-04
**測試狀態**: ✅ 環境已配置，等待實作測試
**下一步**: 實作監控頁面 E2E 測試（US1 - P1）
