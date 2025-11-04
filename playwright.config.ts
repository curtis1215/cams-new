import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright 配置 - CAMS 重構專案
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests/e2e',

  /* 平行執行所有測試 */
  fullyParallel: true,

  /* CI 環境中不允許 test.only */
  forbidOnly: !!process.env.CI,

  /* CI 環境中失敗重試 2 次 */
  retries: process.env.CI ? 2 : 0,

  /* CI 環境中不使用平行執行，本地環境使用所有 CPU */
  workers: process.env.CI ? 1 : undefined,

  /* 測試報告 */
  reporter: 'html',

  /* 共用設定 */
  use: {
    /* 基礎 URL */
    baseURL: 'http://localhost:5173',

    /* 在首次重試時收集追蹤資訊 */
    trace: 'on-first-retry',

    /* 失敗時截圖 */
    screenshot: 'only-on-failure',

    /* 視訊錄製：失敗時保留 */
    video: 'retain-on-failure',
  },

  /* 測試專案：瀏覽器配置 */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    /* 如需測試其他瀏覽器，取消註解以下配置 */
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* 行動裝置測試 */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },
  ],

  /* 開發伺服器配置 */
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
