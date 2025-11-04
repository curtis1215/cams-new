<template>
  <Card>
    <CardHeader>
      <CardTitle>訂單列表</CardTitle>
    </CardHeader>
    <CardContent>
      <div
        v-if="orders.length === 0"
        class="text-sm text-muted-foreground"
      >
        {{ emptyMessage }}
      </div>
      <div
        v-else
        class="rounded-md border"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>訂單編號</TableHead>
              <TableHead>商戶</TableHead>
              <TableHead>平台訂單號</TableHead>
              <TableHead>金額</TableHead>
              <TableHead>USDT 價值</TableHead>
              <TableHead>訂單狀態</TableHead>
              <TableHead>通知狀態</TableHead>
              <TableHead>創建時間</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="order in orders"
              :key="order.key"
              class="cursor-pointer hover:bg-muted/50"
              @click="emit('select-order', order.key)"
            >
              <TableCell class="font-medium font-mono text-xs">
                {{ order.key }}
              </TableCell>
              <TableCell>{{ order.merchant }}</TableCell>
              <TableCell class="font-mono text-xs">
                {{ truncateOrderId(order.platformOrderId) }}
              </TableCell>
              <TableCell class="font-mono">
                {{ order.amount }}
              </TableCell>
              <TableCell class="font-mono">
                ${{ order.usdtValue }}
              </TableCell>
              <TableCell>
                <Badge :variant="getOrderStatusVariant(order.orderStatus)">
                  {{ getOrderStatusLabel(order.orderStatus) }}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  v-if="order.notifyStatus"
                  :variant="getNotifyStatusVariant(order.notifyStatus)"
                >
                  {{ getNotifyStatusLabel(order.notifyStatus) }}
                </Badge>
                <span
                  v-else
                  class="text-xs text-muted-foreground"
                >-</span>
              </TableCell>
              <TableCell class="text-sm text-muted-foreground">
                {{ formatDateTime(order.createTime) }}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useOrdersStore } from '@/stores/orders'
import type { Order, OrderStatus, NotifyStatus } from '@/types/order'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Table from '@/components/ui/Table.vue'
import TableHeader from '@/components/ui/TableHeader.vue'
import TableBody from '@/components/ui/TableBody.vue'
import TableRow from '@/components/ui/TableRow.vue'
import TableHead from '@/components/ui/TableHead.vue'
import TableCell from '@/components/ui/TableCell.vue'
import Badge from '@/components/ui/Badge.vue'

// Emit 事件定義
const emit = defineEmits<{
  'select-order': [orderKey: string]
}>()

const ordersStore = useOrdersStore()

// 從 store 取得過濾後的訂單列表
const orders = computed<Order[]>(() => ordersStore.filteredOrders)

// 空列表訊息
const emptyMessage = computed(() => {
  return ordersStore.statusFilter
    ? `目前沒有「${getOrderStatusLabel(ordersStore.statusFilter)}」狀態的訂單`
    : '目前沒有訂單'
})

// 截斷訂單 ID 顯示
function truncateOrderId(orderId: string): string {
  if (orderId.length <= 20) return orderId
  return `${orderId.slice(0, 10)}...${orderId.slice(-10)}`
}

// 取得訂單狀態的 Badge variant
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

// 取得訂單狀態的中文標籤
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

// 取得通知狀態的 Badge variant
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

// 取得通知狀態的中文標籤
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

// 格式化日期時間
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
