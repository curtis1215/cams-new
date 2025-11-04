<template>
  <Card>
    <CardHeader>
      <CardTitle>錢包異常警示</CardTitle>
    </CardHeader>
    <CardContent>
      <div
        v-if="walletAbnormalAlerts.length === 0"
        class="text-sm text-muted-foreground"
      >
        目前沒有錢包異常警示
      </div>
      <div
        v-else
        class="rounded-md border"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>錢包 ID</TableHead>
              <TableHead>錢包類型</TableHead>
              <TableHead>鏈/幣種</TableHead>
              <TableHead>異常原因</TableHead>
              <TableHead>發生時間</TableHead>
              <TableHead>持續時間</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="alert in walletAbnormalAlerts"
              :key="alert.id"
            >
              <TableCell class="font-medium font-mono text-xs">
                {{ alert.walletId }}
              </TableCell>
              <TableCell>{{ alert.walletType }}</TableCell>
              <TableCell>{{ alert.chain }} / {{ alert.coin }}</TableCell>
              <TableCell>{{ alert.reason }}</TableCell>
              <TableCell class="text-sm text-muted-foreground">
                {{ formatDateTime(alert.time) }}
              </TableCell>
              <TableCell class="text-sm text-muted-foreground">
                {{ alert.duration }} 分鐘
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
import type { WalletAbnormalAlert } from '@/types/alert'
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

const walletAbnormalAlerts = computed<WalletAbnormalAlert[]>(
  () => alertsStore.walletAbnormalAlertsList
)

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
