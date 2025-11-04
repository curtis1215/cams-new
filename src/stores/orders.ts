/**
 * Orders Store
 * 管理訂單資料和篩選邏輯
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getDB } from '@/db/client'
import { orders, notifyHistory } from '@/db/schema'
import type { Order, NotifyHistory, OrderStatus } from '@/types/order'

export const useOrdersStore = defineStore('orders', () => {
  // State
  const ordersList = ref<Order[]>([])
  const notifyHistoryList = ref<NotifyHistory[]>([])
  const selectedOrder = ref<Order | null>(null)
  const statusFilter = ref<OrderStatus | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const filteredOrders = computed(() => {
    if (!statusFilter.value) {
      return ordersList.value
    }
    return ordersList.value.filter((order) => order.orderStatus === statusFilter.value)
  })

  /**
   * 載入所有訂單資料
   */
  async function fetchOrders() {
    loading.value = true
    error.value = null

    try {
      const db = getDB()

      // 載入訂單和通知歷史
      const [ordersData, notifyHistoryData] = await Promise.all([
        db.select().from(orders),
        db.select().from(notifyHistory),
      ])

      ordersList.value = ordersData as Order[]
      notifyHistoryList.value = notifyHistoryData as NotifyHistory[]

      console.log('✅ 訂單資料載入完成')
    } catch (err) {
      error.value = err instanceof Error ? err.message : '載入訂單資料失敗'
      console.error('❌ 載入訂單資料失敗:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * 選擇訂單（查看詳情）
   */
  function selectOrder(orderKey: string) {
    selectedOrder.value = ordersList.value.find((order) => order.key === orderKey) || null
  }

  /**
   * 設定狀態篩選器
   */
  function filterByStatus(status: OrderStatus | null) {
    statusFilter.value = status
  }

  /**
   * 取得訂單的通知歷史
   */
  function getNotifyHistoryByOrderKey(orderKey: string): NotifyHistory[] {
    return notifyHistoryList.value.filter((history) => history.orderKey === orderKey)
  }

  /**
   * 清除篩選器
   */
  function clearFilters() {
    statusFilter.value = null
  }

  return {
    // State
    ordersList,
    notifyHistoryList,
    selectedOrder,
    statusFilter,
    loading,
    error,
    // Getters
    filteredOrders,
    // Actions
    fetchOrders,
    selectOrder,
    filterByStatus,
    getNotifyHistoryByOrderKey,
    clearFilters,
  }
})
