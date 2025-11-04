<template>
  <div class="min-h-screen bg-background">
    <!-- 頂部導航列 -->
    <header class="border-b">
      <div class="container mx-auto px-4 py-4">
        <nav class="flex items-center justify-between">
          <div class="flex items-center space-x-6">
            <h1 class="text-xl font-bold">
              CAMS 監控系統
            </h1>
            <div class="flex space-x-4">
              <router-link
                to="/"
                class="text-sm font-medium transition-colors hover:text-primary"
                :class="{ 'text-primary': $route.path === '/' }"
              >
                監控儀表板
              </router-link>
              <router-link
                to="/orders"
                class="text-sm font-medium transition-colors hover:text-primary"
                :class="{ 'text-primary': $route.path === '/orders' }"
              >
                訂單管理
              </router-link>
              <router-link
                to="/users"
                class="text-sm font-medium transition-colors hover:text-primary"
                :class="{ 'text-primary': $route.path === '/users' }"
              >
                使用者管理
              </router-link>
            </div>
          </div>
        </nav>
      </div>
    </header>

    <!-- 主要內容區 -->
    <main class="container mx-auto px-4 py-6">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
// Layout 元件 - 提供全域佈局和導航
</script>
