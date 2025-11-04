<template>
  <Card>
    <CardHeader>
      <CardTitle>區塊高度異常警示</CardTitle>
    </CardHeader>
    <CardContent>
      <div
        v-if="heightAlerts.length === 0"
        class="text-sm text-muted-foreground"
      >
        目前沒有區塊高度異常警示
      </div>
      <div
        v-else
        class="rounded-md border"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>區塊鏈</TableHead>
              <TableHead>服務高度</TableHead>
              <TableHead>節點高度</TableHead>
              <TableHead>鏈高度</TableHead>
              <TableHead>警示原因</TableHead>
              <TableHead>嚴重程度</TableHead>
              <TableHead>持續時間</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="alert in heightAlerts"
              :key="alert.id"
            >
              <TableCell class="font-medium">
                {{ alert.chain }}
              </TableCell>
              <TableCell class="font-mono">{{ alert.serviceHeight }}</TableCell>
              <TableCell class="font-mono">{{ alert.nodeHeight }}</TableCell>
              <TableCell class="font-mono">{{ alert.chainHeight }}</TableCell>
              <TableCell>{{ alert.alertReason }}</TableCell>
              <TableCell>
                <Badge :variant="getSeverityVariant(alert.severity)">
                  {{ getSeverityLabel(alert.severity) }}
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
import type { HeightAlert } from '@/types/alert'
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

const heightAlerts = computed<HeightAlert[]>(() => alertsStore.heightAlertsList)

function getSeverityVariant(severity: string): 'default' | 'secondary' | 'destructive' {
  switch (severity) {
    case 'high':
      return 'destructive'
    case 'medium':
      return 'default'
    case 'low':
      return 'secondary'
    default:
      return 'secondary'
  }
}

function getSeverityLabel(severity: string): string {
  switch (severity) {
    case 'high':
      return '高'
    case 'medium':
      return '中'
    case 'low':
      return '低'
    default:
      return severity
  }
}
</script>
