/**
 * Drizzle ORM Schema 定義
 * 定義所有資料表結構
 */

import { sqliteTable, integer, text, index } from 'drizzle-orm/sqlite-core'

// ==================== Users Table ====================
export const users = sqliteTable(
  'users',
  {
    id: integer('id').primaryKey(),
    username: text('username').notNull().unique(),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    role: text('role').notNull(), // admin, operator, viewer, finance, support
    status: text('status').notNull(), // enabled, disabled
    lastLoginTime: text('last_login_time'),
    createTime: text('create_time').notNull(),
  },
  (table) => ({
    roleIdx: index('idx_users_role').on(table.role),
    statusIdx: index('idx_users_status').on(table.status),
  })
)

// ==================== Orders Table ====================
export const orders = sqliteTable(
  'orders',
  {
    key: text('key').primaryKey(),
    merchant: text('merchant').notNull(),
    platformOrderId: text('platform_order_id').notNull().unique(),
    merchantOrderId: text('merchant_order_id').notNull(),
    transferId: text('transfer_id'),
    showTransferDetail: integer('show_transfer_detail').notNull().default(0),
    txHash: text('tx_hash'),
    amount: text('amount').notNull(),
    usdtValue: text('usdt_value').notNull(),
    address: text('address').notNull(),
    orderStatus: text('order_status').notNull(),
    notifyStatus: text('notify_status').notNull(),
    createTime: text('create_time').notNull(),
    successTime: text('success_time'),
    notifyTime: text('notify_time'),
    confirmations: text('confirmations'),
    requiredConfirmations: text('required_confirmations'),
  },
  (table) => ({
    statusIdx: index('idx_orders_status').on(table.orderStatus),
    merchantIdx: index('idx_orders_merchant').on(table.merchant),
    createTimeIdx: index('idx_orders_create_time').on(table.createTime),
  })
)

// ==================== Notify History Table ====================
export const notifyHistory = sqliteTable(
  'notify_history',
  {
    key: text('key').primaryKey(),
    orderKey: text('order_key')
      .notNull()
      .references(() => orders.key, { onDelete: 'cascade' }),
    reason: text('reason').notNull(),
    notifyTime: text('notify_time').notNull(),
    result: text('result').notNull(), // successful, failed
  },
  (table) => ({
    orderIdx: index('idx_notify_history_order').on(table.orderKey),
  })
)

// ==================== Height Alerts Table ====================
export const heightAlerts = sqliteTable(
  'height_alerts',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    chain: text('chain').notNull(), // ETH, BSC, TRON, POLYGON, ARBITRUM
    serviceHeight: text('service_height').notNull(),
    nodeHeight: text('node_height').notNull(),
    chainHeight: text('chain_height').notNull(),
    alertReason: text('alert_reason').notNull(),
    severity: text('severity').notNull(), // high, medium, low
    duration: integer('duration').notNull(),
  },
  (table) => ({
    chainIdx: index('idx_height_alerts_chain').on(table.chain),
    severityIdx: index('idx_height_alerts_severity').on(table.severity),
  })
)

// ==================== Withdraw Alerts Table ====================
export const withdrawAlerts = sqliteTable(
  'withdraw_alerts',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    merchant: text('merchant').notNull(),
    orderId: text('order_id').notNull(),
    chain: text('chain').notNull(),
    coin: text('coin').notNull(),
    createTime: text('create_time').notNull(),
    alertReason: text('alert_reason').notNull(),
    status: text('status').notNull(),
    duration: integer('duration').notNull(),
  },
  (table) => ({
    merchantIdx: index('idx_withdraw_alerts_merchant').on(table.merchant),
    statusIdx: index('idx_withdraw_alerts_status').on(table.status),
  })
)

// ==================== Large Amount Alerts Table ====================
export const largeAmountAlerts = sqliteTable(
  'large_amount_alerts',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    merchant: text('merchant').notNull(),
    orderId: text('order_id').notNull(),
    chain: text('chain').notNull(),
    coin: text('coin').notNull(),
    amount: text('amount').notNull(),
    usdtValue: text('usdt_value').notNull(),
    userId: text('user_id').notNull(),
    duration: integer('duration').notNull(),
  },
  (table) => ({
    merchantIdx: index('idx_large_amount_alerts_merchant').on(table.merchant),
  })
)

// ==================== Wallet Balance Alerts Table ====================
export const walletBalanceAlerts = sqliteTable(
  'wallet_balance_alerts',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    merchant: text('merchant').notNull(),
    walletId: text('wallet_id').notNull(),
    walletType: text('wallet_type').notNull(), // 熱錢包, 冷錢包
    currentBalance: text('current_balance').notNull(),
    storageLimit: text('storage_limit').notNull(),
    remainingLevel: integer('remaining_level').notNull(),
    duration: integer('duration').notNull(),
  },
  (table) => ({
    merchantIdx: index('idx_wallet_balance_alerts_merchant').on(table.merchant),
    walletIdx: index('idx_wallet_balance_alerts_wallet').on(table.walletId),
  })
)

// ==================== Wallet Abnormal Alerts Table ====================
export const walletAbnormalAlerts = sqliteTable(
  'wallet_abnormal_alerts',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    walletId: text('wallet_id').notNull(),
    walletType: text('wallet_type').notNull(),
    chain: text('chain').notNull(),
    coin: text('coin').notNull(),
    reason: text('reason').notNull(),
    time: text('time').notNull(),
    duration: integer('duration').notNull(),
  },
  (table) => ({
    walletIdx: index('idx_wallet_abnormal_alerts_wallet').on(table.walletId),
  })
)

// ==================== Risk Address Alerts Table ====================
export const riskAddressAlerts = sqliteTable(
  'risk_address_alerts',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    merchant: text('merchant').notNull(),
    chain: text('chain').notNull(),
    coin: text('coin').notNull(),
    fromAddress: text('from_address').notNull(),
    toAddress: text('to_address').notNull(),
    userId: text('user_id').notNull(),
    duration: integer('duration').notNull(),
  },
  (table) => ({
    merchantIdx: index('idx_risk_address_alerts_merchant').on(table.merchant),
    fromIdx: index('idx_risk_address_alerts_from').on(table.fromAddress),
    toIdx: index('idx_risk_address_alerts_to').on(table.toAddress),
  })
)

// ==================== Unconfirmed Transfers Table ====================
export const unconfirmedTransfers = sqliteTable(
  'unconfirmed_transfers',
  {
    transferId: text('transfer_id').primaryKey(),
    walletId: text('wallet_id').notNull(),
    chain: text('chain').notNull(),
    coin: text('coin').notNull(),
    transferAmount: text('transfer_amount').notNull(),
    time: text('time').notNull(),
    duration: integer('duration').notNull(),
  },
  (table) => ({
    walletIdx: index('idx_unconfirmed_transfers_wallet').on(table.walletId),
  })
)
