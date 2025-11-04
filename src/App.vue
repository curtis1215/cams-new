<template>
  <div class="min-h-screen bg-background">
    <!-- 載入畫面 -->
    <Transition name="fade">
      <div
        v-if="isLoading"
        class="fixed inset-0 flex items-center justify-center bg-background z-50"
      >
        <div class="text-center space-y-4">
          <div class="flex justify-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
          <h2 class="text-xl font-semibold">CAMS 監控系統</h2>
          <p class="text-sm text-muted-foreground">正在初始化資料庫...</p>
        </div>
      </div>
    </Transition>

    <!-- 初始化錯誤畫面 -->
    <Transition name="fade">
      <div
        v-if="initError"
        class="fixed inset-0 flex items-center justify-center bg-background z-50"
      >
        <div class="max-w-md p-6 space-y-4 text-center">
          <div class="text-destructive text-5xl">⚠️</div>
          <h2 class="text-xl font-semibold text-destructive">初始化失敗</h2>
          <p class="text-sm text-muted-foreground">{{ initError }}</p>
          <button
            @click="retryInitialization"
            class="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            重試
          </button>
        </div>
      </div>
    </Transition>

    <!-- 主要應用程式內容 -->
    <Transition name="fade">
      <router-view v-if="!isLoading && !initError" />
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useDark } from '@vueuse/core'
import { initializeDatabase } from '@/db/client'

const isLoading = ref(true)
const initError = ref<string | null>(null)

// Dark Mode 支援
const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: '',
  storageKey: 'cams-theme',
  initialValue: 'light',
})

// 監聽 dark mode 變化並更新 HTML class
watch(isDark, (dark) => {
  if (dark) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}, { immediate: true })

async function initialize() {
  try {
    console.log('[App] 開始初始化資料庫...')
    isLoading.value = true
    initError.value = null
    
    await initializeDatabase()
    
    console.log('[App] 資料庫初始化成功')
    isLoading.value = false
  } catch (error) {
    console.error('[App] 資料庫初始化失敗:', error)
    initError.value = error instanceof Error ? error.message : '未知錯誤'
    isLoading.value = false
  }
}

function retryInitialization() {
  console.log('[App] 重試初始化...')
  initialize()
}

onMounted(() => {
  initialize()
})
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
</style>
