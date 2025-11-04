<template>
  <Card>
    <CardHeader>
      <CardTitle>錢包餘額警示</CardTitle>
    </CardHeader>
    <CardContent>
      <div
        v-if="walletBalanceAlerts.length === 0"
        class="text-sm text-muted-foreground"
      >
        目前沒有錢包餘額警示
      </div>
      <div
        v-else
        class="rounded-md border"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>商戶</TableHead>
              <TableHead>錢包 ID</TableHead>
              <TableHead>錢包類型</TableHead>
              <TableHead>目前餘額</TableHead>
              <TableHead>儲存限制</TableHead>
              <TableHead>剩餘等級</TableHead>
              <TableHead>持續時間</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="alert in walletBalanceAlerts"
              :key="alert.id"
            >
              <TableCell class="font-medium">
                {{ alert.merchant }}
              </TableCell>
              <TableCell class="font-mono text-xs">{{ alert.walletId }}</TableCell>
              <TableCell>{{ alert.walletType }}</TableCell>
              <TableCell class="font-mono">
                {{ alert.currentBalance }}
              </TableCell>
              <TableCell class="font-mono">
                {{ alert.storageLimit }}
              </TableCell>
              <TableCell>
                <Badge :variant="getRemainingLevelVariant(alert.remainingLevel)">
                  {{ alert.remainingLevel }}%
                </Badge>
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
import type { WalletBalanceAlert } from '@/types/alert'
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

const walletBalanceAlerts = computed<WalletBalanceAlert[]>(
  () => alertsStore.walletBalanceAlertsList
)

function getRemainingLevelVariant(level: number): 'default' | 'secondary' | 'destructive' {
  if (level < 30) {
    return 'destructive'
  } else if (level < 60) {
    return 'default'
  } else {
    return 'secondary'
  }
}
</script>
