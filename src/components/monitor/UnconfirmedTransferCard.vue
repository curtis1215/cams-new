<template>
  <Card>
    <CardHeader>
      <CardTitle>未確認轉帳警示</CardTitle>
    </CardHeader>
    <CardContent>
      <div
        v-if="unconfirmedTransfers.length === 0"
        class="text-sm text-muted-foreground"
      >
        目前沒有未確認轉帳警示
      </div>
      <div
        v-else
        class="rounded-md border"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>轉帳 ID</TableHead>
              <TableHead>錢包 ID</TableHead>
              <TableHead>鏈/幣種</TableHead>
              <TableHead>轉帳金額</TableHead>
              <TableHead>發生時間</TableHead>
              <TableHead>持續時間</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="alert in unconfirmedTransfers"
              :key="alert.transferId"
            >
              <TableCell class="font-mono text-xs">
                {{ truncateHash(alert.transferId) }}
              </TableCell>
              <TableCell class="font-mono text-xs">{{ alert.walletId }}</TableCell>
              <TableCell>{{ alert.chain }} / {{ alert.coin }}</TableCell>
              <TableCell class="font-mono">
                {{ alert.transferAmount }}
              </TableCell>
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
import type { UnconfirmedTransfer } from '@/types/alert'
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

const unconfirmedTransfers = computed<UnconfirmedTransfer[]>(
  () => alertsStore.unconfirmedTransfersList
)

function truncateHash(hash: string): string {
  if (hash.length <= 16) return hash
  return `${hash.slice(0, 8)}...${hash.slice(-8)}`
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
