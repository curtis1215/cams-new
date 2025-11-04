<template>
  <Card>
    <CardHeader>
      <CardTitle>風險地址警示</CardTitle>
    </CardHeader>
    <CardContent>
      <div
        v-if="riskAddressAlerts.length === 0"
        class="text-sm text-muted-foreground"
      >
        目前沒有風險地址警示
      </div>
      <div
        v-else
        class="rounded-md border"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>商戶</TableHead>
              <TableHead>鏈/幣種</TableHead>
              <TableHead>來源地址</TableHead>
              <TableHead>目標地址</TableHead>
              <TableHead>用戶 ID</TableHead>
              <TableHead>持續時間</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="alert in riskAddressAlerts"
              :key="alert.id"
            >
              <TableCell class="font-medium">
                {{ alert.merchant }}
              </TableCell>
              <TableCell>{{ alert.chain }} / {{ alert.coin }}</TableCell>
              <TableCell class="font-mono text-xs">
                {{ truncateAddress(alert.fromAddress) }}
              </TableCell>
              <TableCell class="font-mono text-xs">
                {{ truncateAddress(alert.toAddress) }}
              </TableCell>
              <TableCell class="text-sm">{{ alert.userId }}</TableCell>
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
import type { RiskAddressAlert } from '@/types/alert'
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

const riskAddressAlerts = computed<RiskAddressAlert[]>(() => alertsStore.riskAddressAlertsList)

function truncateAddress(address: string): string {
  if (address.length <= 16) return address
  return `${address.slice(0, 8)}...${address.slice(-8)}`
}
</script>
