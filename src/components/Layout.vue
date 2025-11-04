<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from './layout/AppHeader.vue'
import AppSidebar from './layout/AppSidebar.vue'

const sidebarCollapsed = ref(false)

const toggleSidebar = () => {
  sidebarCollapsed.value = !sidebarCollapsed.value
}
</script>

<template>
  <div class="flex h-screen overflow-hidden bg-background">
    <!-- 側邊欄 -->
    <AppSidebar :collapsed="sidebarCollapsed" @toggle="toggleSidebar" />

    <!-- 主要內容區域 -->
    <div class="flex flex-1 flex-col overflow-hidden">
      <!-- 頁面頭部 -->
      <AppHeader @toggle-sidebar="toggleSidebar" />

      <!-- 主要內容 -->
      <main class="flex-1 overflow-y-auto overflow-x-hidden bg-muted/20 p-6">
        <div class="mx-auto max-w-7xl">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>
