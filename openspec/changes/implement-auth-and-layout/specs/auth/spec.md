# Spec: Authentication System (auth)

## ADDED Requirements

### Requirement: AUTH-001 - Login Page
The system MUST provide: Users MUST be able to透過專用登入頁面進入系統

#### Scenario: 使用者訪問未登入頁面時自動重導向
**Given** 使用者未登入（sessionStorage 無 user 資料）
**When** 使用者訪問任何受保護路由（如 `/monitor/dashboard`）
**Then** 系統自動重導向到 `/login` 頁面

#### Scenario: 登入頁面顯示正確元素
**Given** 使用者訪問 `/login` 頁面
**When** 頁面載入完成
**Then** 頁面應顯示：
- 系統標題「CAMS 監控系統」
- Google OAuth 登入按鈕
- 「或」分隔線
- 「管理員登入」展開按鈕
- 點擊後顯示使用者名稱和密碼輸入框

#### Scenario: 已登入使用者訪問登入頁面時自動重導向
**Given** 使用者已登入（sessionStorage 存在 user 資料）
**When** 使用者訪問 `/login` 頁面
**Then** 系統自動重導向到 `/monitor/dashboard` 頁面

---

### Requirement: AUTH-002 - Google OAuth Login (Simulated)
The system MUST provide: Users MUST be able to透過 Google OAuth 登入系統（模擬實作）

#### Scenario: 成功透過 Google OAuth 登入
**Given** 使用者在登入頁面
**When** 使用者點擊「Google 登入」按鈕
**Then** 系統應：
1. 顯示載入狀態（按鈕 loading）
2. 模擬 Google OAuth 流程（延遲 1 秒）
3. 將使用者資料儲存到 sessionStorage
   ```json
   {
     "username": "google_user@gmail.com",
     "token": "mock-google-token",
     "loginTime": "2025-01-15T10:30:00.000Z",
     "provider": "google"
   }
   ```
4. 顯示成功訊息
5. 重導向到 `/monitor/dashboard`

#### Scenario: Google OAuth 登入失敗處理
**Given** 使用者點擊 Google 登入按鈕
**When** 模擬登入過程發生錯誤
**Then** 系統應：
1. 停止載入狀態
2. 顯示錯誤訊息
3. 不儲存任何 session 資料
4. 保持在登入頁面

---

### Requirement: AUTH-003 - Admin Login with Credentials
The system MUST provide: Users MUST be able to透過管理員帳號密碼登入系統

#### Scenario: 展開管理員登入表單
**Given** 使用者在登入頁面
**When** 使用者點擊「管理員登入」按鈕
**Then** 系統應顯示包含以下欄位的登入表單：
- 使用者名稱輸入框（必填，帶 icon）
- 密碼輸入框（必填，密碼遮蔽，帶 icon）
- 登入按鈕

#### Scenario: 成功使用管理員帳號登入
**Given** 使用者已展開管理員登入表單
**When** 使用者輸入：
- 使用者名稱：`admin`
- 密碼：`password123`
**And** 點擊登入按鈕
**Then** 系統應：
1. 驗證輸入欄位非空
2. 顯示載入狀態
3. 模擬登入 API 呼叫（延遲 1 秒）
4. 將使用者資料儲存到 sessionStorage
   ```json
   {
     "username": "admin",
     "token": "mock-token-abc123",
     "loginTime": "2025-01-15T10:35:00.000Z"
   }
   ```
5. 重導向到 `/monitor/dashboard`

#### Scenario: 登入表單驗證失敗
**Given** 使用者已展開管理員登入表單
**When** 使用者提交表單但：
- 使用者名稱為空，OR
- 密碼為空
**Then** 系統應：
1. 顯示錯誤訊息「請輸入所有必填欄位」
2. 不進行登入嘗試
3. 保持在登入頁面

---

### Requirement: AUTH-004 - Session Management
The system MUST provide: System MUST管理使用者 session 狀態

#### Scenario: Session 資料儲存格式
**Given** 使用者成功登入
**When** 系統儲存 session 資料
**Then** 資料必須儲存在 sessionStorage，key 為 `user`，包含：
- `username: string` - 使用者名稱
- `token: string` - 模擬的認證 token
- `loginTime: string` - ISO 8601 格式的登入時間
- `provider?: string` - 登入方式（`google` 或未定義）

#### Scenario: Session 持久性驗證
**Given** 使用者已登入並關閉瀏覽器分頁
**When** 使用者重新開啟瀏覽器分頁
**Then** session 資料應不存在（sessionStorage 特性）
**And** 使用者需要重新登入

#### Scenario: Session 檢查時機
**Given** 使用者在系統中
**When** 使用者：
- 載入頁面
- 切換路由
- 重新整理頁面
**Then** 系統應檢查 sessionStorage 中的 `user` 資料

---

### Requirement: AUTH-005 - Route Guards
The system MUST provide: Protected routes MUST驗證使用者身份

#### Scenario: Router Guard 驗證邏輯
**Given** Vue Router 已配置 `beforeEach` guard
**When** 使用者嘗試導航到任何路由
**Then** 系統應執行以下邏輯：
```
IF 目標路由 !== '/login' AND sessionStorage 無 'user'
  THEN 重導向到 '/login'
ELSE IF 目標路由 === '/login' AND sessionStorage 有 'user'
  THEN 重導向到 '/monitor/dashboard'
ELSE
  允許導航
```

#### Scenario: 未登入使用者訪問受保護路由
**Given** 使用者未登入
**When** 使用者嘗試訪問 `/monitor/dashboard`
**Then** 系統應：
1. 阻止訪問
2. 重導向到 `/login`
3. （可選）保留原始目標路由以便登入後跳轉

#### Scenario: 已登入使用者正常訪問
**Given** 使用者已登入
**When** 使用者訪問任何路由（除了 `/login`）
**Then** 系統應允許正常訪問

---

### Requirement: AUTH-006 - Logout Functionality
The system MUST provide: Users MUST be able to登出系統

#### Scenario: 執行登出操作
**Given** 使用者已登入
**When** 使用者點擊登出選單項目
**Then** 系統應：
1. 清除 sessionStorage 中的 `user` 資料
2. 重導向到 `/login` 頁面
3. 不顯示任何確認對話框（基本登出）

#### Scenario: 登出後狀態驗證
**Given** 使用者剛登出
**When** 使用者嘗試訪問 `/monitor/dashboard`
**Then** 系統應將使用者重導向到 `/login`（因為 session 已清除）

#### Scenario: 登出後不可返回
**Given** 使用者已登出
**When** 使用者點擊瀏覽器的「上一頁」
**Then** 系統應：
1. 檢查 session 狀態
2. 發現 session 不存在
3. 重導向回 `/login` 頁面

---

### Requirement: AUTH-007 - UI Component Implementation
The system MUST provide: Login-related UI MUST使用 shadcn/vue 元件

#### Scenario: 登入頁面元件清單
**Given** 登入頁面需要實作
**When** 開發團隊選擇 UI 元件
**Then** 必須使用以下 shadcn/vue 元件：
- `Card` - 登入表單容器
- `Button` - 所有按鈕（Google 登入、管理員登入、提交）
- `Input` - 使用者名稱和密碼輸入
- `Label` - 表單標籤
- `Separator` - 「或」分隔線
- Icons from `lucide-vue-next` - 所有圖示

#### Scenario: 元件樣式一致性
**Given** 登入頁面使用 shadcn/vue 元件
**When** 頁面渲染
**Then** 所有元件應：
- 使用 Tailwind CSS 樣式
- 遵循 shadcn/vue 設計規範
- 支援 Light 和 Dark 模式
- 無任何自訂 CSS（除了佈局）

---

### Requirement: AUTH-008 - Error Handling
The system MUST provide: System MUST妥善處理身份驗證錯誤

#### Scenario: 網路錯誤處理
**Given** 使用者嘗試登入
**When** 模擬的 API 呼叫失敗
**Then** 系統應：
1. 停止載入狀態
2. 顯示使用者友善的錯誤訊息
3. 記錄錯誤到 console
4. 不儲存任何 session 資料

#### Scenario: Session 過期處理
**Given** 使用者的 session 已過期或被清除
**When** 使用者嘗試訪問受保護頁面
**Then** 系統應：
1. 檢測到 session 不存在
2. 重導向到 `/login`
3. （可選）顯示「Session 過期，請重新登入」訊息

---

## Cross-References

本規格與以下規格相關：
- **layout** - 登入後顯示的主要佈局
- **routing** - 路由定義和導航邏輯
- **dark-mode** - 登入頁面的主題適配

## Testing Checklist

- [ ] 未登入時訪問受保護路由會重導向到登入頁
- [ ] 登入頁面所有元素正確顯示
- [ ] Google OAuth 登入成功流程
- [ ] 管理員登入成功流程
- [ ] 表單驗證正確運作
- [ ] Session 資料正確儲存和讀取
- [ ] Router Guard 邏輯正確
- [ ] 登出功能正確清除 session
- [ ] 登出後無法訪問受保護頁面
- [ ] 所有 UI 元件使用 shadcn/vue
- [ ] Light/Dark 模式下登入頁面正常顯示
- [ ] 錯誤訊息正確顯示

## Implementation Notes

**技術棧**：
- Vue 3 Composition API
- TypeScript
- shadcn/vue 元件
- sessionStorage API
- Vue Router `beforeEach` guard

**安全性考量**：
- 使用 sessionStorage（關閉瀏覽器自動清除）
- 不儲存密碼
- Token 為模擬值（預留後端對接）

**效能考量**：
- Router guard 使用 sessionStorage 直接讀取（同步操作）
- 無響應式狀態管理開銷
