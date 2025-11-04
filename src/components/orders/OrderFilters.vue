<template>
  <Card>
    <CardHeader>
      <CardTitle>訂單篩選</CardTitle>
    </CardHeader>
    <CardContent>
      <div class="flex flex-wrap gap-2">
        <Button
          :variant="!currentFilter ? 'default' : 'outline'"
          size="sm"
          @click="handleFilterChange(null)"
        >
          全部 ({{ totalCount }})
        </Button>
        <Button
          :variant="currentFilter === 'confirming' ? 'default' : 'outline'"
          size="sm"
          @click="handleFilterChange('confirming')"
        >
          確認中 ({{ confirmingCount }})
        </Button>
        <Button
          :variant="currentFilter === 'processing' ? 'default' : 'outline'"
          size="sm"
          @click="handleFilterChange('processing')"
        >
          處理中 ({{ processingCount }})
        </Button>
        <Button
          :variant="currentFilter === 'failed' ? 'default' : 'outline'"
          size="sm"
          @click="handleFilterChange('failed')"
        >
          失敗 ({{ failedCount }})
        </Button>
        <Button
          :variant="currentFilter === 'retrying' ? 'default' : 'outline'"
          size="sm"
          @click="handleFilterChange('retrying')"
        >
          重試中 ({{ retryingCount }})
        </Button>
        <Button
          :variant="currentFilter === 'waiting' ? 'default' : 'outline'"
          size="sm"
          @click="handleFilterChange('waiting')"
        >
          等待中 ({{ waitingCount }})
        </Button>
        <Button
          :variant="currentFilter === 'success' ? 'default' : 'outline'"
          size="sm"
          @click="handleFilterChange('success')"
        >
          成功 ({{ successCount }})
        </Button>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useOrdersStore } from '@/stores/orders'
import type { OrderStatus } from '@/types/order'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Button from '@/components/ui/Button.vue'

const ordersStore = useOrdersStore()

// 目前過濾狀態
const currentFilter = computed(() => ordersStore.statusFilter)

// 計算各狀態數量
const totalCount = computed(() => ordersStore.ordersList.length)
const confirmingCount = computed(
  () => ordersStore.ordersList.filter((o) => o.orderStatus === 'confirming').length
)
const processingCount = computed(
  () => ordersStore.ordersList.filter((o) => o.orderStatus === 'processing').length
)
const failedCount = computed(
  () => ordersStore.ordersList.filter((o) => o.orderStatus === 'failed').length
)
const retryingCount = computed(
  () => ordersStore.ordersList.filter((o) => o.orderStatus === 'retrying').length
)
const waitingCount = computed(
  () => ordersStore.ordersList.filter((o) => o.orderStatus === 'waiting').length
)
const successCount = computed(
  () => ordersStore.ordersList.filter((o) => o.orderStatus === 'success').length
)

// 處理過濾變更
function handleFilterChange(status: OrderStatus | null) {
  ordersStore.setStatusFilter(status)
}
</script>
