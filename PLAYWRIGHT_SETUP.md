# Playwright MCP 安裝指南

**日期**: 2025-11-04
**狀態**: ✅ 已配置
**版本**: Playwright @latest

## 📋 安裝摘要

Playwright MCP 已成功配置到 SuperClaude 框架中。以下是完整的安裝和使用指南。

## 🎯 已完成的配置

### 1. SuperClaude 整合
- ✅ 創建 `~/.claude/MCP_Playwright.md` - Playwright MCP 使用文檔
- ✅ 更新 `~/.claude/.superclaude-metadata.json` - 添加 Playwright 到 MCP 服務器列表
- ✅ 創建 `~/.config/claude-code/mcp_config.json` - MCP 配置檔案

### 2. 專案配置
- ✅ 在 CAMS 專案中安裝 `@playwright/test` 套件
- ✅ 創建 `scripts/setup-playwright.sh` - 一鍵安裝腳本

## 🚀 快速開始

### 方式 1：使用自動化腳本（推薦）

```bash
# 在 CAMS 專案根目錄執行
cd /home/curtis/Dev/cams-new
./scripts/setup-playwright.sh
```

這個腳本會：
1. 安裝 Playwright 套件
2. 安裝系統依賴（需要 sudo）
3. 安裝 Chromium 瀏覽器
4. 創建 `playwright.config.ts`
5. 創建測試目錄 `tests/e2e/`
6. 創建範例測試檔案
7. 更新 package.json 測試腳本

### 方式 2：手動安裝

```bash
# 1. 安裝系統依賴（Ubuntu/Debian）
sudo npx playwright install-deps chromium

# 2. 安裝 Chromium 瀏覽器
npx playwright install chromium

# 3. 驗證安裝
npx playwright --version
```

## 📦 已配置的 MCP 服務器

| 服務器 | 狀態 | 用途 |
|--------|------|------|
| playwright | ✅ 已配置 | 瀏覽器自動化與 E2E 測試 |
| context7 | ✅ 已配置 | 官方文檔查詢 |
| serena | ✅ 已配置 | 專案記憶與語義操作 |
| chrome-devtools | ✅ 已配置 | 瀏覽器除錯與效能分析 |

## 🧪 測試 Playwright 安裝

### 1. 檢查版本
```bash
npx playwright --version
```

### 2. 執行範例測試
```bash
# 確保開發伺服器正在運行
npm run dev

# 在另一個終端執行測試
npm run test:e2e
```

### 3. 使用 UI 模式（推薦用於開發）
```bash
npm run test:e2e:ui
```

### 4. 錄製測試腳本
```bash
npx playwright codegen http://localhost:5173
```

## 📚 可用的 npm 腳本

在 CAMS 專案中，以下測試腳本已配置：

```bash
# E2E 測試
npm run test:e2e           # 執行所有 E2E 測試
npm run test:e2e:ui        # UI 模式（互動式測試）
npm run test:e2e:debug     # 除錯模式（逐步執行）

# 單元測試（已存在）
npm run test:unit          # 執行 Vitest 單元測試
```

## 🎭 Playwright 在 CAMS 專案中的應用

### 對應的任務（來自 tasks.md）

| 任務 ID | 優先級 | 描述 |
|---------|--------|------|
| T005 | P1 | 安裝開發依賴套件（包含 Playwright） |
| T098 | P1 | 測試瀏覽器相容性 |
| 未來任務 | P2-P3 | 實作各頁面的 E2E 測試 |

### 預期測試場景

根據 `spec.md` 中的驗收情境：

**User Story 1 - 監控儀表板 (P1)**
- AC-1.1: 驗證區塊鏈高度告警顯示至少 5 條資料
- AC-1.2: 驗證提現告警列表顯示
- AC-1.3: 驗證錢包餘額告警顯示
- AC-1.4: 驗證風險地址告警顯示

**User Story 2 - 訂單管理 (P2)**
- AC-2.1: 驗證訂單清單顯示至少 10 筆記錄
- AC-2.2: 驗證訂單詳情頁面
- AC-2.3: 驗證通知歷史展開功能
- AC-2.4: 驗證狀態篩選功能

**User Story 3 - 使用者管理 (P3)**
- AC-3.1: 驗證使用者清單顯示
- AC-3.2: 驗證使用者詳情顯示
- AC-3.3: 驗證角色篩選功能
- AC-3.4: 驗證狀態篩選功能

### 成功標準驗證

Playwright 可以驗證以下成功標準：

| 成功標準 | Playwright 測試方法 |
|----------|-------------------|
| SC-001: 3 秒頁面載入 | 測量 `page.goto()` 時間 |
| SC-002: 1000+ 筆訂單渲染 <2 秒 | 測量列表渲染時間 |
| SC-003: 90% 告警 <1 秒顯示 | 測量元素可見時間 |
| SC-004: 頁面切換 <500ms | 測量路由切換時間 |
| SC-006: 響應式設計 | 使用不同 viewport 測試 |
| SC-007: 瀏覽器相容性 | 在 Chrome, Firefox, Safari 執行 |

## 📖 參考文檔

### SuperClaude 文檔
- **MCP 整合文檔**: `~/.claude/MCP_Playwright.md`
- **使用範例**: 包含監控頁面、訂單管理的測試範例
- **最佳實踐**: Page Object Model, Fixtures, 資料驅動測試

### 官方文檔
- [Playwright 官方文檔](https://playwright.dev/)
- [Playwright 最佳實踐](https://playwright.dev/docs/best-practices)
- [Playwright API 參考](https://playwright.dev/docs/api/class-playwright)

## 🔧 故障排除

### 問題 1：系統依賴缺失
```bash
# 錯誤訊息
Host system is missing dependencies to run browsers.

# 解決方案
sudo npx playwright install-deps
```

### 問題 2：瀏覽器未安裝
```bash
# 錯誤訊息
browserType.launch: Executable doesn't exist

# 解決方案
npx playwright install chromium
```

### 問題 3：開發伺服器未啟動
```bash
# 錯誤訊息
Error: page.goto: net::ERR_CONNECTION_REFUSED

# 解決方案
# 在執行測試前，確保開發伺服器正在運行
npm run dev
```

### 問題 4：測試執行很慢
```bash
# 優化方案
# 1. 使用 --workers 平行執行
npx playwright test --workers=4

# 2. 只執行特定測試
npx playwright test monitor.spec.ts

# 3. 使用 headed 模式查看瀏覽器
npx playwright test --headed
```

## 🎯 下一步

1. **執行安裝腳本**: `./scripts/setup-playwright.sh`
2. **啟動開發伺服器**: `npm run dev`
3. **執行範例測試**: `npm run test:e2e`
4. **查看測試報告**: `npx playwright show-report`
5. **開始實作**: 根據 `tasks.md` 中的 Phase 6 任務實作 E2E 測試

## ✨ 與 SuperClaude 整合

現在你可以在 Claude Code 中使用以下方式觸發 Playwright：

### 自動觸發
當你提到以下關鍵字時，Playwright MCP 會自動啟用：
- "test login flow"
- "automate checkout"
- "verify UI"
- "E2E test"
- "browser test"
- "visual regression"

### 手動啟用
```bash
# 在與 Claude Code 對話時
"使用 Playwright 測試監控頁面的告警顯示"
"幫我寫一個 E2E 測試來驗證訂單篩選功能"
"使用 Playwright 截圖比對監控儀表板"
```

### 與其他 MCP 配合
- **Playwright + Sequential**: 測試執行後自動分析失敗原因
- **Playwright + Chrome DevTools**: 自動化測試配合深度除錯
- **Playwright + Serena**: 測試結果記錄到專案記憶

---

**安裝狀態**: ✅ 已完成配置，等待執行 `setup-playwright.sh` 完成系統依賴安裝

**聯絡資訊**: 如有問題，請參考 `~/.claude/MCP_Playwright.md` 或 Playwright 官方文檔
