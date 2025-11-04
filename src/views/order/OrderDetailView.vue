<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const orderId = route.params.id
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold">訂單詳情</h1>
      <p class="text-muted-foreground">訂單編號: {{ orderId }}</p>
    </div>
    <div class="rounded-lg border bg-card p-6">
      <p>訂單詳情內容開發中...</p>
    </div>
  </div>
</template>
