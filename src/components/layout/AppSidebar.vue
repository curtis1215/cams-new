<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  LayoutDashboard,
  Activity,
  Bell,
  Gauge,
  FileText,
  BarChart,
  List,
  Plus,
  Clock,
  Loader,
  CheckCircle,
  XCircle,
  Wallet,
  ArrowLeftRight,
  Settings,
  RefreshCw,
  Edit,
  CreditCard,
  Store,
  Network,
  Percent,
  Shield,
  Users,
  UserCog,
  ScrollText,
  Cog,
  ChevronDown,
} from 'lucide-vue-next'
import ScrollArea from '@/components/ui/scroll-area/ScrollArea.vue'
import Collapsible from '@/components/ui/collapsible/Collapsible.vue'
import CollapsibleContent from '@/components/ui/collapsible/CollapsibleContent.vue'
import CollapsibleTrigger from '@/components/ui/collapsible/CollapsibleTrigger.vue'
import { cn } from '@/lib/utils'

interface Props {
  collapsed?: boolean
}

defineProps<Props>()

const route = useRoute()
const router = useRouter()

interface MenuItem {
  title: string
  icon: any
  path: string
}

interface MenuGroup {
  title: string
  icon: any
  items: MenuItem[]
}

const menuGroups: MenuGroup[] = [
  {
    title: '監控管理',
    icon: LayoutDashboard,
    items: [
      { title: '監控儀表板', icon: LayoutDashboard, path: '/monitor/dashboard' },
      { title: '交易監控', icon: Activity, path: '/monitor/transactions' },
      { title: '告警監控', icon: Bell, path: '/monitor/alerts' },
      { title: '效能監控', icon: Gauge, path: '/monitor/performance' },
      { title: '系統日誌', icon: FileText, path: '/monitor/logs' },
      { title: '監控報表', icon: BarChart, path: '/monitor/reports' },
    ],
  },
  {
    title: '訂單管理',
    icon: List,
    items: [
      { title: '訂單列表', icon: List, path: '/order/list' },
      { title: '建立訂單', icon: Plus, path: '/order/create' },
      { title: '待處理訂單', icon: Clock, path: '/order/pending' },
      { title: '處理中訂單', icon: Loader, path: '/order/processing' },
      { title: '已完成訂單', icon: CheckCircle, path: '/order/completed' },
      { title: '已取消訂單', icon: XCircle, path: '/order/cancelled' },
    ],
  },
  {
    title: '錢包管理',
    icon: Wallet,
    items: [
      { title: '錢包總覽', icon: Wallet, path: '/wallet/overview' },
      { title: '錢包交易', icon: ArrowLeftRight, path: '/wallet/transactions' },
      { title: '錢包設定', icon: Settings, path: '/wallet/settings' },
    ],
  },
  {
    title: '對帳管理',
    icon: RefreshCw,
    items: [
      { title: '自動對帳', icon: RefreshCw, path: '/reconciliation/auto' },
      { title: '手動對帳', icon: Edit, path: '/reconciliation/manual' },
    ],
  },
  {
    title: '參數設定',
    icon: Cog,
    items: [
      { title: '支付參數', icon: CreditCard, path: '/params/payment' },
      { title: '商戶參數', icon: Store, path: '/params/merchant' },
      { title: '通道參數', icon: Network, path: '/params/channel' },
      { title: '費率參數', icon: Percent, path: '/params/rate' },
      { title: '風控參數', icon: Shield, path: '/params/risk' },
    ],
  },
  {
    title: '系統管理',
    icon: Cog,
    items: [
      { title: '用戶管理', icon: Users, path: '/system/users' },
      { title: '角色管理', icon: UserCog, path: '/system/roles' },
      { title: '操作日誌', icon: ScrollText, path: '/system/logs' },
      { title: '系統設定', icon: Cog, path: '/system/settings' },
    ],
  },
]

const isPathActive = (path: string) => {
  return route.path === path
}

const isGroupActive = (group: MenuGroup) => {
  return group.items.some((item) => route.path.startsWith(item.path.split('/').slice(0, 2).join('/')))
}

const navigateTo = (path: string) => {
  router.push(path)
}
</script>

<template>
  <aside
    :class="cn(
      'flex flex-col border-r bg-background transition-all duration-300',
      collapsed ? 'w-16' : 'w-64'
    )"
  >
    <!-- Logo / 品牌 -->
    <div class="flex h-16 items-center border-b px-6">
      <h2 v-if="!collapsed" class="text-lg font-bold">
        CAMS 監控
      </h2>
      <div v-else class="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <LayoutDashboard class="h-5 w-5" />
      </div>
    </div>

    <!-- 選單區域 -->
    <ScrollArea class="flex-1 px-3 py-4">
      <nav class="space-y-2">
        <Collapsible
          v-for="group in menuGroups"
          :key="group.title"
          :default-open="isGroupActive(group)"
        >
          <CollapsibleTrigger
            :class="cn(
              'flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
              isGroupActive(group) ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
            )"
          >
            <div class="flex items-center gap-3">
              <component :is="group.icon" class="h-5 w-5 flex-shrink-0" />
              <span v-if="!collapsed">{{ group.title }}</span>
            </div>
            <ChevronDown
              v-if="!collapsed"
              class="h-4 w-4 transition-transform duration-200"
            />
          </CollapsibleTrigger>

          <CollapsibleContent v-if="!collapsed" class="space-y-1 pl-6 pt-1">
            <button
              v-for="item in group.items"
              :key="item.path"
              :class="cn(
                'flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
                isPathActive(item.path)
                  ? 'bg-accent text-accent-foreground font-medium'
                  : 'text-muted-foreground'
              )"
              @click="navigateTo(item.path)"
            >
              <component :is="item.icon" class="h-4 w-4" />
              <span>{{ item.title }}</span>
            </button>
          </CollapsibleContent>
        </Collapsible>
      </nav>
    </ScrollArea>
  </aside>
</template>
