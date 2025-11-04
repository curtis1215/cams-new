<template>
  <div class="container mx-auto py-6 space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold">使用者管理</h1>
    </div>

    <!-- 使用者篩選器 -->
    <UserFilters />

    <!-- 使用者列表 -->
    <UserList @select-user="handleSelectUser" />

    <!-- 使用者詳情側邊欄 -->
    <UserDetail
      :user-id="selectedUserId"
      @close="handleCloseDetail"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { initializeDatabase } from '@/db/client'
import { useUsersStore } from '@/stores/users'
import UserFilters from '@/components/users/UserFilters.vue'
import UserList from '@/components/users/UserList.vue'
import UserDetail from '@/components/users/UserDetail.vue'

const usersStore = useUsersStore()
const selectedUserId = ref<number | null>(null)

onMounted(async () => {
  try {
    // 初始化資料庫（如果尚未初始化）
    await initializeDatabase()

    // 載入使用者資料
    await usersStore.fetchUsers()
  } catch (error) {
    console.error('[UsersView] 初始化失敗:', error)
  }
})

// 選擇使用者
function handleSelectUser(userId: number) {
  console.log('[UsersView] 選擇使用者:', userId)
  selectedUserId.value = userId
}

// 關閉詳情
function handleCloseDetail() {
  console.log('[UsersView] 關閉使用者詳情')
  selectedUserId.value = null
}
</script>
