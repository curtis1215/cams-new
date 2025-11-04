<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useDark, useToggle } from '@vueuse/core'
import { User, Lock, Mail, Sun, Moon } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/input/Input.vue'
import Label from '@/components/ui/label/Label.vue'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import CardDescription from '@/components/ui/CardDescription.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import Separator from '@/components/ui/separator/Separator.vue'

interface LoginFormState {
  username: string
  password: string
}

const router = useRouter()
const loading = ref(false)
const googleLoading = ref(false)
const showAdminLogin = ref(false)
const formError = ref('')

// Dark Mode
const isDark = useDark({
  storageKey: 'cams-theme',
  initialValue: 'light',
})
const toggleDark = useToggle(isDark)

const formState = reactive<LoginFormState>({
  username: '',
  password: '',
})

const handleLogin = async () => {
  if (!formState.username || !formState.password) {
    formError.value = '請輸入帳號與密碼'
    return
  }

  loading.value = true
  formError.value = ''

  try {
    // 模擬登入延遲
    await new Promise(resolve => setTimeout(resolve, 1000))

    // 使用 sessionStorage 儲存登入狀態
    const userData = {
      username: formState.username,
      token: 'mock-token-' + Date.now(),
      loginTime: new Date().toISOString()
    }

    sessionStorage.setItem('user', JSON.stringify(userData))
    sessionStorage.setItem('isAuthenticated', 'true')

    // 重定向到儀表板
    const redirect = router.currentRoute.value.query.redirect as string
    router.push(redirect || '/monitor/dashboard')
  } catch (error: unknown) {
    console.error('Login failed:', error)
    formError.value = error instanceof Error ? error.message : '登入失敗，請稍後再試'
  } finally {
    loading.value = false
  }
}

const handleGoogleLogin = async () => {
  googleLoading.value = true

  try {
    // 模擬 Google OAuth 流程
    await new Promise(resolve => setTimeout(resolve, 1500))

    const userData = {
      username: 'google_user@gmail.com',
      token: 'mock-google-token-' + Date.now(),
      loginTime: new Date().toISOString(),
      provider: 'google'
    }

    sessionStorage.setItem('user', JSON.stringify(userData))
    sessionStorage.setItem('isAuthenticated', 'true')

    const redirect = router.currentRoute.value.query.redirect as string
    router.push(redirect || '/monitor/dashboard')
  } catch (error: unknown) {
    console.error('Google login failed:', error)
    formError.value = 'Google 登入失敗，請稍後再試'
  } finally {
    googleLoading.value = false
  }
}

const toggleAdminLogin = () => {
  showAdminLogin.value = !showAdminLogin.value
  formError.value = ''
  formState.username = ''
  formState.password = ''
}
</script>

<template>
  <div class="relative flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
    <!-- Dark Mode Toggle - 固定在右上角 -->
    <div class="absolute right-4 top-4">
      <Button
        variant="ghost"
        size="icon"
        @click="toggleDark()"
        class="h-10 w-10"
      >
        <Sun v-if="!isDark" class="h-5 w-5" />
        <Moon v-else class="h-5 w-5" />
      </Button>
    </div>

    <Card class="w-full max-w-md">
      <CardHeader class="space-y-1 text-center">
        <CardTitle class="text-3xl font-bold tracking-tight">
          CAMS 監控系統
        </CardTitle>
        <CardDescription>
          請登入以繼續使用系統
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <!-- Google 登入按鈕 -->
        <Button
          variant="outline"
          class="w-full"
          size="lg"
          :disabled="googleLoading"
          @click="handleGoogleLogin"
        >
          <Mail class="mr-2 h-5 w-5" />
          {{ googleLoading ? '登入中...' : '使用 Google 登入' }}
        </Button>

        <div class="relative">
          <div class="absolute inset-0 flex items-center">
            <Separator class="w-full" />
          </div>
          <div class="relative flex justify-center text-xs uppercase">
            <span class="bg-background px-2 text-muted-foreground">
              或
            </span>
          </div>
        </div>

        <!-- 管理員登入切換按鈕 -->
        <Button
          variant="outline"
          class="w-full"
          size="lg"
          @click="toggleAdminLogin"
        >
          <User class="mr-2 h-5 w-5" />
          管理員登入
        </Button>

        <!-- 管理員登入表單 -->
        <div
          v-show="showAdminLogin"
          class="space-y-4 pt-4 transition-all duration-300"
        >
          <div class="space-y-2">
            <Label for="username">帳號</Label>
            <div class="relative">
              <User class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="username"
                v-model="formState.username"
                type="text"
                placeholder="請輸入帳號"
                class="pl-9"
                :disabled="loading"
                @keyup.enter="handleLogin"
              />
            </div>
          </div>

          <div class="space-y-2">
            <Label for="password">密碼</Label>
            <div class="relative">
              <Lock class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                v-model="formState.password"
                type="password"
                placeholder="請輸入密碼"
                class="pl-9"
                :disabled="loading"
                @keyup.enter="handleLogin"
              />
            </div>
          </div>

          <!-- 錯誤訊息 -->
          <div
            v-if="formError"
            class="rounded-md bg-destructive/15 p-3 text-sm text-destructive"
          >
            {{ formError }}
          </div>

          <!-- 登入按鈕 -->
          <Button
            class="w-full"
            size="lg"
            :disabled="loading"
            @click="handleLogin"
          >
            {{ loading ? '登入中...' : '登入' }}
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
