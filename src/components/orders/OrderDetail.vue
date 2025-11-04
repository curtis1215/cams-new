<template>
  <!-- 遮罩層 -->
  <Transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 z-40"
      @click="handleClose"
    />
  </Transition>

  <!-- 側邊欄 -->
  <Transition name="slide">
    <div
      v-if="isOpen"
      class="fixed right-0 top-0 bottom-0 w-full sm:w-[600px] bg-background z-50 overflow-y-auto shadow-2xl"
    >
      <div class="p-6 space-y-6">
        <!-- 標題 -->
        <div class="flex items-center justify-between border-b pb-4">
          <div>
            <h2 class="text-2xl font-bold">訂單詳情</h2>
            <p class="text-sm text-muted-foreground mt-1">訂單編號: {{ order?.key }}</p>
          </div>
          <Button variant="outline" size="sm" @click="handleClose">
            關閉
          </Button>
        </div>

        <div v-if="order" class="space-y-6">
          <!-- 基本資訊 -->
          <Card>
            <CardHeader>
              <CardTitle>基本資訊</CardTitle>
            </CardHeader>
            <CardContent class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-muted-foreground">商戶</p>
                <p class="font-medium">{{ order.merchant }}</p>
              </div>
              <div>
                <p class="text-sm text-muted-foreground">訂單狀態</p>
                <Badge :variant="getOrderStatusVariant(order.orderStatus)">
                  {{ getOrderStatusLabel(order.orderStatus) }}
                </Badge>
              </div>
              <div class="col-span-2">
                <p class="text-sm text-muted-foreground">平台訂單號</p>
                <p class="font-mono text-xs break-all">{{ order.platformOrderId }}</p>
              </div>
              <div class="col-span-2">
                <p class="text-sm text-muted-foreground">商戶訂單號</p>
                <p class="font-mono text-xs break-all">{{ order.merchantOrderId }}</p>
              </div>
            </CardContent>
          </Card>

          <!-- 金額資訊 -->
          <Card>
            <CardHeader>
              <CardTitle>金額資訊</CardTitle>
            </CardHeader>
            <CardContent class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-muted-foreground">金額</p>
                <p class="font-mono font-semibold text-lg">{{ order.amount }}</p>
              </div>
              <div>
                <p class="text-sm text-muted-foreground">USDT 價值</p>
                <p class="font-mono text-lg">${{ order.usdtValue }}</p>
              </div>
              <div class="col-span-2">
                <p class="text-sm text-muted-foreground">接收地址</p>
                <p class="font-mono text-xs break-all">{{ order.address }}</p>
              </div>
            </CardContent>
          </Card>

          <!-- 交易資訊 -->
          <Card v-if="order.showTransferDetail">
            <CardHeader>
              <CardTitle>交易資訊</CardTitle>
            </CardHeader>
            <CardContent class="space-y-4">
              <div v-if="order.transferId">
                <p class="text-sm text-muted-foreground">轉帳 ID</p>
                <p class="font-mono text-xs break-all">{{ order.transferId }}</p>
              </div>
              <div v-if="order.txHash">
                <p class="text-sm text-muted-foreground">交易 Hash</p>
                <p class="font-mono text-xs break-all">{{ order.txHash }}</p>
              </div>
              <div v-if="order.confirmations" class="grid grid-cols-2 gap-4">
                <div>
                  <p class="text-sm text-muted-foreground">當前確認數</p>
                  <p class="font-medium">{{ order.confirmations }}</p>
                </div>
                <div>
                  <p class="text-sm text-muted-foreground">需要確認數</p>
                  <p class="font-medium">{{ order.requiredConfirmations || '-' }}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <!-- 時間資訊 -->
          <Card>
            <CardHeader>
              <CardTitle>時間資訊</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <div>
                <p class="text-sm text-muted-foreground">創建時間</p>
                <p class="text-sm">{{ formatDateTime(order.createTime) }}</p>
              </div>
              <div v-if="order.successTime">
                <p class="text-sm text-muted-foreground">成功時間</p>
                <p class="text-sm">{{ formatDateTime(order.successTime) }}</p>
              </div>
              <div v-if="order.notifyTime">
                <p class="text-sm text-muted-foreground">通知時間</p>
                <p class="text-sm">{{ formatDateTime(order.notifyTime) }}</p>
              </div>
            </CardContent>
          </Card>

          <!-- 通知狀態 -->
          <Card>
            <CardHeader>
              <CardTitle>通知狀態</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge
                v-if="order.notifyStatus"
                :variant="getNotifyStatusVariant(order.notifyStatus)"
              >
                {{ getNotifyStatusLabel(order.notifyStatus) }}
              </Badge>
              <span v-else class="text-sm text-muted-foreground">未通知</span>
            </CardContent>
          </Card>

          <!-- 通知歷史 -->
          <Card>
            <CardHeader>
              <div class="flex items-center justify-between">
                <CardTitle>通知歷史</CardTitle>
                <Button
                  v-if="notifyHistory.length > 0"
                  variant="outline"
                  size="sm"
                  @click="showHistory = !showHistory"
                >
                  {{ showHistory ? '收合' : '展開' }}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div v-if="notifyHistory.length === 0" class="text-sm text-muted-foreground">
                無通知歷史記錄
              </div>

              <div v-if="showHistory && notifyHistory.length > 0" class="space-y-3">
                <div
                  v-for="history in notifyHistory"
                  :key="history.key"
                  class="rounded-lg border p-4 space-y-2"
                >
                  <div class="flex items-center justify-between">
                    <Badge :variant="history.result === 'successful' ? 'default' : 'destructive'">
                      {{ history.result === 'successful' ? '成功' : '失敗' }}
                    </Badge>
                    <span class="text-xs text-muted-foreground">
                      {{ formatDateTime(history.notifyTime) }}
                    </span>
                  </div>
                  <p class="text-sm">{{ history.reason }}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useOrdersStore } from '@/stores/orders'
import type { OrderStatus, NotifyStatus } from '@/types/order'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'

interface Props {
  orderKey: string | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

const ordersStore = useOrdersStore()
const showHistory = ref(false)

// 計算屬性
const isOpen = computed(() => props.orderKey !== null)
const order = computed(() => ordersStore.selectedOrder)
const notifyHistory = computed(() => {
  if (!props.orderKey) return []
  return ordersStore.getNotifyHistoryByOrderKey(props.orderKey)
})

// 監聽 orderKey 變化，選擇訂單
watch(() => props.orderKey, (newKey) => {
  if (newKey) {
    ordersStore.selectOrder(newKey)
    showHistory.value = false
  }
}, { immediate: true })

// 處理關閉
function handleClose() {
  emit('close')
}

// 輔助函數
function getOrderStatusVariant(status: OrderStatus): 'default' | 'secondary' | 'destructive' {
  switch (status) {
    case 'success':
      return 'default'
    case 'failed':
      return 'destructive'
    case 'confirming':
    case 'processing':
    case 'retrying':
    case 'waiting':
      return 'secondary'
    default:
      return 'secondary'
  }
}

function getOrderStatusLabel(status: OrderStatus): string {
  switch (status) {
    case 'confirming':
      return '確認中'
    case 'processing':
      return '處理中'
    case 'failed':
      return '失敗'
    case 'retrying':
      return '重試中'
    case 'waiting':
      return '等待中'
    case 'success':
      return '成功'
    default:
      return status
  }
}

function getNotifyStatusVariant(status: NotifyStatus): 'default' | 'secondary' | 'destructive' {
  switch (status) {
    case 'success':
      return 'default'
    case 'timeout':
      return 'destructive'
    case 'retrying':
      return 'secondary'
    default:
      return 'secondary'
  }
}

function getNotifyStatusLabel(status: NotifyStatus): string {
  switch (status) {
    case 'success':
      return '成功'
    case 'timeout':
      return '超時'
    case 'retrying':
      return '重試中'
    default:
      return status
  }
}

function formatDateTime(dateTimeStr: string): string {
  try {
    const date = new Date(dateTimeStr)
    return date.toLocaleString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  } catch {
    return dateTimeStr
  }
}
</script>

<style scoped>
/* 淡入淡出動畫 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 側邊欄滑入滑出動畫 */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
