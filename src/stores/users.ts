/**
 * Users Store
 * 管理使用者資料和篩選邏輯
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getDB } from '@/db/client'
import { users } from '@/db/schema'
import type { User, UserRole, UserStatus } from '@/types/user'

export const useUsersStore = defineStore('users', () => {
  // State
  const usersList = ref<User[]>([])
  const roleFilter = ref<UserRole | null>(null)
  const statusFilter = ref<UserStatus | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const filteredUsers = computed(() => {
    let filtered = usersList.value

    if (roleFilter.value) {
      filtered = filtered.filter((user) => user.role === roleFilter.value)
    }

    if (statusFilter.value) {
      filtered = filtered.filter((user) => user.status === statusFilter.value)
    }

    return filtered
  })

  /**
   * 載入所有使用者資料
   */
  async function fetchUsers() {
    loading.value = true
    error.value = null

    try {
      const db = getDB()
      const usersData = await db.select().from(users)
      usersList.value = usersData as User[]

      console.log('✅ 使用者資料載入完成')
    } catch (err) {
      error.value = err instanceof Error ? err.message : '載入使用者資料失敗'
      console.error('❌ 載入使用者資料失敗:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  /**
   * 設定角色篩選器
   */
  function filterByRole(role: UserRole | null) {
    roleFilter.value = role
  }

  /**
   * 設定狀態篩選器
   */
  function filterByStatus(status: UserStatus | null) {
    statusFilter.value = status
  }

  /**
   * 清除所有篩選器
   */
  function clearFilters() {
    roleFilter.value = null
    statusFilter.value = null
  }

  return {
    // State
    usersList,
    roleFilter,
    statusFilter,
    loading,
    error,
    // Getters
    filteredUsers,
    // Actions
    fetchUsers,
    filterByRole,
    filterByStatus,
    clearFilters,
  }
})
