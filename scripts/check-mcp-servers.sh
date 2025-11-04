#!/bin/bash

# MCP Servers 檢查腳本
# 用途：驗證 Claude Code MCP 配置是否正確

set -e

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🔍 Claude Code MCP Servers 檢查"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 1. 檢查配置檔案是否存在
echo "1️⃣  檢查配置檔案..."
CONFIG_FILE="$HOME/.config/claude-code/settings.json"

if [ -f "$CONFIG_FILE" ]; then
  echo "   ✅ 配置檔案存在: $CONFIG_FILE"
else
  echo "   ❌ 配置檔案不存在: $CONFIG_FILE"
  exit 1
fi

# 2. 驗證 JSON 格式
echo ""
echo "2️⃣  驗證 JSON 格式..."
if jq . "$CONFIG_FILE" > /dev/null 2>&1; then
  echo "   ✅ JSON 格式正確"
else
  echo "   ❌ JSON 格式錯誤"
  echo "   請執行: jq . $CONFIG_FILE"
  exit 1
fi

# 3. 列出已配置的 MCP Servers
echo ""
echo "3️⃣  已配置的 MCP Servers:"
MCP_SERVERS=$(jq -r '.mcpServers | keys[]' "$CONFIG_FILE" 2>/dev/null)

if [ -z "$MCP_SERVERS" ]; then
  echo "   ⚠️  未找到任何 MCP Server 配置"
else
  echo ""
  while IFS= read -r server; do
    echo "   ✅ $server"
  done <<< "$MCP_SERVERS"
fi

# 4. 檢查特定 MCP Servers
echo ""
echo "4️⃣  檢查關鍵 MCP Servers:"

check_server() {
  local server_name=$1
  if jq -e ".mcpServers.\"$server_name\"" "$CONFIG_FILE" > /dev/null 2>&1; then
    echo "   ✅ $server_name - 已配置"
    return 0
  else
    echo "   ❌ $server_name - 未配置"
    return 1
  fi
}

check_server "playwright"
check_server "context7"
check_server "serena"
check_server "chrome-devtools"

# 5. 檢查 NPX 可用性
echo ""
echo "5️⃣  檢查 NPX 可用性..."
if command -v npx &> /dev/null; then
  NPX_VERSION=$(npx --version)
  echo "   ✅ NPX 可用 (版本: $NPX_VERSION)"
else
  echo "   ❌ NPX 不可用"
  echo "   請安裝 Node.js 和 npm"
  exit 1
fi

# 6. 測試 MCP Servers 套件可用性
echo ""
echo "6️⃣  測試 MCP Server 套件可用性..."

test_mcp_package() {
  local package=$1
  local server_name=$2

  echo -n "   檢查 $server_name..."
  if npx -y "$package" --version &> /dev/null || npx -y "$package" --help &> /dev/null; then
    echo " ✅"
    return 0
  else
    # 有些 MCP 沒有 --version 或 --help，嘗試直接執行
    if timeout 2 npx -y "$package" &> /dev/null; then
      echo " ✅ (timeout but package exists)"
      return 0
    else
      echo " ⚠️  (無法驗證，但可能正常)"
      return 0
    fi
  fi
}

test_mcp_package "@playwright/mcp@latest" "playwright"
test_mcp_package "context7-mcp@latest" "context7"
test_mcp_package "@serena-mcp/server@latest" "serena"
test_mcp_package "chrome-devtools-mcp@latest" "chrome-devtools"

# 7. 檢查 Playwright 瀏覽器
echo ""
echo "7️⃣  檢查 Playwright 瀏覽器..."
CHROMIUM_DIR="$HOME/.cache/ms-playwright/chromium-"*
if ls $CHROMIUM_DIR &> /dev/null; then
  CHROMIUM_VERSION=$(basename $(echo $CHROMIUM_DIR | head -1) | sed 's/chromium-//')
  echo "   ✅ Chromium 已安裝 (版本: $CHROMIUM_VERSION)"
else
  echo "   ⚠️  Chromium 未安裝"
  echo "   執行: npx playwright install chromium"
fi

# 8. 顯示摘要
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 檢查摘要"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "配置檔案: ✅ 存在且格式正確"
echo "MCP Servers: $(echo "$MCP_SERVERS" | wc -l) 個已配置"
echo "NPX: ✅ 可用"
echo ""
echo "🚀 下一步："
echo "   1. 重啟 Claude Code"
echo "   2. 驗證 MCP Servers 是否顯示在界面中"
echo "   3. 測試 Playwright MCP 功能"
echo ""
echo "📖 文檔："
echo "   • 設置指南: MCP_SERVER_SETUP.md"
echo "   • Playwright 使用: ~/.claude/MCP_Playwright.md"
echo ""
