/**
 * IndexedDB 持久化工具函數
 * 用於儲存和載入 SQLite 資料庫檔案
 */

const DB_NAME = 'CAMS_Storage'
const STORE_NAME = 'databases'
const DB_VERSION = 1

/**
 * 開啟 IndexedDB 資料庫
 */
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
  })
}

/**
 * 將資料儲存到 IndexedDB
 * @param key 儲存鍵值
 * @param data 要儲存的二進位資料
 */
export async function saveToIndexedDB(key: string, data: Uint8Array): Promise<void> {
  const db = await openDB()
  const transaction = db.transaction(STORE_NAME, 'readwrite')
  const store = transaction.objectStore(STORE_NAME)

  return new Promise((resolve, reject) => {
    const request = store.put(data, key)
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}

/**
 * 從 IndexedDB 載入資料
 * @param key 儲存鍵值
 * @returns 載入的二進位資料，若不存在則返回 null
 */
export async function loadFromIndexedDB(key: string): Promise<Uint8Array | null> {
  const db = await openDB()
  const transaction = db.transaction(STORE_NAME, 'readonly')
  const store = transaction.objectStore(STORE_NAME)

  return new Promise((resolve, reject) => {
    const request = store.get(key)
    request.onsuccess = () => resolve(request.result || null)
    request.onerror = () => reject(request.error)
  })
}

/**
 * 從 IndexedDB 刪除資料
 * @param key 儲存鍵值
 */
export async function deleteFromIndexedDB(key: string): Promise<void> {
  const db = await openDB()
  const transaction = db.transaction(STORE_NAME, 'readwrite')
  const store = transaction.objectStore(STORE_NAME)

  return new Promise((resolve, reject) => {
    const request = store.delete(key)
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}
