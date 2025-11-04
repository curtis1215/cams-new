<template>
  <!-- 遮罩層 -->
  <Transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 z-40"
      @click="handleClose"
    />
  </Transition>

  <!-- 側邊欄 -->
  <Transition name="slide">
    <div
      v-if="isOpen"
      class="fixed right-0 top-0 bottom-0 w-full sm:w-[600px] bg-background z-50 overflow-y-auto shadow-2xl"
    >
      <div class="p-6 space-y-6">
        <!-- 標題與關閉按鈕 -->
        <div class="flex items-center justify-between border-b pb-4">
          <h2 class="text-2xl font-bold">使用者詳情</h2>
          <Button
            variant="ghost"
            size="sm"
            @click="handleClose"
          >
            ✕
          </Button>
        </div>

        <div v-if="user" class="space-y-6">
          <!-- 基本資訊 -->
          <Card>
            <CardHeader>
              <CardTitle>基本資訊</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <div class="grid grid-cols-3 gap-2">
                <span class="text-sm text-muted-foreground">使用者 ID:</span>
                <span class="col-span-2 font-medium">{{ user.id }}</span>
              </div>
              <div class="grid grid-cols-3 gap-2">
                <span class="text-sm text-muted-foreground">帳號:</span>
                <span class="col-span-2 font-medium">{{ user.username }}</span>
              </div>
              <div class="grid grid-cols-3 gap-2">
                <span class="text-sm text-muted-foreground">姓名:</span>
                <span class="col-span-2 font-medium">{{ user.name }}</span>
              </div>
              <div class="grid grid-cols-3 gap-2">
                <span class="text-sm text-muted-foreground">電子郵件:</span>
                <span class="col-span-2 font-medium">{{ user.email }}</span>
              </div>
            </CardContent>
          </Card>

          <!-- 角色與狀態 -->
          <Card>
            <CardHeader>
              <CardTitle>角色與狀態</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <div class="grid grid-cols-3 gap-2">
                <span class="text-sm text-muted-foreground">角色:</span>
                <div class="col-span-2">
                  <Badge :variant="getRoleVariant(user.role)">
                    {{ getRoleLabel(user.role) }}
                  </Badge>
                </div>
              </div>
              <div class="grid grid-cols-3 gap-2">
                <span class="text-sm text-muted-foreground">狀態:</span>
                <div class="col-span-2">
                  <Badge :variant="getStatusVariant(user.status)">
                    {{ getStatusLabel(user.status) }}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <!-- 時間資訊 -->
          <Card>
            <CardHeader>
              <CardTitle>時間資訊</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <div class="grid grid-cols-3 gap-2">
                <span class="text-sm text-muted-foreground">建立時間:</span>
                <span class="col-span-2 font-mono text-sm">{{ formatDateTime(user.createTime) }}</span>
              </div>
              <div class="grid grid-cols-3 gap-2">
                <span class="text-sm text-muted-foreground">最後登入:</span>
                <span class="col-span-2 font-mono text-sm">
                  {{ user.lastLoginTime ? formatDateTime(user.lastLoginTime) : '尚未登入' }}
                </span>
              </div>
            </CardContent>
          </Card>

          <!-- 操作按鈕 -->
          <Card>
            <CardHeader>
              <CardTitle>操作</CardTitle>
            </CardHeader>
            <CardContent class="space-y-2">
              <Button
                variant="outline"
                class="w-full"
                @click="handleEdit"
              >
                編輯使用者
              </Button>
              <Button
                variant="outline"
                class="w-full"
                @click="handleToggleStatus"
              >
                {{ user.status === 'enabled' ? '停用使用者' : '啟用使用者' }}
              </Button>
              <Button
                variant="destructive"
                class="w-full"
                @click="handleDelete"
              >
                刪除使用者
              </Button>
            </CardContent>
          </Card>
        </div>

        <div v-else class="text-center py-8 text-muted-foreground">
          載入中...
        </div>
      </div>
    </div>
  </Transition>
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
import Badge from '@/components/ui/Badge.vue'

interface Props {
  userId: number | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
}>()

const usersStore = useUsersStore()

// 側邊欄開啟狀態
const isOpen = computed(() => props.userId !== null)

// 當前使用者
const user = computed(() => {
  if (!props.userId) return null
  return usersStore.usersList.find((u) => u.id === props.userId) || null
})

// 關閉側邊欄
function handleClose() {
  emit('close')
}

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

// 編輯使用者
function handleEdit() {
  console.log('[UserDetail] 編輯使用者:', user.value?.id)
  // TODO: 實作編輯功能
}

// 切換使用者狀態
function handleToggleStatus() {
  console.log('[UserDetail] 切換狀態:', user.value?.id)
  // TODO: 實作切換狀態功能
}

// 刪除使用者
function handleDelete() {
  console.log('[UserDetail] 刪除使用者:', user.value?.id)
  // TODO: 實作刪除功能
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
