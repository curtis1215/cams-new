<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/monitor/dashboard')
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-background">
    <div class="text-center">
      <h1 class="text-6xl font-bold text-primary">404</h1>
      <p class="mt-4 text-2xl font-semibold">頁面不存在</p>
      <p class="mt-2 text-muted-foreground">抱歉，您訪問的頁面不存在</p>
      <button
        @click="goHome"
        class="mt-8 rounded-md bg-primary px-6 py-2 text-primary-foreground hover:bg-primary/90"
      >
        返回首頁
      </button>
    </div>
  </div>
</template>
