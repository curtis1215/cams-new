# Design Document: implement-auth-and-layout

## 架構設計

### 系統層級架構

```
┌─────────────────────────────────────────────────┐
│                   App.vue                       │
│  ┌───────────────────────────────────────────┐  │
│  │  Database Initialization Layer            │  │
│  └───────────────────────────────────────────┘  │
│                      │                          │
│                      ▼                          │
│  ┌───────────────────────────────────────────┐  │
│  │     Router Guard (Auth Check)             │  │
│  └───────────────────────────────────────────┘  │
│              │                    │              │
│              ▼                    ▼              │
│      LoginView.vue         MainLayout.vue       │
│                                   │              │
│                    ┌──────────────┴─────────┐   │
│                    ▼                        ▼   │
│              AppHeader              AppSidebar  │
│                                                  │
│                         ▼                        │
│                   <router-view>                  │
└─────────────────────────────────────────────────┘
```

### 元件層級設計

#### 1. 身份驗證流程

```
使用者訪問 → Router Guard → 檢查 Session
                               │
                    ┌──────────┴──────────┐
                    ▼                     ▼
              Session 存在           Session 不存在
                    │                     │
                    ▼                     ▼
            允許訪問頁面            重導向到 /login
                                         │
                                         ▼
                                   LoginView.vue
                                         │
                    ┌────────────────────┴────────────┐
                    ▼                                 ▼
            Google OAuth 登入                  管理員密碼登入
                    │                                 │
                    └────────────┬───────────────────┘
                                 ▼
                         儲存 Session + Token
                                 │
                                 ▼
                        重導向到 /monitor/dashboard
```

#### 2. 佈局元件結構

```
MainLayout.vue
├─ AppHeader.vue (position: fixed, top: 0, z-index: 1000)
│  ├─ Logo & Title (左側)
│  ├─ Dark Mode Toggle (右側)
│  └─ DropdownMenu (右側)
│     └─ DropdownMenuItem (Logout)
│
└─ Content Wrapper (mt-[64px])
   ├─ AppSidebar.vue (position: fixed, left: 0, w-64)
   │  └─ ScrollArea
   │     └─ Collapsible Navigation Menu
   │        ├─ 監控管理 (Collapsible)
   │        ├─ 訂單管理 (Collapsible)
   │        ├─ 錢包管理 (Collapsible)
   │        ├─ 財務管理 (Collapsible)
   │        ├─ 參數管理 (Collapsible)
   │        └─ 系統管理 (Collapsible)
   │
   └─ Main Content (ml-64, p-6)
      └─ <router-view />
```

## 技術決策

### 1. 狀態管理策略

**Session 管理**
- 使用 sessionStorage 儲存使用者資訊
- 不使用 Pinia Store（簡化架構）
- 登入時儲存：`{ username, token, loginTime, provider? }`
- 登出時清除所有 session 資料

**理由**：
- 簡化實作，減少狀態管理複雜度
- Session 資料簡單，不需要響應式全域狀態
- 安全性考量：sessionStorage 在關閉瀏覽器後自動清除

### 2. 路由守衛實作

```typescript
// router/index.ts
router.beforeEach((to, from, next) => {
  const user = sessionStorage.getItem('user')
  const isLoginPage = to.path === '/login'

  if (!user && !isLoginPage) {
    // 未登入且非登入頁 → 重導向到登入頁
    next('/login')
  } else if (user && isLoginPage) {
    // 已登入且訪問登入頁 → 重導向到首頁
    next('/monitor/dashboard')
  } else {
    // 其他情況正常放行
    next()
  }
})
```

### 3. shadcn/vue 元件選擇

**登入頁面**
- Card - 登入表單容器
- Input - 使用者名稱、密碼輸入
- Button - 登入、Google OAuth 按鈕
- Label - 表單標籤

**Header**
- DropdownMenu - 使用者選單
- Button - Dark Mode Toggle
- Avatar - 使用者頭像

**Sidebar**
- ScrollArea - 可捲動導航區域
- Collapsible - 折疊式選單群組
- Button (variant: ghost) - 導航項目

**共通**
- Icons (lucide-vue-next) - 所有圖示

### 4. Dark Mode 實作策略

**Tailwind 配置**
```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class', // 使用 class 策略
  // ...
}
```

**實作方式**
1. 使用 `@vueuse/core` 的 `useDark()` 管理深色模式狀態
2. 在 App.vue 根元素動態添加 `dark` class
3. 所有元件使用 Tailwind `dark:` 前綴定義深色模式樣式
4. shadcn/vue 元件自動支援深色模式

**範例**
```vue
<div :class="isDark ? 'dark' : ''">
  <div class="bg-background text-foreground">
    <!-- 自動根據 dark class 切換顏色 -->
  </div>
</div>
```

## 資料流設計

### 1. 登入流程資料流

```
LoginView.vue
     │
     ├─ handleLogin(username, password)
     │      │
     │      ├─ 驗證輸入
     │      ├─ 模擬 API 呼叫
     │      ├─ sessionStorage.setItem('user', userData)
     │      └─ router.push('/monitor/dashboard')
     │
     └─ handleGoogleLogin()
            │
            ├─ 模擬 Google OAuth
            ├─ sessionStorage.setItem('user', userData)
            └─ router.push('/monitor/dashboard')
```

### 2. 登出流程資料流

```
AppHeader.vue
     │
     └─ DropdownMenu → Logout Item
            │
            ├─ handleLogout()
            │      │
            │      ├─ sessionStorage.removeItem('user')
            │      └─ router.push('/login')
```

### 3. 導航流程資料流

```
AppSidebar.vue
     │
     ├─ 監聽 route.path 變化
     ├─ 計算 selectedKeys (當前選中項目)
     ├─ 計算 openKeys (展開的群組)
     │
     └─ Navigation Item Click
            │
            └─ router.push(targetPath)
```

## UI/UX 設計原則

### 1. 響應式斷點

```
Mobile:   < 768px  (隱藏 Sidebar，顯示 Hamburger Menu)
Tablet:   768px - 1024px (可切換 Sidebar 顯示)
Desktop:  > 1024px (固定顯示 Sidebar)
```

**階段 1 實作**：僅實作 Desktop 版本（> 1024px）
**階段 2 考慮**：Mobile/Tablet 適配（未來迭代）

### 2. 顏色系統

使用 shadcn/vue 預設顏色系統：

```css
/* Light Mode */
--background: 0 0% 100%;
--foreground: 222.2 84% 4.9%;
--primary: 221.2 83.2% 53.3%;
--secondary: 210 40% 96.1%;
/* ... */

/* Dark Mode */
.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --primary: 217.2 91.2% 59.8%;
  --secondary: 217.2 32.6% 17.5%;
  /* ... */
}
```

### 3. 間距系統

- Header 高度：`64px`
- Sidebar 寬度：`256px` (w-64)
- 主要內容 padding：`24px` (p-6)
- 元件間距：遵循 Tailwind spacing scale (4px 基準)

## 效能考量

### 1. 路由懶加載

所有頁面元件使用動態導入：
```typescript
{
  path: '/monitor/dashboard',
  component: () => import('@/views/monitor/DashboardView.vue')
}
```

### 2. 元件優化

- Sidebar 導航項目使用 `v-memo` 優化重渲染
- Header 使用者選單使用 `lazy` 載入
- ScrollArea 使用虛擬滾動（僅在項目過多時）

### 3. Session 檢查優化

- Router guard 使用 sessionStorage 直接讀取（無響應式開銷）
- 避免在每次路由變化時觸發不必要的重新渲染

## 安全性考量

### 1. Session 管理

- **XSS 防護**：不在 localStorage 儲存敏感資訊
- **CSRF 防護**：預留 token 機制（未來對接後端時使用）
- **Session 過期**：sessionStorage 在關閉瀏覽器後自動清除

### 2. 路由保護

- 所有受保護路由需通過 Router Guard 驗證
- 未登入使用者強制重導向到登入頁
- 已登入使用者無法訪問登入頁

### 3. 輸入驗證

- 登入表單進行基本驗證（非空、格式檢查）
- 使用 zod 或類似工具進行 schema 驗證（可選）

## 測試策略

### 1. 單元測試

- **Session Utils** 測試
- **Router Guard** 邏輯測試
- **Dark Mode Toggle** 邏輯測試

### 2. 整合測試

- 登入流程完整測試
- 導航流程測試
- 登出流程測試

### 3. E2E 測試 (Playwright)

- 使用者完整登入登出流程
- 導航切換測試
- Dark Mode 切換測試
- 響應式佈局測試

## 未來擴展考量

### 1. 權限管理

預留權限控制架構：
```typescript
interface User {
  username: string
  token: string
  roles?: string[]      // 角色
  permissions?: string[] // 權限
}
```

### 2. 國際化 (i18n)

所有文字預留 i18n key 結構：
```typescript
// 使用 computed 而非硬編碼文字
const title = computed(() => t('auth.login.title'))
```

### 3. Mobile 適配

預留 Sidebar 折疊邏輯：
```typescript
const isSidebarOpen = ref(false)
const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}
```

## 元件 API 設計

### AppHeader.vue

```typescript
interface AppHeaderProps {
  username: string
  onLogout: () => void
}

interface AppHeaderEmits {
  (e: 'theme-toggle', isDark: boolean): void
}
```

### AppSidebar.vue

```typescript
interface AppSidebarProps {
  currentPath: string
}

interface NavigationItem {
  key: string
  label: string
  icon: Component
  path?: string
  children?: NavigationItem[]
}
```

### LoginView.vue

```typescript
interface LoginFormData {
  username: string
  password: string
}

interface LoginEmits {
  (e: 'login-success', user: User): void
  (e: 'login-error', error: Error): void
}
```

## 依賴項清單

### 新增依賴

```json
{
  "dependencies": {
    "@vueuse/core": "^10.0.0",        // useDark, useToggle
    "lucide-vue-next": "^0.300.0"     // Icons
  },
  "devDependencies": {
    // 已存在，無需新增
  }
}
```

### shadcn/vue 元件清單

需要安裝/生成的元件：
- Button ✓ (已存在)
- Card
- Input
- Label
- DropdownMenu
- ScrollArea
- Collapsible
- Avatar
- Separator

## 實作順序建議

1. **Router 基礎** → 建立完整路由定義
2. **Auth System** → 登入頁面、Session 管理、Router Guard
3. **Layout Structure** → MainLayout、AppHeader、AppSidebar
4. **Navigation** → Sidebar 導航邏輯與綁定
5. **Dark Mode** → 主題切換與適配
6. **Polish** → 細節優化、測試、文檔

## 參考資料

- [shadcn/vue 官方文檔](https://www.shadcn-vue.com/)
- [Vue Router 官方文檔](https://router.vuejs.org/)
- [VueUse 文檔](https://vueuse.org/)
- [Tailwind CSS Dark Mode](https://tailwindcss.com/docs/dark-mode)
