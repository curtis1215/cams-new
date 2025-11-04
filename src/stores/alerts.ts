/**
 * Alerts Store
 * 管理所有告警資料（7 種類型）
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getDB } from '@/db/client'
import {
  heightAlerts,
  withdrawAlerts,
  largeAmountAlerts,
  walletBalanceAlerts,
  walletAbnormalAlerts,
  riskAddressAlerts,
  unconfirmedTransfers,
} from '@/db/schema'
import type {
  HeightAlert,
  WithdrawAlert,
  LargeAmountAlert,
  WalletBalanceAlert,
  WalletAbnormalAlert,
  RiskAddressAlert,
  UnconfirmedTransfer,
} from '@/types/alert'

export const useAlertsStore = defineStore('alerts', () => {
  // State
  const heightAlertsList = ref<HeightAlert[]>([])
  const withdrawAlertsList = ref<WithdrawAlert[]>([])
  const largeAmountAlertsList = ref<LargeAmountAlert[]>([])
  const walletBalanceAlertsList = ref<WalletBalanceAlert[]>([])
  const walletAbnormalAlertsList = ref<WalletAbnormalAlert[]>([])
  const riskAddressAlertsList = ref<RiskAddressAlert[]>([])
  const unconfirmedTransfersList = ref<UnconfirmedTransfer[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  /**
   * 載入所有告警資料
   */
  async function fetchAllAlerts() {
    loading.value = true
    error.value = null

    try {
      const db = getDB()

      // 並行載入所有告警類型
      const [
        heightAlertsData,
        withdrawAlertsData,
        largeAmountAlertsData,
        walletBalanceAlertsData,
        walletAbnormalAlertsData,
        riskAddressAlertsData,
        unconfirmedTransfersData,
      ] = await Promise.all([
        db.select().from(heightAlerts),
        db.select().from(withdrawAlerts),
        db.select().from(largeAmountAlerts),
        db.select().from(walletBalanceAlerts),
        db.select().from(walletAbnormalAlerts),
        db.select().from(riskAddressAlerts),
        db.select().from(unconfirmedTransfers),
      ])

      // 更新 state
      heightAlertsList.value = heightAlertsData as HeightAlert[]
      withdrawAlertsList.value = withdrawAlertsData as WithdrawAlert[]
      largeAmountAlertsList.value = largeAmountAlertsData as LargeAmountAlert[]
      walletBalanceAlertsList.value = walletBalanceAlertsData as WalletBalanceAlert[]
      walletAbnormalAlertsList.value = walletAbnormalAlertsData as WalletAbnormalAlert[]
      riskAddressAlertsList.value = riskAddressAlertsData as RiskAddressAlert[]
      unconfirmedTransfersList.value = unconfirmedTransfersData as UnconfirmedTransfer[]

      console.log('✅ 所有告警資料載入完成')
    } catch (err) {
      error.value = err instanceof Error ? err.message : '載入告警資料失敗'
      console.error('❌ 載入告警資料失敗:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    // State
    heightAlertsList,
    withdrawAlertsList,
    largeAmountAlertsList,
    walletBalanceAlertsList,
    walletAbnormalAlertsList,
    riskAddressAlertsList,
    unconfirmedTransfersList,
    loading,
    error,
    // Actions
    fetchAllAlerts,
  }
})
