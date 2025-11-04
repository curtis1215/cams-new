# MCP Servers 快速啟動卡片

**日期**: 2025-11-04
**狀態**: ✅ 配置完成並修正

## 🎉 重要更新

**已修正為 SuperClaude 官方配置！**
之前使用了錯誤的套件名稱和參數，現已修正：
- ✅ Playwright: 移除 `-y` 參數
- ✅ Context7: 改用 `@upstash/context7-mcp@latest`
- ✅ Serena: 改用 `uvx` 從 GitHub 安裝

**請重啟 Claude Code 以套用新配置！** 🚀

## ✅ 配置狀態

```
4 個 MCP Servers 已配置並準備就緒：
✅ playwright       - E2E 測試與瀏覽器自動化
✅ context7         - 官方文檔查詢
✅ serena           - 語義程式碼操作
✅ chrome-devtools  - 瀏覽器除錯
```

## 🚀 立即行動

### 1. 重啟 Claude Code （必須）

```bash
# 完全退出 Claude Code
# 然後重新啟動
```

**為什麼需要重啟？**
MCP Server 配置只在 Claude Code 啟動時載入。

### 2. 驗證 MCP Servers

重啟後，檢查 Claude Code 是否顯示這 4 個 MCP servers。

### 3. 測試 Playwright

在 Claude Code 中輸入：

```
使用 Playwright 測試監控頁面
```

或

```
幫我寫一個訂單篩選的 E2E 測試
```

## 🔍 驗證命令

```bash
# 隨時檢查 MCP 配置狀態
./scripts/check-mcp-servers.sh
```

## 📝 配置檔案位置

```
~/.config/claude-code/settings.json
```

**內容摘要** (⚠️ 已修正為官方配置):
```json
{
  "mcpServers": {
    "chrome-devtools": { ... },
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]  // 不需要 -y
    },
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"]  // 正確套件名稱
    },
    "serena": {
      "command": "uvx",  // 使用 uvx 而不是 npx
      "args": ["--from", "git+https://github.com/oraios/serena", "serena", "start-mcp-server", "--context", "ide-assistant"]
    }
  }
}
```

## 🎯 MCP Server 觸發關鍵字

| MCP Server | 觸發關鍵字 | 用途 |
|------------|-----------|------|
| **playwright** | test, E2E, browser, automate, verify UI | 瀏覽器測試 |
| **context7** | 文檔, documentation, API reference, official docs | 文檔查詢 |
| **serena** | rename, refactor, find symbol, code navigation | 程式碼重構 |
| **chrome-devtools** | debug, performance, console error, network | 瀏覽器除錯 |

## 🐛 故障排除

### 問題：重啟後仍看不到 Playwright

**解決方案 1**: 檢查配置
```bash
./scripts/check-mcp-servers.sh
```

**解決方案 2**: 驗證 JSON 格式
```bash
jq . ~/.config/claude-code/settings.json
```

**解決方案 3**: 手動測試 Playwright MCP
```bash
npx -y @playwright/mcp@latest --help
```

### 問題：MCP Server 啟動失敗

檢查 NPX 和 Node.js：
```bash
which npx
npx --version
node --version
```

### 問題：需要重新配置

備份現有配置：
```bash
cp ~/.config/claude-code/settings.json \
   ~/.config/claude-code/settings.json.backup
```

## 📖 完整文檔

| 文檔 | 位置 | 用途 |
|------|------|------|
| **MCP 設置指南** | `MCP_SERVER_SETUP.md` | 詳細設置說明 |
| **Playwright 使用** | `~/.claude/MCP_Playwright.md` | Playwright 範例 |
| **E2E 測試指南** | `tests/e2e/README.md` | 測試編寫指南 |
| **安裝日誌** | `scripts/PLAYWRIGHT_INSTALL_LOG.md` | 安裝記錄 |

## 🎓 使用範例

### Playwright MCP

```
你: "創建一個測試來驗證監控頁面顯示至少 5 個告警"

Claude: [自動啟用 Playwright MCP]
我將創建 E2E 測試...

test('監控頁面顯示告警', async ({ page }) => {
  await page.goto('/');
  const alerts = await page.locator('.alert-card').count();
  expect(alerts).toBeGreaterThanOrEqual(5);
});
```

### Context7 MCP

```
你: "查詢 Vue 3 Composition API 官方文檔"

Claude: [自動啟用 Context7 MCP]
根據 Vue 3 官方文檔...
```

### Serena MCP

```
你: "重命名所有 getUserData 為 fetchUserData"

Claude: [自動啟用 Serena MCP]
使用語義重構工具執行全域重命名...
```

## ✅ 檢查清單

完成以下步驟確保 MCP Servers 正常運作：

- [x] 已更新 `~/.config/claude-code/settings.json`
- [x] JSON 格式驗證通過
- [x] 4 個 MCP Servers 已配置
- [x] NPX 可用
- [x] Chromium 已安裝
- [ ] **已重啟 Claude Code** ⬅️ 你需要做這一步
- [ ] **已驗證 MCP Servers 顯示** ⬅️ 重啟後檢查
- [ ] **已測試 Playwright 功能** ⬅️ 測試是否正常工作

## 🎉 完成後

MCP Servers 配置完成並成功啟用後，你可以：

1. **執行 E2E 測試**
   ```bash
   npm run test:e2e
   npm run test:e2e:ui
   ```

2. **查詢框架文檔**
   ```
   "查詢 Playwright 最佳實踐"
   ```

3. **重構程式碼**
   ```
   "使用 Serena 重命名這個函數"
   ```

4. **除錯網頁**
   ```
   "使用 Chrome DevTools 分析效能"
   ```

---

**配置檔案**: `~/.config/claude-code/settings.json`
**檢查腳本**: `./scripts/check-mcp-servers.sh`
**更新日期**: 2025-11-04
**狀態**: ✅ 準備就緒，等待重啟 Claude Code
