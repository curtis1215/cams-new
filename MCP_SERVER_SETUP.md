# MCP Server 配置指南

**日期**: 2025-11-04
**狀態**: ✅ 配置完成並修正

## 🎉 重要更新 (最新)

**問題**: 使用錯誤的套件名稱和配置方式導致 MCP servers 無法正常載入

**解決**: 已改用 **SuperClaude 官方配置**，修正以下問題：
1. ✅ Playwright: 移除 `-y` 參數
2. ✅ Context7: 改用正確套件 `@upstash/context7-mcp@latest`
3. ✅ Serena: 改用 `uvx` 從 GitHub 安裝

**現在應該可以正常運作了！** 🚀

## 🔧 問題解決歷程

### 原始問題
重啟 Claude Code 後看不到 Playwright MCP server

### 根本原因 #1
MCP server 配置需要在 Claude Code 的主要配置檔案中：
- **正確位置**: `~/.config/claude-code/settings.json`
- **錯誤位置**: `~/.config/claude-code/mcp_config.json` (無效)

### 根本原因 #2 (最新發現)
配置雖然在正確位置，但使用了錯誤的套件名稱和參數：
- Playwright 不應該有 `-y` 參數
- Context7 套件名稱應該是 `@upstash/context7-mcp@latest`
- Serena 應該用 `uvx` 而不是 `npx`

### 解決方案
✅ 已更新 `~/.config/claude-code/settings.json`，使用 SuperClaude 官方配置：

```json
{
  "mcpServers": {
    "chrome-devtools": { ... },  // 已存在
    "playwright": { ... },        // 新增 ✅
    "context7": { ... },          // 新增 ✅
    "serena": { ... }             // 新增 ✅
  }
}
```

## 🎯 已配置的 MCP Servers

### 1. Playwright (⚠️ 已修正)
```json
"playwright": {
  "command": "npx",
  "args": ["@playwright/mcp@latest"]
}
```
**用途**: 瀏覽器自動化與 E2E 測試
**重要**: 不需要 `-y` 參數

### 2. Context7 (⚠️ 已修正套件名稱)
```json
"context7": {
  "command": "npx",
  "args": ["-y", "@upstash/context7-mcp@latest"]
}
```
**用途**: 官方文檔查詢和框架指南
**重要**: 正確套件名稱為 `@upstash/context7-mcp@latest`

### 3. Serena (⚠️ 已改用 uvx)
```json
"serena": {
  "command": "uvx",
  "args": [
    "--from",
    "git+https://github.com/oraios/serena",
    "serena",
    "start-mcp-server",
    "--context",
    "ide-assistant"
  ]
}
```
**用途**: 專案記憶與語義程式碼操作
**重要**: 使用 `uvx` 命令從 GitHub 安裝，不是 npm 套件

### 4. Chrome DevTools (已存在)
```json
"chrome-devtools": {
  "command": "npx",
  "args": [
    "chrome-devtools-mcp@latest",
    "--headless",
    "--isolated",
    "--executablePath",
    "/snap/bin/chromium"
  ]
}
```
**用途**: 瀏覽器除錯與效能分析

## 🚀 啟用 MCP Servers

### 步驟 1: 重啟 Claude Code

```bash
# 完全退出 Claude Code
# 然後重新啟動
claude-code
```

### 步驟 2: 驗證 MCP Servers 是否載入

重啟後，在 Claude Code 中你應該能看到以下 MCP servers：

```
可用的 MCP Servers:
✅ playwright
✅ context7
✅ serena
✅ chrome-devtools
```

### 步驟 3: 測試 Playwright MCP

在 Claude Code 中輸入：

```
"使用 Playwright 測試監控頁面"
```

或

```
"幫我寫一個 E2E 測試來驗證訂單篩選功能"
```

Playwright MCP 應該會自動啟用。

## 🔍 驗證方法

### 方法 1: 查看 Claude Code 啟動日誌

重啟 Claude Code 時，注意終端輸出，應該會看到：

```
Loading MCP servers...
✓ playwright
✓ context7
✓ serena
✓ chrome-devtools
```

### 方法 2: 使用 MCP 工具

在 Claude Code 對話中，當你提到特定關鍵字時，對應的 MCP server 應該會被觸發：

| 關鍵字 | 觸發的 MCP Server |
|--------|------------------|
| "test login flow", "E2E test" | playwright |
| "React hooks 文檔", "Vue 3 API" | context7 |
| "find symbol", "rename function" | serena |
| "debug performance", "console errors" | chrome-devtools |

### 方法 3: 檢查工具可用性

嘗試使用 Playwright MCP 的工具函數（如果 Claude Code 支援列出工具）。

## 📝 配置檔案位置

### 主要配置（有效）
```
~/.config/claude-code/settings.json
```
這是 Claude Code 實際讀取的配置檔案。

### SuperClaude 配置（參考）
```
~/Dev/.venv/lib/python3.12/site-packages/superclaude/mcp/configs/
├── playwright.json
├── context7.json
├── serena.json
└── ...
```
這些是 SuperClaude 提供的預設配置模板。

### SuperClaude Metadata（記錄）
```
~/.claude/.superclaude-metadata.json
```
記錄已安裝的 MCP servers 和版本資訊。

## 🐛 故障排除

### 問題 1: 重啟後仍看不到 Playwright

**檢查步驟**：

1. 確認配置檔案格式正確
   ```bash
   cat ~/.config/claude-code/settings.json | jq .
   ```

2. 確認 npx 可用
   ```bash
   which npx
   npx --version
   ```

3. 手動測試 Playwright MCP
   ```bash
   npx -y @playwright/mcp@latest
   ```

### 問題 2: JSON 格式錯誤

如果 Claude Code 啟動失敗，可能是 JSON 格式問題：

```bash
# 驗證 JSON 格式
jq . ~/.config/claude-code/settings.json

# 如果有錯誤，備份並恢復
cp ~/.config/claude-code/settings.json ~/.config/claude-code/settings.json.backup
```

### 問題 3: MCP Server 啟動失敗

檢查 Claude Code 的日誌：

```bash
# 查看 Claude Code 日誌（如果有）
tail -f ~/.claude/logs/mcp-*.log
```

### 問題 4: 權限問題

確保配置檔案有正確的權限：

```bash
chmod 644 ~/.config/claude-code/settings.json
```

## 📚 MCP Server 使用範例

### Playwright MCP

```
你: "使用 Playwright 測試監控頁面的告警顯示"

Claude: [自動啟用 Playwright MCP]
我將為監控頁面創建 E2E 測試...
```

### Context7 MCP

```
你: "查詢 Vue 3 Composition API 的官方文檔"

Claude: [自動啟用 Context7 MCP]
根據 Vue 3 官方文檔...
```

### Serena MCP

```
你: "重命名 getUserData 函數為 fetchUserData"

Claude: [自動啟用 Serena MCP]
我將使用語義重構工具...
```

## 🔄 更新 MCP Servers

### 更新所有 MCP Servers

配置中使用 `@latest` 標籤，NPX 會自動使用最新版本：

```json
"args": ["-y", "@playwright/mcp@latest"]
```

### 手動更新特定版本

如果需要固定版本：

```json
"args": ["-y", "@playwright/mcp@1.2.3"]
```

### 清除 NPX 快取

如果需要強制更新：

```bash
# 清除 NPX 快取
rm -rf ~/.npm/_npx

# 重啟 Claude Code
```

## ✅ 驗證清單

- [x] 已更新 `~/.config/claude-code/settings.json`
- [x] 已添加 playwright MCP 配置
- [x] 已添加 context7 MCP 配置
- [x] 已添加 serena MCP 配置
- [ ] 已重啟 Claude Code
- [ ] 已驗證 Playwright MCP 可見
- [ ] 已測試 Playwright MCP 功能

## 🎯 下一步

1. **重啟 Claude Code**
   ```bash
   # 完全退出並重新啟動
   ```

2. **驗證 MCP Servers**
   - 查看是否顯示 playwright
   - 測試 Playwright 功能

3. **開始使用**
   - 執行 E2E 測試
   - 查詢官方文檔
   - 使用語義重構

## 📖 相關文檔

- **Playwright 使用**: `~/.claude/MCP_Playwright.md`
- **安裝指南**: `PLAYWRIGHT_SETUP.md`
- **E2E 測試**: `tests/e2e/README.md`
- **SuperClaude**: `~/.claude/CLAUDE.md`

---

**配置位置**: `~/.config/claude-code/settings.json`
**更新日期**: 2025-11-04
**狀態**: ✅ 配置完成，等待重啟驗證
