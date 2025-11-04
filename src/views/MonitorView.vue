<template>
  <div class="container mx-auto p-6">
    <h1 class="text-3xl font-bold mb-6">
      系統監控儀表板
    </h1>

    <!-- Loading 狀態 -->
    <div
      v-if="loading"
      class="flex items-center justify-center py-12"
    >
      <div class="text-lg text-muted-foreground">
        載入中...
      </div>
    </div>

    <!-- 錯誤狀態 -->
    <div
      v-else-if="error"
      class="rounded-lg border border-destructive bg-destructive/10 p-4"
    >
      <p class="font-semibold text-destructive">
        載入失敗
      </p>
      <p class="text-sm text-muted-foreground">
        {{ error }}
      </p>
      <button
        class="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        @click="initializeData"
      >
        重試
      </button>
    </div>

    <!-- 監控內容 -->
    <div
      v-else
      class="space-y-6"
    >
      <!-- 統計概覽 -->
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">
              區塊高度異常
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">
              {{ heightAlertsCount }}
            </div>
            <p class="text-xs text-muted-foreground">
              需要關注的區塊鏈
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">
              提現異常
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">
              {{ withdrawAlertsCount }}
            </div>
            <p class="text-xs text-muted-foreground">
              需要處理的提現
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">
              大額轉帳
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">
              {{ largeAmountAlertsCount }}
            </div>
            <p class="text-xs text-muted-foreground">
              需要審核的交易
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">
              總警示數
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">
              {{ totalAlertsCount }}
            </div>
            <p class="text-xs text-muted-foreground">
              所有類型警示
            </p>
          </CardContent>
        </Card>
      </div>

      <!-- 警示卡片區域 -->
      <div class="space-y-6">
        <HeightAlertCard />
        <WithdrawAlertCard />
        <LargeAmountAlertCard />
        <WalletBalanceCard />
        <WalletAbnormalCard />
        <RiskAddressCard />
        <UnconfirmedTransferCard />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { initializeDatabase } from '@/db/client'
import { useAlertsStore } from '@/stores/alerts'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import CardContent from '@/components/ui/CardContent.vue'
import HeightAlertCard from '@/components/monitor/HeightAlertCard.vue'
import WithdrawAlertCard from '@/components/monitor/WithdrawAlertCard.vue'
import LargeAmountAlertCard from '@/components/monitor/LargeAmountAlertCard.vue'
import WalletBalanceCard from '@/components/monitor/WalletBalanceCard.vue'
import WalletAbnormalCard from '@/components/monitor/WalletAbnormalCard.vue'
import RiskAddressCard from '@/components/monitor/RiskAddressCard.vue'
import UnconfirmedTransferCard from '@/components/monitor/UnconfirmedTransferCard.vue'

const alertsStore = useAlertsStore()

const loading = ref(true)
const error = ref<string | null>(null)

// 計算各類警示數量
const heightAlertsCount = computed(() => alertsStore.heightAlertsList.length)
const withdrawAlertsCount = computed(() => alertsStore.withdrawAlertsList.length)
const largeAmountAlertsCount = computed(() => alertsStore.largeAmountAlertsList.length)

// 計算總警示數
const totalAlertsCount = computed(() => {
  return (
    alertsStore.heightAlertsList.length +
    alertsStore.withdrawAlertsList.length +
    alertsStore.largeAmountAlertsList.length +
    alertsStore.walletBalanceAlertsList.length +
    alertsStore.walletAbnormalAlertsList.length +
    alertsStore.riskAddressAlertsList.length +
    alertsStore.unconfirmedTransfersList.length
  )
})

// 初始化資料
async function initializeData() {
  try {
    loading.value = true
    error.value = null

    console.log('[MonitorView] 開始初始化資料庫...')

    // 初始化資料庫
    await initializeDatabase()
    console.log('[MonitorView] 資料庫初始化成功')

    // 載入所有警示資料
    console.log('[MonitorView] 開始載入警示資料...')
    await alertsStore.fetchAllAlerts()
    console.log('[MonitorView] 警示資料載入成功')
  } catch (e) {
    error.value = e instanceof Error ? e.message : '未知錯誤'
    console.error('[MonitorView] 初始化資料失敗:', e)
  } finally {
    loading.value = false
    console.log('[MonitorView] 初始化完成，loading =', loading.value)
  }
}

// 元件掛載時初始化
onMounted(() => {
  console.log('[MonitorView] 元件已掛載')
  initializeData()
})
</script>
