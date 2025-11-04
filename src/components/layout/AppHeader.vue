<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useDark, useToggle } from '@vueuse/core'
import { Menu, LogOut, User as UserIcon, Sun, Moon } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import DropdownMenu from '@/components/ui/dropdown-menu/DropdownMenu.vue'
import DropdownMenuContent from '@/components/ui/dropdown-menu/DropdownMenuContent.vue'
import DropdownMenuItem from '@/components/ui/dropdown-menu/DropdownMenuItem.vue'
import DropdownMenuLabel from '@/components/ui/dropdown-menu/DropdownMenuLabel.vue'
import DropdownMenuSeparator from '@/components/ui/dropdown-menu/DropdownMenuSeparator.vue'
import DropdownMenuTrigger from '@/components/ui/dropdown-menu/DropdownMenuTrigger.vue'
import Avatar from '@/components/ui/avatar/Avatar.vue'
import AvatarFallback from '@/components/ui/avatar/AvatarFallback.vue'

const emit = defineEmits<{
  (e: 'toggle-sidebar'): void
}>()

const router = useRouter()

// Dark Mode
const isDark = useDark({
  storageKey: 'cams-theme',
  initialValue: 'light',
})
const toggleDark = useToggle(isDark)

// 取得登入用戶資訊
const user = computed(() => {
  const userStr = sessionStorage.getItem('user')
  if (userStr) {
    try {
      return JSON.parse(userStr)
    } catch {
      return null
    }
  }
  return null
})

const username = computed(() => {
  return user.value?.username || 'User'
})

const userInitials = computed(() => {
  const name = username.value
  if (name.includes('@')) {
    // Email 格式，取第一個字母
    return name.charAt(0).toUpperCase()
  }
  // 一般用戶名，取前兩個字
  return name.slice(0, 2).toUpperCase()
})

const handleLogout = () => {
  sessionStorage.removeItem('user')
  sessionStorage.removeItem('isAuthenticated')
  router.push('/login')
}
</script>

<template>
  <header class="flex h-16 items-center justify-between border-b bg-background px-6">
    <!-- 左側：切換側邊欄按鈕 -->
    <div class="flex items-center gap-4">
      <Button
        variant="ghost"
        size="icon"
        @click="emit('toggle-sidebar')"
        class="h-9 w-9"
      >
        <Menu class="h-5 w-5" />
      </Button>
    </div>

    <!-- 右側：Dark Mode Toggle & 用戶選單 -->
    <div class="flex items-center gap-4">
      <!-- Dark Mode Toggle -->
      <Button
        variant="ghost"
        size="icon"
        @click="toggleDark()"
        class="h-9 w-9"
      >
        <Sun v-if="!isDark" class="h-5 w-5" />
        <Moon v-else class="h-5 w-5" />
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" class="relative h-9 w-9 rounded-full">
            <Avatar class="h-9 w-9">
              <AvatarFallback class="bg-primary text-primary-foreground">
                {{ userInitials }}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent class="w-56" align="end">
          <DropdownMenuLabel>
            <div class="flex flex-col space-y-1">
              <p class="text-sm font-medium leading-none">{{ username }}</p>
              <p class="text-xs leading-none text-muted-foreground">
                {{ user?.provider === 'google' ? 'Google 帳號' : '管理員' }}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem class="cursor-pointer">
            <UserIcon class="mr-2 h-4 w-4" />
            <span>個人資料</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem class="cursor-pointer text-destructive" @click="handleLogout">
            <LogOut class="mr-2 h-4 w-4" />
            <span>登出</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </header>
</template>
