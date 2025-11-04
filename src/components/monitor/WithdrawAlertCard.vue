<template>
  <Card>
    <CardHeader>
      <CardTitle>提現異常警示</CardTitle>
    </CardHeader>
    <CardContent>
      <div
        v-if="withdrawAlerts.length === 0"
        class="text-sm text-muted-foreground"
      >
        目前沒有提現異常警示
      </div>
      <div
        v-else
        class="rounded-md border"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>商戶</TableHead>
              <TableHead>訂單編號</TableHead>
              <TableHead>鏈/幣種</TableHead>
              <TableHead>異常原因</TableHead>
              <TableHead>狀態</TableHead>
              <TableHead>持續時間</TableHead>
              <TableHead>發生時間</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="alert in withdrawAlerts"
              :key="alert.id"
            >
              <TableCell class="font-medium">
                {{ alert.merchant }}
              </TableCell>
              <TableCell class="font-mono text-xs">
                {{ alert.orderId }}
              </TableCell>
              <TableCell>
                {{ alert.chain }} / {{ alert.coin }}
              </TableCell>
              <TableCell>{{ alert.alertReason }}</TableCell>
              <TableCell>
                <Badge :variant="getStatusVariant(alert.status)">
                  {{ getStatusLabel(alert.status) }}
                </Badge>
              </TableCell>
              <TableCell class="text-sm text-muted-foreground">
                {{ alert.duration }} 分鐘
              </TableCell>
              <TableCell class="text-sm text-muted-foreground">
                {{ formatDateTime(alert.createTime) }}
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
import { useAlertsStore } from '@/stores/alerts'
import type { WithdrawAlert } from '@/types/alert'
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

const alertsStore = useAlertsStore()

const withdrawAlerts = computed<WithdrawAlert[]>(() => alertsStore.withdrawAlertsList)

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' {
  switch (status) {
    case 'processing':
      return 'default'
    case 'waiting':
      return 'secondary'
    case 'failed':
      return 'destructive'
    default:
      return 'secondary'
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case 'processing':
      return '處理中'
    case 'waiting':
      return '等待中'
    case 'failed':
      return '失敗'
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
