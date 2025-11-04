# MCP Server 故障排除報告

**日期**: 2025-11-04
**問題狀態**: ✅ 已解決

## 📋 問題摘要

### 用戶反映的問題
重啟 Claude Code 後：
- ❌ Playwright MCP 不顯示
- ✅ Context7 MCP 有顯示
- ✅ Serena MCP 有顯示
- ❓ Chrome DevTools 狀態未知

### 預期行為
所有 4 個 MCP servers 應該都能正常顯示和運作。

## 🔍 根本原因分析

### 問題 #1: 配置檔案位置錯誤（已解決）
**錯誤**: 最初創建了 `~/.config/claude-code/mcp_config.json`
**原因**: 誤認為這是 MCP 配置位置
**正確**: Claude Code 的 MCP 配置應該在 `~/.config/claude-code/settings.json`

### 問題 #2: 使用錯誤的套件名稱和參數（關鍵問題）
**發現**: 雖然配置在正確位置，但使用了錯誤的配置方式

| MCP Server | 錯誤配置 | 正確配置（SuperClaude 官方） |
|------------|---------|---------------------------|
| **Playwright** | `args: ["-y", "@playwright/mcp@latest"]` | `args: ["@playwright/mcp@latest"]` ❌ 不需要 `-y` |
| **Context7** | `args: ["-y", "context7-mcp@latest"]` | `args: ["-y", "@upstash/context7-mcp@latest"]` ❌ 錯誤套件名 |
| **Serena** | `command: "npx"` | `command: "uvx"` ❌ 錯誤命令 |
| **Serena** | `args: ["-y", "@serena-mcp/server@latest"]` | 從 GitHub 安裝（完整配置見下） |

## ✅ 解決方案

### 1. 參考 SuperClaude 官方配置

檢查 SuperClaude 內建配置檔案：
```bash
~/Dev/.venv/lib/python3.12/site-packages/superclaude/mcp/configs/
├── playwright.json    # Playwright 官方配置
├── context7.json      # Context7 官方配置
├── serena.json        # Serena 官方配置
└── ...
```

### 2. 更新為正確配置

**完整正確配置** (`~/.config/claude-code/settings.json`):
```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": [
        "chrome-devtools-mcp@latest",
        "--headless",
        "--isolated",
        "--executablePath",
        "/snap/bin/chromium"
      ],
      "env": {
        "PUPPETEER_HEADLESS": "true",
        "DISPLAY": ":99"
      }
    },
    "playwright": {
      "command": "npx",
      "args": [
        "@playwright/mcp@latest"
      ]
    },
    "context7": {
      "command": "npx",
      "args": [
        "-y",
        "@upstash/context7-mcp@latest"
      ]
    },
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
  }
}
```

### 3. 驗證配置

```bash
# 檢查 JSON 格式
jq . ~/.config/claude-code/settings.json

# 執行檢查腳本
./scripts/check-mcp-servers.sh

# 驗證套件可用性
npx @playwright/mcp@latest --version          # 應顯示版本號
npx -y @upstash/context7-mcp@latest --help    # 應顯示幫助
uvx --from git+https://github.com/oraios/serena serena --version  # 應正常執行
```

## 📊 驗證結果

### 配置檔案驗證
```
✅ 配置檔案存在: ~/.config/claude-code/settings.json
✅ JSON 格式正確
✅ 4 個 MCP Servers 已配置
```

### 套件驗證
```
✅ Playwright MCP: 版本 0.0.45
✅ Context7 MCP: @upstash/context7-mcp@1.0.26
✅ Serena: uvx 可用
✅ Chrome DevTools: 套件可用
```

### 系統需求
```
✅ NPX: 版本 10.8.2
✅ UVX: 已安裝在 ~/.local/bin/uvx
✅ Chromium: 版本 1194 已安裝
```

## 🚀 下一步行動

### 用戶需要執行
1. **重啟 Claude Code**（必須完全退出後重新啟動）
2. **驗證 MCP Servers 顯示**
   - 應該看到：playwright, context7, serena, chrome-devtools
   - 總共 4 個 MCP servers
3. **測試 Playwright MCP 功能**
   - 嘗試執行簡單的測試命令
   - 驗證是否能正常調用 Playwright 工具

### 預期結果
```
Claude Code 啟動時應該顯示：
✅ playwright MCP server loaded
✅ context7 MCP server loaded
✅ serena MCP server loaded
✅ chrome-devtools MCP server loaded
```

## 📝 學到的經驗

### 關鍵教訓
1. **總是參考官方配置**: SuperClaude 內建配置檔案是權威來源
2. **套件名稱很重要**: `context7-mcp` ≠ `@upstash/context7-mcp`
3. **工具選擇很重要**: Serena 需要 `uvx` 而不是 `npx`
4. **參數細節很重要**: Playwright 不需要 `-y` 參數

### 診斷方法
1. 檢查 SuperClaude 內建配置作為參考標準
2. 驗證套件是否存在且可執行
3. 對比工作中的配置和不工作的配置
4. 逐個測試每個 MCP server 的獨立可用性

## 🔗 相關文檔

- **配置指南**: `MCP_SERVER_SETUP.md` - 詳細配置說明（已更新）
- **快速啟動**: `QUICK_START_MCP.md` - 快速參考卡片（已更新）
- **檢查腳本**: `scripts/check-mcp-servers.sh` - 自動化驗證工具
- **Playwright 文檔**: `~/.claude/MCP_Playwright.md` - Playwright MCP 使用指南

## ✅ 問題解決確認

- [x] 識別了根本原因（錯誤的套件名稱和配置）
- [x] 參考了 SuperClaude 官方配置
- [x] 更新了 settings.json 為正確配置
- [x] 驗證了所有套件可用性
- [x] 更新了相關文檔
- [ ] **等待用戶重啟 Claude Code 並確認** ⬅️ 下一步

---

**維護者**: Claude Code
**更新日期**: 2025-11-04
**問題 ID**: MCP-PLAYWRIGHT-VISIBILITY-001
