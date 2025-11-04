<template>
  <Card>
    <CardHeader>
      <CardTitle>使用者列表</CardTitle>
    </CardHeader>
    <CardContent>
      <div
        v-if="users.length === 0"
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
              <TableHead>帳號</TableHead>
              <TableHead>姓名</TableHead>
              <TableHead>電子郵件</TableHead>
              <TableHead>角色</TableHead>
              <TableHead>狀態</TableHead>
              <TableHead>最後登入</TableHead>
              <TableHead>建立時間</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="user in users"
              :key="user.id"
              class="cursor-pointer hover:bg-muted/50"
              @click="emit('select-user', user.id)"
            >
              <TableCell class="font-medium">{{ user.username }}</TableCell>
              <TableCell>{{ user.name }}</TableCell>
              <TableCell class="text-sm">{{ user.email }}</TableCell>
              <TableCell>
                <Badge :variant="getRoleVariant(user.role)">
                  {{ getRoleLabel(user.role) }}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge :variant="getStatusVariant(user.status)">
                  {{ getStatusLabel(user.status) }}
                </Badge>
              </TableCell>
              <TableCell class="text-sm text-muted-foreground">
                {{ user.lastLoginTime ? formatDateTime(user.lastLoginTime) : '-' }}
              </TableCell>
              <TableCell class="text-sm text-muted-foreground">
                {{ formatDateTime(user.createTime) }}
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
import { useUsersStore } from '@/stores/users'
import type { User, UserRole, UserStatus } from '@/types/user'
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
  'select-user': [userId: number]
}>()

const usersStore = useUsersStore()

// 從 store 取得過濾後的使用者列表
const users = computed<User[]>(() => usersStore.filteredUsers)

// 空列表訊息
const emptyMessage = computed(() => {
  if (usersStore.roleFilter || usersStore.statusFilter) {
    return '目前沒有符合篩選條件的使用者'
  }
  return '目前沒有使用者'
})

// 取得角色的 Badge variant
function getRoleVariant(role: UserRole): 'default' | 'secondary' | 'destructive' {
  switch (role) {
    case 'admin':
      return 'destructive'
    case 'finance':
    case 'support':
      return 'default'
    default:
      return 'secondary'
  }
}

// 取得角色的中文標籤
function getRoleLabel(role: UserRole): string {
  switch (role) {
    case 'admin':
      return '管理員'
    case 'operator':
      return '操作員'
    case 'viewer':
      return '檢視者'
    case 'finance':
      return '財務'
    case 'support':
      return '客服'
    default:
      return role
  }
}

// 取得狀態的 Badge variant
function getStatusVariant(status: UserStatus): 'default' | 'secondary' {
  return status === 'enabled' ? 'default' : 'secondary'
}

// 取得狀態的中文標籤
function getStatusLabel(status: UserStatus): string {
  return status === 'enabled' ? '啟用' : '停用'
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
    })
  } catch {
    return dateTimeStr
  }
}
</script>
