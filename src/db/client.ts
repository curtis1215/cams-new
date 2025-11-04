/**
 * SQLite 客戶端初始化
 * 使用 sql.js (WASM) + Drizzle ORM
 */

import type { Database, SqlJsStatic } from 'sql.js'
import { drizzle } from 'drizzle-orm/sql-js'
import { loadFromIndexedDB, saveToIndexedDB } from '@/utils/indexeddb'

const DB_KEY = 'cams-db'

let sqliteDB: Database | null = null
let db: ReturnType<typeof drizzle> | null = null

/**
 * 動態載入 sql.js 腳本
 * 使用 script 標籤而不是 ES6 import 來避免 Vite 的模組問題
 */
async function loadSqlJs(): Promise<SqlJsStatic> {
  // 檢查是否已經載入
  if ((window as any).initSqlJs) {
    console.log('[DB] sql.js 已經載入')
    const initSqlJs = (window as any).initSqlJs
    return await initSqlJs({
      locateFile: (file: string) => `/sql.js/${file}`,
    })
  }

  console.log('[DB] 開始動態載入 sql.js...')

  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = '/sql.js/sql-wasm.js'
    script.async = true

    script.onload = async () => {
      console.log('[DB] sql.js 腳本載入成功')
      try {
        const initSqlJs = (window as any).initSqlJs
        if (typeof initSqlJs !== 'function') {
          throw new Error('initSqlJs 不是函數')
        }

        const SQL = await initSqlJs({
          locateFile: (file: string) => `/sql.js/${file}`,
        })
        console.log('[DB] sql.js 初始化成功')
        resolve(SQL)
      } catch (err) {
        console.error('[DB] sql.js 初始化失敗:', err)
        reject(err)
      }
    }

    script.onerror = (err) => {
      console.error('[DB] sql.js 腳本載入失敗:', err)
      reject(new Error('無法載入 sql.js 腳本'))
    }

    document.head.appendChild(script)
  })
}

/**
 * 初始化 SQLite 資料庫
 * 首次載入：從 JSON 初始化 → 儲存到 IndexedDB
 * 後續載入：從 IndexedDB 恢復
 */
export async function initializeDatabase(): Promise<ReturnType<typeof drizzle>> {
  if (db) {
    console.log('[DB] 資料庫已經初始化，直接返回')
    return db
  }

  console.log('[DB] 開始初始化資料庫流程...')

  try {
    // 使用腳本標籤動態載入 sql.js
    console.log('[DB] 步驟 1: 載入 sql.js...')
    let SQL: SqlJsStatic
    try {
      SQL = await loadSqlJs()
      console.log('[DB] 步驟 1 完成: sql.js 載入成功')
    } catch (err) {
      console.error('[DB] 步驟 1 失敗:', err)
      throw new Error('無法載入 SQLite 引擎，請檢查網路連線或重新整理頁面')
    }

    // 嘗試從 IndexedDB 載入現有資料庫
    console.log('[DB] 步驟 2: 嘗試從 IndexedDB 載入...')
    let savedDB: Uint8Array | null = null
    try {
      savedDB = await loadFromIndexedDB(DB_KEY)
    } catch (err) {
      console.warn('[DB] IndexedDB 讀取失敗，將建立新資料庫:', err)
      // IndexedDB 失敗不是致命錯誤，繼續建立新資料庫
    }

    if (savedDB) {
      console.log('[DB] ✅ 從 IndexedDB 載入 SQLite 資料庫')
      try {
        sqliteDB = new SQL.Database(savedDB)
      } catch (err) {
        console.error('[DB] IndexedDB 資料損壞，重新初始化:', err)
        // 資料損壞時建立新資料庫
        savedDB = null
      }
    }

    if (!savedDB) {
      console.log('[DB] 🔧 首次初始化 SQLite 資料庫')
      try {
        sqliteDB = new SQL.Database()
      } catch (err) {
        console.error('[DB] SQLite 實例建立失敗:', err)
        throw new Error('無法建立資料庫實例，請檢查瀏覽器相容性')
      }

      // 執行資料庫種子腳本
      console.log('[DB] 步驟 3: 執行種子腳本...')
      try {
        const { seedDatabase } = await import('./seed')
        await seedDatabase(sqliteDB)
        console.log('[DB] 步驟 3 完成: 種子腳本執行完成')
      } catch (err) {
        console.error('[DB] 種子腳本執行失敗:', err)
        throw new Error('資料庫初始化資料載入失敗')
      }

      // 儲存到 IndexedDB
      console.log('[DB] 步驟 4: 儲存到 IndexedDB...')
      try {
        const data = sqliteDB.export()
        await saveToIndexedDB(DB_KEY, data)
        console.log('[DB] 步驟 4 完成: ✅ SQLite 資料庫已儲存到 IndexedDB')
      } catch (err) {
        console.warn('[DB] IndexedDB 儲存失敗（不影響功能）:', err)
        // IndexedDB 儲存失敗不是致命錯誤，資料庫仍可使用
      }
    }

    // 初始化 Drizzle ORM 客戶端
    console.log('[DB] 步驟 5: 初始化 Drizzle ORM...')
    try {
      db = drizzle(sqliteDB!)
      console.log('[DB] 步驟 5 完成: ✅ Drizzle ORM 已初始化')
      console.log('[DB] db 是否為 null?', db === null)
      console.log('[DB] 🎉 資料庫初始化完成！')
    } catch (err) {
      console.error('[DB] Drizzle ORM 初始化失敗:', err)
      throw new Error('ORM 初始化失敗，無法存取資料庫')
    }

    return db
  } catch (error) {
    console.error('[DB] ❌ SQLite 資料庫初始化失敗:', error)
    console.error('[DB] 錯誤堆疊:', error instanceof Error ? error.stack : '無堆疊資訊')

    // 清理失敗的資源
    if (sqliteDB) {
      try {
        sqliteDB.close()
      } catch (e) {
        console.error('[DB] 關閉資料庫失敗:', e)
      }
      sqliteDB = null
      db = null
    }

    // 重新拋出錯誤，讓 App.vue 可以捕獲並顯示
    throw error
  }
}

/**
 * 取得 Drizzle ORM 客戶端
 */
export function getDB() {
  if (!db) {
    throw new Error('資料庫尚未初始化，請先呼叫 initializeDatabase()')
  }
  return db
}

/**
 * 關閉資料庫連線
 */
export function closeDatabase() {
  if (sqliteDB) {
    sqliteDB.close()
    sqliteDB = null
    db = null
  }
}
