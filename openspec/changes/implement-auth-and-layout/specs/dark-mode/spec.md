# Spec: Dark Mode System (dark-mode)

## ADDED Requirements

### Requirement: DARKMODE-001 - Theme Toggle Control
The system MUST provide: 系統必須提供深色模式切換功能

#### Scenario: Header 中的主題切換按鈕
**Given** 使用者已登入並查看 Header
**When** Header 渲染完成
**Then** 應在右上角（使用者選單左側）顯示主題切換按鈕：
- 淺色模式時顯示 Moon 圖示
- 深色模式時顯示 Sun 圖示
- 使用 Button 元件（variant: `ghost`）
- 帶有 Tooltip 提示「切換主題」

#### Scenario: 點擊切換按鈕
**Given** 使用者在任何頁面
**When** 使用者點擊主題切換按鈕
**Then** 系統應：
1. 切換 `isDark` 狀態（true ↔ false）
2. 更新根元素的 `dark` class
3. 觸發 Tailwind dark mode
4. 保持在當前頁面（不重新載入）
5. 所有元件立即反應主題變化

---

### Requirement: DARKMODE-002 - Default Theme
The system MUST provide: 系統預設使用淺色模式

#### Scenario: 首次訪問系統
**Given** 使用者首次訪問系統（無任何主題設定）
**When** 應用程式初始化
**Then** 系統應：
- 預設為淺色模式（`isDark = false`）
- 根元素不包含 `dark` class
- 所有元件使用 light mode 樣式

#### Scenario: 初始主題狀態
**Given** 系統啟動
**When** App.vue 掛載
**Then** `useDark()` 應初始化為：
- `isPreferredDark` 偵測系統偏好（僅供參考）
- `isDark` 預設為 `false`（強制 light mode）

---

### Requirement: DARKMODE-003 - Theme Persistence
The system MUST provide: 主題偏好應在瀏覽器中持久化

#### Scenario: 主題設定儲存
**Given** 使用者切換主題
**When** `isDark` 狀態改變
**Then** 系統應：
- 使用 `@vueuse/core` 的 `useDark()` 自動儲存到 localStorage
- Key 為 `vueuse-color-scheme`
- 值為 `dark` 或 `light`

#### Scenario: 重新載入頁面後恢復主題
**Given** 使用者之前設定為深色模式
**When** 使用者重新載入頁面或關閉瀏覽器後重新開啟
**Then** 系統應：
1. 從 localStorage 讀取主題設定
2. 恢復為深色模式
3. 保持使用者的偏好設定

---

### Requirement: DARKMODE-004 - Tailwind Dark Mode Configuration
The system MUST provide: Tailwind CSS 必須正確配置深色模式

#### Scenario: Tailwind 配置策略
**Given** Tailwind 配置檔案 `tailwind.config.js`
**When** 定義 dark mode 策略
**Then** 必須使用 `class` 策略：
```javascript
module.exports = {
  darkMode: 'class', // 使用 class 而非 media query
  // ...
}
```

#### Scenario: CSS 變數定義
**Given** 全域樣式檔案（`src/assets/index.css`）
**When** 定義顏色系統
**Then** 必須包含 light 和 dark 兩套 CSS 變數：
```css
:root {
  /* Light mode colors */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  /* ... */
}

.dark {
  /* Dark mode colors */
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --primary: 217.2 91.2% 59.8%;
  /* ... */
}
```

---

### Requirement: DARKMODE-005 - Component Theme Adaptation
The system MUST provide: 所有元件必須支援深色模式

#### Scenario: shadcn/vue 元件自動適配
**Given** 使用 shadcn/vue 元件
**When** 主題切換為深色模式
**Then** 元件應：
- 自動使用 dark mode CSS 變數
- 不需要額外的樣式修改
- 保持設計一致性

#### Scenario: 自訂元件深色模式樣式
**Given** 建立自訂元件（非 shadcn/vue）
**When** 定義樣式
**Then** 必須使用 Tailwind `dark:` 前綴：
```vue
<div class="bg-white dark:bg-gray-900 text-black dark:text-white">
  <!-- 內容 -->
</div>
```

#### Scenario: 動態 class 綁定
**Given** App.vue 根元素
**When** `isDark` 狀態改變
**Then** 根元素應動態綁定 class：
```vue
<div :class="isDark ? 'dark' : ''">
  <!-- 應用內容 -->
</div>
```

---

### Requirement: DARKMODE-006 - Theme Transition Effects
The system MUST provide: 主題切換應有平滑過渡效果

#### Scenario: 顏色過渡
**Given** 使用者切換主題
**When** 主題狀態改變
**Then** 所有顏色變化應有過渡效果：
```css
* {
  transition: background-color 0.3s ease,
              color 0.3s ease,
              border-color 0.3s ease;
}
```

#### Scenario: 避免閃爍
**Given** 頁面重新載入
**When** 系統恢復儲存的主題
**Then** 應：
- 在 DOM 渲染前設定主題 class
- 避免 light → dark 閃爍
- 使用 `useDark()` 的內建機制

---

### Requirement: DARKMODE-007 - Accessibility Considerations
The system MUST provide: 深色模式必須符合無障礙標準

#### Scenario: 對比度要求
**Given** 定義深色模式顏色
**When** 選擇顏色組合
**Then** 必須滿足 WCAG AA 標準：
- 正文文字對比度 ≥ 4.5:1
- 大文字對比度 ≥ 3:1
- UI 元件對比度 ≥ 3:1

#### Scenario: 鍵盤操作
**Given** 使用者使用鍵盤
**When** 使用者按 Tab 鍵聚焦到主題切換按鈕
**Then** 按鈕應：
- 顯示清晰的焦點指示器
- 按 Enter 或 Space 可切換主題
- 符合無障礙標準

#### Scenario: 螢幕閱讀器支援
**Given** 使用者使用螢幕閱讀器
**When** 聚焦到主題切換按鈕
**Then** 應讀出：
- 當前主題狀態（如「深色模式」或「淺色模式」）
- 按鈕功能（「切換主題」）
- 使用 `aria-label` 或 `aria-labelledby`

---

### Requirement: DARKMODE-008 - Special Cases
The system MUST provide: 特殊元件的深色模式處理

#### Scenario: 登入頁面主題
**Given** 使用者在登入頁面
**When** 頁面渲染
**Then** 登入頁面應：
- 支援深色模式切換
- 保持主題設定（如果有）
- Card 元件正確適配深色背景

#### Scenario: 圖片和圖示適配
**Given** 頁面包含圖片或 Logo
**When** 切換到深色模式
**Then** 圖片應：
- 使用適當的深色模式版本（如果有）
- 或使用 `filter` 或 `mix-blend-mode` 調整
- 或使用 SVG 圖示（自動適配顏色）

#### Scenario: 第三方元件適配
**Given** 使用第三方元件（如 ECharts、圖表庫）
**When** 主題切換
**Then** 系統應：
- 預留主題切換 API
- 傳遞當前主題給第三方元件
- 確保第三方元件正確渲染

---

### Requirement: DARKMODE-009 - Testing Requirements
The system MUST provide: 深色模式必須通過完整測試

#### Scenario: 功能測試
**Given** 測試深色模式功能
**When** 執行測試套件
**Then** 必須測試：
- 主題切換按鈕正常運作
- 主題狀態正確持久化
- 所有頁面在兩種模式下正確顯示
- 路由切換時主題保持不變

#### Scenario: 視覺回歸測試
**Given** 執行 E2E 測試
**When** 測試深色模式
**Then** 應截圖比對：
- 登入頁面（light/dark）
- 主要佈局（light/dark）
- 各個主要頁面（light/dark）
- 確保無視覺錯誤

---

## Cross-References

本規格與以下規格相關：
- **auth** - 登入頁面的主題適配
- **layout** - Header 主題切換按鈕、整體佈局適配
- **routing** - 路由切換時保持主題狀態

## Testing Checklist

- [ ] 系統預設為淺色模式
- [ ] Header 顯示主題切換按鈕
- [ ] 點擊按鈕正確切換主題
- [ ] 主題切換有平滑過渡效果
- [ ] 主題設定正確儲存到 localStorage
- [ ] 重新載入後恢復上次主題設定
- [ ] 所有 shadcn/vue 元件正確適配深色模式
- [ ] 自訂元件使用 `dark:` 前綴正確適配
- [ ] 登入頁面在兩種模式下正常顯示
- [ ] 所有頁面在兩種模式下正常顯示
- [ ] 路由切換時主題保持不變
- [ ] 對比度符合 WCAG AA 標準
- [ ] 鍵盤操作正常
- [ ] 螢幕閱讀器正確讀出主題狀態
- [ ] 無主題切換閃爍問題

## Implementation Notes

**技術實作**：
```typescript
// App.vue
import { useDark, useToggle } from '@vueuse/core'

const isDark = useDark({
  initialValue: 'light', // 預設淺色模式
  storageKey: 'vueuse-color-scheme'
})

const toggleDark = useToggle(isDark)
```

**CSS 過渡**：
```css
/* 全域樣式 */
* {
  transition: background-color 0.3s ease,
              color 0.3s ease,
              border-color 0.3s ease;
}
```

**shadcn/vue 顏色系統**：
- 使用 `@shadcn-vue/cli` 生成的預設主題
- 所有顏色使用 CSS 變數
- 自動支援 light/dark 切換

**效能考量**：
- 使用 CSS 變數（無需重新渲染）
- 過渡效果使用 CSS（無 JS 開銷）
- localStorage 讀寫由 VueUse 優化
