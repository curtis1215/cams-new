import { test, expect } from '@playwright/test';

/**
 * 範例測試：驗證應用程式首頁
 */
test('應該顯示應用程式標題', async ({ page }) => {
  await page.goto('/');

  // 驗證頁面標題包含 "CAMS"
  await expect(page).toHaveTitle(/CAMS/);

  console.log('✅ 首頁測試通過');
});

/**
 * 範例測試：驗證監控頁面基本元素
 */
test('監控頁面應該顯示告警區域', async ({ page }) => {
  await page.goto('/');

  // 等待頁面載入完成
  await page.waitForLoadState('networkidle');

  // 驗證監控頁面是否有告警相關元素
  // 注意：這是範例測試，實際選擇器需要根據實作調整
  const heading = page.locator('h1, h2, h3').first();
  await expect(heading).toBeVisible();

  console.log('✅ 監控頁面基本元素測試通過');
});
