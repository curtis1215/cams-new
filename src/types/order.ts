/**
 * 訂單相關型別定義
 */

export type OrderStatus = 'confirming' | 'processing' | 'failed' | 'retrying' | 'waiting' | 'success'
export type NotifyStatus = 'success' | 'timeout' | 'retrying'

export interface Order {
  key: string
  merchant: string
  platformOrderId: string
  merchantOrderId: string
  transferId?: string
  showTransferDetail: boolean
  txHash?: string
  amount: string
  usdtValue: string
  address: string
  orderStatus: OrderStatus
  notifyStatus: NotifyStatus
  createTime: string
  successTime?: string
  notifyTime?: string
  confirmations?: string
  requiredConfirmations?: string
}

export interface NotifyHistory {
  key: string
  orderKey: string
  reason: string
  notifyTime: string
  result: 'successful' | 'failed'
}
