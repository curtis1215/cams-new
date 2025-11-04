# Playwright MCP 最終解決方案

**日期**: 2025-11-04
**狀態**: ✅ 已解決

## 問題追蹤

### 原始問題
用戶多次重啟 Claude Code 後，只能看到 context7 和 serena，看不到 playwright。

### 根本原因
**配置位置誤解**：Claude Code 主要讀取 `~/.claude.json`，而不是 `~/.config/claude-code/settings.json`。

手動編輯 settings.json 並不會被 Claude Code 識別，必須使用 **Claude CLI** 命令來管理 MCP servers。

## 正確解決方法

### 使用 Claude CLI 添加 MCP Server

```bash
# 正確的命令格式（使用 -- 分隔選項和命令）
claude mcp add -s user playwright -- npx -y @playwright/mcp@latest
```

### 驗證安裝

```bash
# 列出所有 MCP servers 並檢查健康狀態
claude mcp list
```

**預期輸出**:
```
Checking MCP server health...

context7: npx -y @upstash/context7-mcp - ✓ Connected
serena: uvx --from git+https://github.com/oraios/serena serena start-mcp-server --context ide-assistant --enable-web-dashboard false --enable-gui-log-window false - ✓ Connected
playwright: npx -y @playwright/mcp@latest - ✓ Connected
```

## 配置文件說明

### `~/.claude.json` (主要配置)
這是 Claude Code **實際讀取**的配置文件：
```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"],
      "env": {}
    },
    "context7": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"],
      "env": {}
    },
    "serena": {
      "type": "stdio",
      "command": "uvx",
      "args": [
        "--from",
        "git+https://github.com/oraios/serena",
        "serena",
        "start-mcp-server",
        "--context",
        "ide-assistant",
        "--enable-web-dashboard",
        "false",
        "--enable-gui-log-window",
        "false"
      ],
      "env": {}
    }
  }
}
```

### `~/.config/claude-code/settings.json` (可能用於其他目的)
此文件可能用於 VSCode extension 或其他配置，但 Claude Code CLI **不主要使用它**來載入 MCP servers。

## 關鍵學習

### 1. 使用 Claude CLI 管理 MCP Servers
❌ **錯誤做法**: 手動編輯 `settings.json`
✅ **正確做法**: 使用 `claude mcp add` 命令

### 2. Claude CLI 命令語法
```bash
# 基本格式
claude mcp add [選項] <server名稱> -- <命令> [命令參數...]

# 選項
-s user    # 用戶級別配置（推薦）
-s local   # 本地專案配置
-s project # 專案配置

# 範例
claude mcp add -s user playwright -- npx -y @playwright/mcp@latest
claude mcp add -s user context7 -- npx -y @upstash/context7-mcp@latest
```

### 3. 配置結構要求
Claude MCP servers 需要以下欄位：
- `type`: "stdio"（標準輸入輸出）、"sse"（Server-Sent Events）、"http"
- `command`: 執行命令（如 npx, uvx）
- `args`: 命令參數陣列
- `env`: 環境變數物件

## 其他 MCP 管理命令

```bash
# 列出所有 MCP servers
claude mcp list

# 移除 MCP server
claude mcp remove <server名稱>

# 查看 MCP 幫助
claude mcp --help
```

## 下一步

### 如果 Playwright 仍不顯示

1. **確認 CLI 配置**:
```bash
claude mcp list
```
應該顯示 playwright 且狀態為 ✓ Connected

2. **完全重啟 Claude Code**:
   - 完全退出 Claude Code（不只是關閉視窗）
   - 重新啟動

3. **檢查 Claude Code 版本**:
```bash
claude --version
```
確保使用最新版本

4. **查看啟動日誌**:
```bash
tail -f ~/.claude/debug/*.log
```
啟動時查看是否有 MCP server 載入錯誤

## 測試 Playwright MCP

重啟後，在 Claude Code 中測試：

```
使用 Playwright 測試監控頁面
```

或

```
幫我寫一個 E2E 測試來驗證登入流程
```

Playwright MCP 應該會自動啟用並開始工作。

## 結論

問題的核心是：
1. Claude Code 使用 `~/.claude.json` 作為主要配置
2. 必須用 `claude mcp add` 命令來正確添加 MCP servers
3. 手動編輯 settings.json 不會被 Claude Code 識別

現在配置應該是正確的，`claude mcp list` 顯示 playwright 已連接。**請重啟 Claude Code** 並測試是否能看到 playwright MCP。

---

**配置檔案**: `~/.claude.json`
**管理命令**: `claude mcp add/list/remove`
**更新日期**: 2025-11-04
**狀態**: ✅ 已通過 CLI 正確配置
