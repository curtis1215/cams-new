#!/bin/bash

# CAMS 專案 - Playwright 設置腳本
# 用途：安裝和配置 Playwright E2E 測試環境

set -e

echo "🎭 開始設置 Playwright..."
echo ""

# 1. 檢查並安裝 Playwright 套件
echo "📦 檢查 Playwright 套件..."
if ! npm list @playwright/test &>/dev/null; then
  echo "   安裝 @playwright/test..."
  npm install -D @playwright/test
  echo "   ✅ Playwright 套件已安裝"
else
  PLAYWRIGHT_VERSION=$(npm list @playwright/test --depth=0 2>/dev/null | grep @playwright/test | awk '{print $2}')
  echo "   ✅ Playwright 套件已存在 (版本: $PLAYWRIGHT_VERSION)"
fi

# 2. 檢查 Chromium 是否已安裝
echo ""
echo "🌐 檢查 Chromium 瀏覽器..."
CHROMIUM_DIR="$HOME/.cache/ms-playwright/chromium-"*
if ls $CHROMIUM_DIR &>/dev/null; then
  CHROMIUM_VERSION=$(basename $(echo $CHROMIUM_DIR | head -1) | sed 's/chromium-//')
  echo "   ✅ Chromium 已安裝 (版本: $CHROMIUM_VERSION)"
  echo "   位置: $CHROMIUM_DIR"
  CHROMIUM_INSTALLED=true
else
  echo "   ❌ Chromium 未安裝"
  CHROMIUM_INSTALLED=false
fi

# 3. 如果 Chromium 未安裝，檢查並安裝系統依賴
if [ "$CHROMIUM_INSTALLED" = false ]; then
  echo ""
  echo "🔧 安裝系統依賴..."
  echo "   需要 sudo 權限來安裝瀏覽器依賴套件"

  # 檢查是否有 sudo 權限
  if sudo -n true 2>/dev/null; then
    sudo npx playwright install-deps chromium
    echo "   ✅ 系統依賴已安裝"
  else
    echo "   ⚠️  需要 sudo 權限，請執行："
    echo "      sudo npx playwright install-deps chromium"
    read -p "   現在安裝系統依賴嗎? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
      sudo npx playwright install-deps chromium
      echo "   ✅ 系統依賴已安裝"
    else
      echo "   ⏭️  跳過系統依賴安裝（稍後可能需要手動安裝）"
    fi
  fi

  # 4. 安裝 Chromium 瀏覽器
  echo ""
  echo "🌐 安裝 Chromium 瀏覽器..."
  npx playwright install chromium
  echo "   ✅ Chromium 已安裝"
else
  echo "   ⏭️  跳過 Chromium 安裝"
fi

# 5. 創建 Playwright 配置檔案（如果不存在）
echo ""
echo "⚙️ 檢查 Playwright 配置檔案..."
if [ ! -f "playwright.config.ts" ]; then
  echo "   創建 playwright.config.ts..."
  cat > playwright.config.ts << 'EOF'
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
EOF
  echo "   ✅ Playwright 配置檔案已創建"
else
  echo "   ✅ playwright.config.ts 已存在，跳過"
fi

# 6. 創建測試目錄結構
echo ""
echo "📁 檢查測試目錄..."
if [ ! -d "tests/e2e" ]; then
  echo "   創建 tests/e2e/ 目錄..."
  mkdir -p tests/e2e
  echo "   ✅ 測試目錄已創建"
else
  echo "   ✅ tests/e2e/ 目錄已存在"
fi

# 7. 創建範例測試檔案
echo ""
echo "📝 檢查範例測試檔案..."
if [ ! -f "tests/e2e/example.spec.ts" ]; then
  echo "   創建 example.spec.ts..."
  cat > tests/e2e/example.spec.ts << 'EOF'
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
EOF
  echo "   ✅ 範例測試檔案已創建"
else
  echo "   ✅ example.spec.ts 已存在"
fi

# 8. 更新 package.json 測試腳本（如果需要）
echo ""
echo "📋 檢查 package.json 測試腳本..."
SCRIPTS_UPDATED=false

if ! grep -q '"test:e2e"' package.json; then
  echo "   添加 test:e2e 腳本..."
  npm pkg set scripts.test:e2e="playwright test"
  SCRIPTS_UPDATED=true
fi

if ! grep -q '"test:e2e:ui"' package.json; then
  echo "   添加 test:e2e:ui 腳本..."
  npm pkg set scripts.test:e2e:ui="playwright test --ui"
  SCRIPTS_UPDATED=true
fi

if ! grep -q '"test:e2e:debug"' package.json; then
  echo "   添加 test:e2e:debug 腳本..."
  npm pkg set scripts.test:e2e:debug="playwright test --debug"
  SCRIPTS_UPDATED=true
fi

if [ "$SCRIPTS_UPDATED" = true ]; then
  echo "   ✅ 測試腳本已添加"
else
  echo "   ✅ 測試腳本已存在"
fi

# 9. 驗證安裝
echo ""
echo "🧪 驗證 Playwright 安裝..."
PLAYWRIGHT_CLI_VERSION=$(npx playwright --version 2>&1 | head -1)
echo "   $PLAYWRIGHT_CLI_VERSION"

# 10. 顯示摘要
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✨ Playwright 設置完成！"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📊 安裝摘要："
if [ "$CHROMIUM_INSTALLED" = true ]; then
  echo "   ✅ Chromium: 已存在 (版本: $CHROMIUM_VERSION)"
else
  echo "   ✅ Chromium: 已安裝"
fi
echo "   ✅ Playwright 套件: $(npm list @playwright/test --depth=0 2>/dev/null | grep @playwright/test | awk '{print $2}')"
echo "   ✅ 配置檔案: playwright.config.ts"
echo "   ✅ 測試目錄: tests/e2e/"
echo "   ✅ 範例測試: tests/e2e/example.spec.ts"
echo ""
echo "📚 可用命令："
echo "   npm run test:e2e           - 執行所有 E2E 測試"
echo "   npm run test:e2e:ui        - 使用 UI 模式執行測試"
echo "   npm run test:e2e:debug     - 使用除錯模式執行測試"
echo "   npx playwright codegen     - 錄製測試腳本"
echo "   npx playwright show-report - 查看測試報告"
echo ""
echo "📖 相關文檔："
echo "   • Playwright 官方: https://playwright.dev/"
echo "   • CAMS MCP 文檔: ~/.claude/MCP_Playwright.md"
echo "   • 安裝指南: PLAYWRIGHT_SETUP.md"
echo ""
echo "🚀 快速開始："
echo "   1. 啟動開發伺服器: npm run dev"
echo "   2. 執行測試: npm run test:e2e"
echo "   3. 查看結果: npx playwright show-report"
echo ""
