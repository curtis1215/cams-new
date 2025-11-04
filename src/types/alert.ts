/**
 * 告警相關型別定義
 */

export type AlertSeverity = 'high' | 'medium' | 'low'
export type Chain = 'ETH' | 'BSC' | 'TRON' | 'POLYGON' | 'ARBITRUM'

export interface HeightAlert {
  id: number
  chain: Chain
  serviceHeight: string
  nodeHeight: string
  chainHeight: string
  alertReason: string
  severity: AlertSeverity
  duration: number
}

export interface WithdrawAlert {
  id: number
  merchant: string
  orderId: string
  chain: Chain
  coin: string
  createTime: string
  alertReason: string
  status: string
  duration: number
}

export interface LargeAmountAlert {
  id: number
  merchant: string
  orderId: string
  chain: Chain
  coin: string
  amount: string
  usdtValue: string
  userId: string
  duration: number
}

export interface WalletBalanceAlert {
  id: number
  merchant: string
  walletId: string
  walletType: string
  currentBalance: string
  storageLimit: string
  remainingLevel: number
  duration: number
}

export interface WalletAbnormalAlert {
  id: number
  walletId: string
  walletType: string
  chain: Chain
  coin: string
  reason: string
  time: string
  duration: number
}

export interface RiskAddressAlert {
  id: number
  merchant: string
  chain: Chain
  coin: string
  fromAddress: string
  toAddress: string
  userId: string
  duration: number
}

export interface UnconfirmedTransfer {
  transferId: string
  walletId: string
  chain: Chain
  coin: string
  transferAmount: string
  time: string
  duration: number
}
