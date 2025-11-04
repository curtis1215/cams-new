<template>
  <Card>
    <CardHeader>
      <CardTitle>使用者篩選</CardTitle>
    </CardHeader>
    <CardContent class="space-y-4">
      <!-- 角色篩選 -->
      <div class="space-y-2">
        <label class="text-sm font-medium">角色</label>
        <div class="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            :class="{ 'bg-primary text-primary-foreground': usersStore.roleFilter === null }"
            @click="usersStore.filterByRole(null)"
          >
            全部 ({{ totalCount }})
          </Button>
          <Button
            v-for="role in roleOptions"
            :key="role.value"
            variant="outline"
            size="sm"
            :class="{ 'bg-primary text-primary-foreground': usersStore.roleFilter === role.value }"
            @click="usersStore.filterByRole(role.value)"
          >
            {{ role.label }} ({{ getRoleCount(role.value) }})
          </Button>
        </div>
      </div>

      <!-- 狀態篩選 -->
      <div class="space-y-2">
        <label class="text-sm font-medium">狀態</label>
        <div class="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            :class="{ 'bg-secondary': usersStore.statusFilter === 'enabled' }"
            @click="toggleStatusFilter('enabled')"
          >
            啟用 ({{ getStatusCount('enabled') }})
          </Button>
          <Button
            variant="outline"
            size="sm"
            :class="{ 'bg-secondary': usersStore.statusFilter === 'disabled' }"
            @click="toggleStatusFilter('disabled')"
          >
            停用 ({{ getStatusCount('disabled') }})
          </Button>
        </div>
      </div>

      <!-- 清除篩選按鈕 -->
      <div v-if="hasActiveFilters">
        <Button
          variant="outline"
          size="sm"
          @click="clearAllFilters"
        >
          清除所有篩選
        </Button>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUsersStore } from '@/stores/users'
import type { UserRole, UserStatus } from '@/types/user'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Button from '@/components/ui/Button.vue'

const usersStore = useUsersStore()

// 角色選項
const roleOptions: Array<{ value: UserRole; label: string }> = [
  { value: 'admin', label: '管理員' },
  { value: 'operator', label: '操作員' },
  { value: 'viewer', label: '檢視者' },
  { value: 'finance', label: '財務' },
  { value: 'support', label: '客服' },
]

// 總使用者數
const totalCount = computed(() => usersStore.usersList.length)

// 是否有啟用的篩選
const hasActiveFilters = computed(() => {
  return usersStore.roleFilter !== null || usersStore.statusFilter !== null
})

// 取得特定角色的使用者數量
function getRoleCount(role: UserRole): number {
  return usersStore.usersList.filter((user) => user.role === role).length
}

// 取得特定狀態的使用者數量
function getStatusCount(status: UserStatus): number {
  return usersStore.usersList.filter((user) => user.status === status).length
}

// 切換狀態篩選
function toggleStatusFilter(status: UserStatus) {
  if (usersStore.statusFilter === status) {
    usersStore.filterByStatus(null)
  } else {
    usersStore.filterByStatus(status)
  }
}

// 清除所有篩選
function clearAllFilters() {
  usersStore.clearFilters()
}
</script>
