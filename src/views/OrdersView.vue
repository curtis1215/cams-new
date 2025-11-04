<template>
  <div class="container mx-auto py-6 space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold">訂單管理</h1>
    </div>

    <!-- 訂單篩選器 -->
    <OrderFilters />

    <!-- 訂單列表 -->
    <OrderList @select-order="handleSelectOrder" />

    <!-- 訂單詳情側邊欄 -->
    <OrderDetail
      :order-key="selectedOrderKey"
      @close="handleCloseDetail"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { initializeDatabase } from '@/db/client'
import { useOrdersStore } from '@/stores/orders'
import OrderFilters from '@/components/orders/OrderFilters.vue'
import OrderList from '@/components/orders/OrderList.vue'
import OrderDetail from '@/components/orders/OrderDetail.vue'

const ordersStore = useOrdersStore()
const selectedOrderKey = ref<string | null>(null)

onMounted(async () => {
  try {
    // 初始化資料庫（如果尚未初始化）
    await initializeDatabase()

    // 載入訂單資料
    await ordersStore.fetchOrders()
  } catch (error) {
    console.error('[OrdersView] 初始化失敗:', error)
  }
})

// 選擇訂單
function handleSelectOrder(orderKey: string) {
  console.log('[OrdersView] 選擇訂單:', orderKey)
  selectedOrderKey.value = orderKey
  console.log('[OrdersView] selectedOrderKey 設定為:', selectedOrderKey.value)
}

// 關閉詳情
function handleCloseDetail() {
  console.log('[OrdersView] 關閉訂單詳情')
  selectedOrderKey.value = null
}
</script>
