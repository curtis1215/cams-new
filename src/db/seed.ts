/**
 * 資料庫種子腳本
 * 從 JSON 檔案載入示範資料到 SQLite
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

import type { Database } from 'sql.js'

// 匯入示範資料 JSON
import usersData from '../data/users.json'
import ordersData from '../data/orders.json'
import alertsData from '../data/alerts.json'

/**
 * 執行資料庫種子腳本
 * @param db sql.js Database 實例
 */
export async function seedDatabase(db: Database): Promise<void> {
  try {
    console.log('🌱 開始載入資料庫種子資料...')

    // 建立所有資料表
    createTables(db)

    // 插入使用者資料
    insertUsers(db, usersData.data)

    // 插入訂單資料
    insertOrders(db, ordersData.tableData)

    // 插入通知歷史
    insertNotifyHistory(db, ordersData.notifyHistoryData)

    // 插入告警資料
    insertHeightAlerts(db, alertsData.heightAlertData)
    insertWithdrawAlerts(db, alertsData.withdrawAlertData)
    insertLargeAmountAlerts(db, alertsData.largeAmountData)
    insertWalletBalanceAlerts(db, alertsData.walletBalanceData)
    insertWalletAbnormalAlerts(db, alertsData.walletAbnormalData)
    insertRiskAddressAlerts(db, alertsData.riskAddressData)
    insertUnconfirmedTransfers(db, alertsData.unconfirmedTransferData)

    console.log('✅ 資料庫種子資料載入完成')
  } catch (error) {
    console.error('❌ 資料庫種子資料載入失敗:', error)
    throw error
  }
}

/**
 * 建立所有資料表
 */
function createTables(db: Database): void {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL,
      status TEXT NOT NULL,
      last_login_time TEXT,
      create_time TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
    CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
  `)

  // Orders table
  db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      key TEXT PRIMARY KEY,
      merchant TEXT NOT NULL,
      platform_order_id TEXT NOT NULL UNIQUE,
      merchant_order_id TEXT NOT NULL,
      transfer_id TEXT,
      show_transfer_detail INTEGER NOT NULL DEFAULT 0,
      tx_hash TEXT,
      amount TEXT NOT NULL,
      usdt_value TEXT NOT NULL,
      address TEXT NOT NULL,
      order_status TEXT NOT NULL,
      notify_status TEXT NOT NULL,
      create_time TEXT NOT NULL,
      success_time TEXT,
      notify_time TEXT,
      confirmations TEXT,
      required_confirmations TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status);
    CREATE INDEX IF NOT EXISTS idx_orders_merchant ON orders(merchant);
    CREATE INDEX IF NOT EXISTS idx_orders_create_time ON orders(create_time);
  `)

  // Notify History table
  db.exec(`
    CREATE TABLE IF NOT EXISTS notify_history (
      key TEXT PRIMARY KEY,
      order_key TEXT NOT NULL,
      reason TEXT NOT NULL,
      notify_time TEXT NOT NULL,
      result TEXT NOT NULL,
      FOREIGN KEY (order_key) REFERENCES orders(key) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_notify_history_order ON notify_history(order_key);
  `)

  // Height Alerts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS height_alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chain TEXT NOT NULL,
      service_height TEXT NOT NULL,
      node_height TEXT NOT NULL,
      chain_height TEXT NOT NULL,
      alert_reason TEXT NOT NULL,
      severity TEXT NOT NULL,
      duration INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_height_alerts_chain ON height_alerts(chain);
    CREATE INDEX IF NOT EXISTS idx_height_alerts_severity ON height_alerts(severity);
  `)

  // Withdraw Alerts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS withdraw_alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      merchant TEXT NOT NULL,
      order_id TEXT NOT NULL,
      chain TEXT NOT NULL,
      coin TEXT NOT NULL,
      create_time TEXT NOT NULL,
      alert_reason TEXT NOT NULL,
      status TEXT NOT NULL,
      duration INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_withdraw_alerts_merchant ON withdraw_alerts(merchant);
    CREATE INDEX IF NOT EXISTS idx_withdraw_alerts_status ON withdraw_alerts(status);
  `)

  // Large Amount Alerts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS large_amount_alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      merchant TEXT NOT NULL,
      order_id TEXT NOT NULL,
      chain TEXT NOT NULL,
      coin TEXT NOT NULL,
      amount TEXT NOT NULL,
      usdt_value TEXT NOT NULL,
      user_id TEXT NOT NULL,
      duration INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_large_amount_alerts_merchant ON large_amount_alerts(merchant);
  `)

  // Wallet Balance Alerts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS wallet_balance_alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      merchant TEXT NOT NULL,
      wallet_id TEXT NOT NULL,
      wallet_type TEXT NOT NULL,
      current_balance TEXT NOT NULL,
      storage_limit TEXT NOT NULL,
      remaining_level INTEGER NOT NULL,
      duration INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_wallet_balance_alerts_merchant ON wallet_balance_alerts(merchant);
    CREATE INDEX IF NOT EXISTS idx_wallet_balance_alerts_wallet ON wallet_balance_alerts(wallet_id);
  `)

  // Wallet Abnormal Alerts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS wallet_abnormal_alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      wallet_id TEXT NOT NULL,
      wallet_type TEXT NOT NULL,
      chain TEXT NOT NULL,
      coin TEXT NOT NULL,
      reason TEXT NOT NULL,
      time TEXT NOT NULL,
      duration INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_wallet_abnormal_alerts_wallet ON wallet_abnormal_alerts(wallet_id);
  `)

  // Risk Address Alerts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS risk_address_alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      merchant TEXT NOT NULL,
      chain TEXT NOT NULL,
      coin TEXT NOT NULL,
      from_address TEXT NOT NULL,
      to_address TEXT NOT NULL,
      user_id TEXT NOT NULL,
      duration INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_risk_address_alerts_merchant ON risk_address_alerts(merchant);
    CREATE INDEX IF NOT EXISTS idx_risk_address_alerts_from ON risk_address_alerts(from_address);
    CREATE INDEX IF NOT EXISTS idx_risk_address_alerts_to ON risk_address_alerts(to_address);
  `)

  // Unconfirmed Transfers table
  db.exec(`
    CREATE TABLE IF NOT EXISTS unconfirmed_transfers (
      transfer_id TEXT PRIMARY KEY,
      wallet_id TEXT NOT NULL,
      chain TEXT NOT NULL,
      coin TEXT NOT NULL,
      transfer_amount TEXT NOT NULL,
      time TEXT NOT NULL,
      duration INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_unconfirmed_transfers_wallet ON unconfirmed_transfers(wallet_id);
  `)
}

/**
 * 插入使用者資料
 */
function insertUsers(db: Database, users: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO users (id, username, name, email, role, status, last_login_time, create_time)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `)

  for (const user of users) {
    const u = user as Record<string, unknown>
    stmt.run([
      u.id,
      u.username,
      u.name,
      u.email,
      u.role,
      u.status,
      u.lastLoginTime || null,
      u.createTime,
    ])
  }

  stmt.free()
  console.log(`✅ 插入 ${users.length} 筆使用者資料`)
}

/**
 * 插入訂單資料
 */
function insertOrders(db: Database, orders: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO orders (
      key, merchant, platform_order_id, merchant_order_id, transfer_id,
      show_transfer_detail, tx_hash, amount, usdt_value, address,
      order_status, notify_status, create_time, success_time, notify_time,
      confirmations, required_confirmations
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  for (const order of orders) {
    const o = order as Record<string, unknown>
    stmt.run([
      o.key,
      o.merchant,
      o.platformOrderId,
      o.merchantOrderId,
      o.transferId || null,
      o.showTransferDetail,
      o.txHash || null,
      o.amount,
      o.usdtValue,
      o.address,
      o.orderStatus,
      o.notifyStatus,
      o.createTime,
      o.successTime || null,
      o.notifyTime || null,
      o.confirmations || null,
      o.requiredConfirmations || null,
    ])
  }

  stmt.free()
  console.log(`✅ 插入 ${orders.length} 筆訂單資料`)
}

/**
 * 插入通知歷史
 */
function insertNotifyHistory(db: Database, history: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO notify_history (key, order_key, reason, notify_time, result)
    VALUES (?, ?, ?, ?, ?)
  `)

  for (const record of history) {
    stmt.run([record.key, record.orderKey, record.reason, record.notifyTime, record.result])
  }

  stmt.free()
  console.log(`✅ 插入 ${history.length} 筆通知歷史`)
}

/**
 * 插入高度告警
 */
function insertHeightAlerts(db: Database, alerts: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO height_alerts (chain, service_height, node_height, chain_height, alert_reason, severity, duration)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)

  for (const alert of alerts) {
    stmt.run([
      alert.chain,
      alert.serviceHeight,
      alert.nodeHeight,
      alert.chainHeight,
      alert.alertReason,
      alert.severity,
      alert.duration,
    ])
  }

  stmt.free()
  console.log(`✅ 插入 ${alerts.length} 筆高度告警`)
}

/**
 * 插入提現告警
 */
function insertWithdrawAlerts(db: Database, alerts: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO withdraw_alerts (merchant, order_id, chain, coin, create_time, alert_reason, status, duration)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `)

  for (const alert of alerts) {
    stmt.run([
      alert.merchant,
      alert.orderId,
      alert.chain,
      alert.coin,
      alert.createTime,
      alert.alertReason,
      alert.status,
      alert.duration,
    ])
  }

  stmt.free()
  console.log(`✅ 插入 ${alerts.length} 筆提現告警`)
}

/**
 * 插入大額告警
 */
function insertLargeAmountAlerts(db: Database, alerts: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO large_amount_alerts (merchant, order_id, chain, coin, amount, usdt_value, user_id, duration)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `)

  for (const alert of alerts) {
    stmt.run([
      alert.merchant,
      alert.orderId,
      alert.chain,
      alert.coin,
      alert.amount,
      alert.usdtValue,
      alert.userId,
      alert.duration,
    ])
  }

  stmt.free()
  console.log(`✅ 插入 ${alerts.length} 筆大額告警`)
}

/**
 * 插入錢包餘額告警
 */
function insertWalletBalanceAlerts(db: Database, alerts: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO wallet_balance_alerts (merchant, wallet_id, wallet_type, current_balance, storage_limit, remaining_level, duration)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)

  for (const alert of alerts) {
    stmt.run([
      alert.merchant,
      alert.walletId,
      alert.walletType,
      alert.currentBalance,
      alert.storageLimit,
      alert.remainingLevel,
      alert.duration,
    ])
  }

  stmt.free()
  console.log(`✅ 插入 ${alerts.length} 筆錢包餘額告警`)
}

/**
 * 插入錢包異常告警
 */
function insertWalletAbnormalAlerts(db: Database, alerts: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO wallet_abnormal_alerts (wallet_id, wallet_type, chain, coin, reason, time, duration)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)

  for (const alert of alerts) {
    stmt.run([
      alert.walletId,
      alert.walletType,
      alert.chain,
      alert.coin,
      alert.reason,
      alert.time,
      alert.duration,
    ])
  }

  stmt.free()
  console.log(`✅ 插入 ${alerts.length} 筆錢包異常告警`)
}

/**
 * 插入風險地址告警
 */
function insertRiskAddressAlerts(db: Database, alerts: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO risk_address_alerts (merchant, chain, coin, from_address, to_address, user_id, duration)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)

  for (const alert of alerts) {
    stmt.run([
      alert.merchant,
      alert.chain,
      alert.coin,
      alert.fromAddress,
      alert.toAddress,
      alert.userId,
      alert.duration,
    ])
  }

  stmt.free()
  console.log(`✅ 插入 ${alerts.length} 筆風險地址告警`)
}

/**
 * 插入未確認轉帳
 */
function insertUnconfirmedTransfers(db: Database, transfers: unknown[]): void {
  const stmt = db.prepare(`
    INSERT INTO unconfirmed_transfers (transfer_id, wallet_id, chain, coin, transfer_amount, time, duration)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)

  for (const transfer of transfers) {
    stmt.run([
      transfer.transferId,
      transfer.walletId,
      transfer.chain,
      transfer.coin,
      transfer.transferAmount,
      transfer.time,
      transfer.duration,
    ])
  }

  stmt.free()
  console.log(`✅ 插入 ${transfers.length} 筆未確認轉帳`)
}
