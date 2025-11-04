# 功能規格：CAMS 重構專案 - Vue 3 前端示範站

**功能分支**：`001-cams-rewrite-foundation`
**建立日期**：2025-11-04
**狀態**：草稿
**使用者描述**：重構 CAMS 專案 - 建立 Vue 3 + SQLite 前端示範站

核心需求：
- 從 /Dev/cams 遷移資料結構（僅資料模型，UI/UX 全新設計）
- 純前端應用（無後端 API）
- 技術棧：Vue 3 + Vite + Pinia + shadcn/vue
- 資料層：SQLite (sql.js WASM) + 輕量級 ORM (Drizzle/TypeORM)
- 所有示範資料使用 SQLite 儲存（取代 mock JSON）

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 系統監控儀表板 (Priority: P1)

使用者可以查看系統監控儀表板，即時了解區塊鏈節點狀態、提現訂單告警、錢包餘額和風險地址警示。

**為何此優先級**：監控儀表板是系統的核心功能，提供系統健康狀況的即時可視化，是最關鍵的使用者價值。

**獨立測試**：可以透過瀏覽監控頁面、查看告警清單、檢查資料載入和顯示來完全測試此功能，並提供完整的監控價值。

**驗收情境**：

1. **Given** 使用者開啟應用程式，**When** 進入監控儀表板頁面，**Then** 看到區塊鏈節點高度告警清單（至少包含 5 條示範資料）
2. **Given** 使用者在監控頁面，**When** 查看提現告警區域，**Then** 看到逾時提現訂單清單，包含商戶、訂單ID、鏈、幣種、狀態資訊
3. **Given** 使用者在監控頁面，**When** 查看錢包餘額告警，**Then** 看到熱錢包和冷錢包的餘額、儲存上限和剩餘比例
4. **Given** 使用者在監控頁面，**When** 查看風險地址告警，**Then** 看到涉及風險地址的交易記錄，包含來源地址和目標地址

---

### User Story 2 - 訂單管理 (Priority: P2)

使用者可以查看和篩選提現訂單清單，查看訂單詳情包含交易哈希、確認數、通知狀態等資訊。

**為何此優先級**：訂單管理是次要但重要的功能，使用者需要追蹤訂單狀態和歷史記錄。

**獨立測試**：可以透過瀏覽訂單清單、查看訂單詳情、測試篩選功能來獨立測試，無需監控功能即可運作。

**驗收情境**：

1. **Given** 使用者開啟訂單管理頁面，**When** 查看提現訂單清單，**Then** 看到至少 10 筆訂單記錄，包含商戶、平台訂單ID、金額、狀態等資訊
2. **Given** 使用者在訂單清單，**When** 點擊訂單詳情，**Then** 看到完整的訂單資訊包含交易哈希、確認數/需要確認數、通知時間、成功時間
3. **Given** 使用者在訂單詳情，**When** 展開通知歷史，**Then** 看到通知記錄包含通知原因、時間和結果
4. **Given** 使用者在訂單清單，**When** 使用狀態篩選器（成功/處理中/失敗/重試中/等待中），**Then** 只看到符合選定狀態的訂單

---

### User Story 3 - 使用者管理 (Priority: P3)

管理員可以查看系統使用者清單，查看使用者角色、狀態和最後登入時間。

**為何此優先級**：使用者管理是管理功能，優先級較低，但對系統管理仍然重要。

**獨立測試**：可以透過瀏覽使用者清單、查看使用者詳情來獨立測試，不依賴其他功能模組。

**驗收情境**：

1. **Given** 管理員開啟使用者管理頁面，**When** 查看使用者清單，**Then** 看到所有使用者包含帳號、姓名、電子郵件、角色、狀態
2. **Given** 管理員在使用者清單，**When** 查看使用者詳情，**Then** 看到使用者的建立時間和最後登入時間
3. **Given** 管理員在使用者清單，**When** 使用角色篩選器，**Then** 只看到屬於選定角色的使用者
4. **Given** 管理員在使用者清單，**When** 使用狀態篩選器（啟用/停用），**Then** 只看到符合選定狀態的使用者

---

### Edge Cases

- **資料載入失敗**：當 SQLite 資料庫初始化失敗時，顯示友善錯誤訊息並提供重試選項
- **空資料狀態**：當資料表沒有任何記錄時，顯示「無資料」的空狀態畫面
- **大量資料**：當訂單清單超過 100 筆時，實作分頁或虛擬捲動以確保效能
- **資料完整性**：確保從 mock JSON 遷移到 SQLite 時，資料結構和關聯性保持一致
- **瀏覽器相容性**：sql.js WASM 在舊版瀏覽器可能不支援，需提供降級提示

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**：系統必須使用 sql.js (WebAssembly) 在瀏覽器中運行 SQLite 資料庫
- **FR-002**：系統必須使用 Drizzle ORM 或 TypeORM/SQLite 提供型別安全的資料存取層
- **FR-003**：系統必須從 /Dev/cams 專案的 mock JSON 檔案遷移所有資料結構到 SQLite
- **FR-004**：系統必須使用 Vue Router 實作頁面路由（監控、訂單、使用者管理）
- **FR-005**：系統必須使用 Pinia 管理全域狀態（使用者資訊、告警資料、訂單資料）
- **FR-006**：系統必須使用 shadcn/vue UI 元件庫建構使用者介面
- **FR-007**：系統必須提供監控儀表板，顯示區塊鏈節點告警、提現告警、大額告警、錢包餘額告警、風險地址告警
- **FR-008**：系統必須提供訂單管理頁面，支援訂單清單查看、詳情查看、狀態篩選
- **FR-009**：系統必須提供使用者管理頁面，支援使用者清單查看、角色和狀態篩選
- **FR-010**：系統必須在首次載入時初始化 SQLite 資料庫並載入示範資料
- **FR-011**：所有文檔、註解和使用者介面文字必須使用正體中文
- **FR-012**：系統必須支援響應式設計，在桌面和平板裝置上正常顯示

### Key Entities *(include if feature involves data)*

- **User（使用者）**：代表系統使用者，包含 id、username、name、email、role、status、lastLoginTime、createTime
- **Alert（告警）**：代表系統告警，包含多種類型：
  - HeightAlert（高度告警）：chain、serviceHeight、nodeHeight、chainHeight、alertReason、severity、duration
  - WithdrawAlert（提現告警）：merchant、orderId、chain、coin、createTime、alertReason、status、duration
  - LargeAmountAlert（大額告警）：merchant、orderId、chain、coin、amount、usdtValue、userId、duration
  - WalletBalanceAlert（錢包餘額告警）：merchant、walletId、walletType、currentBalance、storageLimit、remainingLevel、duration
  - WalletAbnormalAlert（錢包異常告警）：walletId、walletType、chain、coin、reason、time、duration
  - RiskAddressAlert（風險地址告警）：merchant、chain、coin、fromAddress、toAddress、userId、duration
- **UnconfirmedTransfer（未確認轉帳）**：transferId、walletId、chain、coin、transferAmount、time、duration
- **WithdrawOrder（提現訂單）**：包含 key、merchant、platformOrderId、merchantOrderId、transferId、txHash、amount、usdtValue、address、orderStatus、notifyStatus、createTime、successTime、notifyTime、confirmations、requiredConfirmations
- **NotifyHistory（通知歷史）**：key、reason、notifyTime、result

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**：使用者可以在 3 秒內完成頁面載入並看到監控儀表板資料（包含 SQLite 初始化時間）
- **SC-002**：系統支援至少 1000 筆訂單記錄的瀏覽和篩選，且列表渲染時間不超過 2 秒
- **SC-003**：90% 的監控告警資料在頁面載入後 1 秒內顯示完成
- **SC-004**：使用者可以在不刷新頁面的情況下，在監控、訂單、使用者管理三個頁面之間流暢切換（少於 500ms）
- **SC-005**：SQLite 資料庫的資料結構與原始 /Dev/cams mock JSON 完全一致（100% 欄位對應）
- **SC-006**：所有 UI 元件在桌面（≥1024px）和平板（≥768px）裝置上正確顯示，無佈局破壞
- **SC-007**：系統可在 Chrome、Firefox、Safari、Edge 的最新兩個版本中正常運行

### Assumptions

1. **瀏覽器支援**：假設使用者使用支援 WebAssembly 的現代瀏覽器（Chrome 57+、Firefox 52+、Safari 11+、Edge 16+）
2. **資料遷移範圍**：假設只遷移 /Dev/cams 專案中 src/mock 目錄下的資料結構，不包含實際業務邏輯
3. **離線功能**：假設應用程式在首次載入後可以離線使用（SQLite 資料庫儲存在瀏覽器 IndexedDB）
4. **無後端依賴**：假設所有功能都在前端完成，無需任何後端 API 呼叫
5. **示範用途**：假設此專案為示範站，資料為靜態示範資料，不需要實作資料的新增、修改、刪除功能
6. **國際化**：假設此版本只支援正體中文，不需要多語言切換功能
7. **使用者認證**：假設此 MVP 版本不包含登入/登出功能，所有使用者都可以直接存取所有頁面

## Clarifications

### Session 2025-11-04

- Q: SQLite 資料存取層 → A: 使用輕量級 ORM（如 Drizzle、TypeORM/SQLite）
- Q: 前端路由與狀態管理 → A: Vue Router + Pinia（Vue 3 推薦）
- Q: 從舊 CAMS 遷移的核心功能範圍 → A: 僅遷移資料結構，UI/UX 全新設計
- Q: SQLite 在瀏覽器中的執行方式 → A: 使用 sql.js（SQLite 編譯為 WebAssembly）
- Q: Vue 專案建構工具鏈 → A: Vite + Vue 3（快速、輕量、適合 SPA）
