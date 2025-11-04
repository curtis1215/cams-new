import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Layout from '../components/Layout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/monitor/dashboard'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/auth/LoginView.vue'),
    meta: {
      requiresAuth: false,
      title: '登入'
    }
  },
  {
    path: '/',
    component: Layout,
    meta: { requiresAuth: true },
    children: [
      // Monitor Module (6 routes)
      {
        path: '/monitor/dashboard',
        name: 'MonitorDashboard',
        component: () => import('../views/monitor/DashboardView.vue'),
        meta: {
          title: '監控儀表板',
          icon: 'LayoutDashboard'
        }
      },
      {
        path: '/monitor/transactions',
        name: 'MonitorTransactions',
        component: () => import('../views/monitor/TransactionsView.vue'),
        meta: {
          title: '交易監控',
          icon: 'Activity'
        }
      },
      {
        path: '/monitor/alerts',
        name: 'MonitorAlerts',
        component: () => import('../views/monitor/AlertsView.vue'),
        meta: {
          title: '告警監控',
          icon: 'Bell'
        }
      },
      {
        path: '/monitor/performance',
        name: 'MonitorPerformance',
        component: () => import('../views/monitor/PerformanceView.vue'),
        meta: {
          title: '效能監控',
          icon: 'Gauge'
        }
      },
      {
        path: '/monitor/logs',
        name: 'MonitorLogs',
        component: () => import('../views/monitor/LogsView.vue'),
        meta: {
          title: '系統日誌',
          icon: 'FileText'
        }
      },
      {
        path: '/monitor/reports',
        name: 'MonitorReports',
        component: () => import('../views/monitor/ReportsView.vue'),
        meta: {
          title: '監控報表',
          icon: 'BarChart'
        }
      },

      // Order Module (7 routes)
      {
        path: '/order/list',
        name: 'OrderList',
        component: () => import('../views/order/OrderListView.vue'),
        meta: {
          title: '訂單列表',
          icon: 'List'
        }
      },
      {
        path: '/order/create',
        name: 'OrderCreate',
        component: () => import('../views/order/OrderCreateView.vue'),
        meta: {
          title: '建立訂單',
          icon: 'Plus'
        }
      },
      {
        path: '/order/:id',
        name: 'OrderDetail',
        component: () => import('../views/order/OrderDetailView.vue'),
        meta: {
          title: '訂單詳情',
          icon: 'FileText'
        }
      },
      {
        path: '/order/pending',
        name: 'OrderPending',
        component: () => import('../views/order/OrderPendingView.vue'),
        meta: {
          title: '待處理訂單',
          icon: 'Clock'
        }
      },
      {
        path: '/order/processing',
        name: 'OrderProcessing',
        component: () => import('../views/order/OrderProcessingView.vue'),
        meta: {
          title: '處理中訂單',
          icon: 'Loader'
        }
      },
      {
        path: '/order/completed',
        name: 'OrderCompleted',
        component: () => import('../views/order/OrderCompletedView.vue'),
        meta: {
          title: '已完成訂單',
          icon: 'CheckCircle'
        }
      },
      {
        path: '/order/cancelled',
        name: 'OrderCancelled',
        component: () => import('../views/order/OrderCancelledView.vue'),
        meta: {
          title: '已取消訂單',
          icon: 'XCircle'
        }
      },

      // Wallet Module (3 routes)
      {
        path: '/wallet/overview',
        name: 'WalletOverview',
        component: () => import('../views/wallet/WalletOverviewView.vue'),
        meta: {
          title: '錢包總覽',
          icon: 'Wallet'
        }
      },
      {
        path: '/wallet/transactions',
        name: 'WalletTransactions',
        component: () => import('../views/wallet/WalletTransactionsView.vue'),
        meta: {
          title: '錢包交易',
          icon: 'ArrowLeftRight'
        }
      },
      {
        path: '/wallet/settings',
        name: 'WalletSettings',
        component: () => import('../views/wallet/WalletSettingsView.vue'),
        meta: {
          title: '錢包設定',
          icon: 'Settings'
        }
      },

      // Reconciliation Module (2 routes)
      {
        path: '/reconciliation/auto',
        name: 'ReconciliationAuto',
        component: () => import('../views/reconciliation/ReconciliationAutoView.vue'),
        meta: {
          title: '自動對帳',
          icon: 'RefreshCw'
        }
      },
      {
        path: '/reconciliation/manual',
        name: 'ReconciliationManual',
        component: () => import('../views/reconciliation/ReconciliationManualView.vue'),
        meta: {
          title: '手動對帳',
          icon: 'Edit'
        }
      },

      // Params Module (5 routes)
      {
        path: '/params/payment',
        name: 'ParamsPayment',
        component: () => import('../views/params/ParamsPaymentView.vue'),
        meta: {
          title: '支付參數',
          icon: 'CreditCard'
        }
      },
      {
        path: '/params/merchant',
        name: 'ParamsMerchant',
        component: () => import('../views/params/ParamsMerchantView.vue'),
        meta: {
          title: '商戶參數',
          icon: 'Store'
        }
      },
      {
        path: '/params/channel',
        name: 'ParamsChannel',
        component: () => import('../views/params/ParamsChannelView.vue'),
        meta: {
          title: '通道參數',
          icon: 'Network'
        }
      },
      {
        path: '/params/rate',
        name: 'ParamsRate',
        component: () => import('../views/params/ParamsRateView.vue'),
        meta: {
          title: '費率參數',
          icon: 'Percent'
        }
      },
      {
        path: '/params/risk',
        name: 'ParamsRisk',
        component: () => import('../views/params/ParamsRiskView.vue'),
        meta: {
          title: '風控參數',
          icon: 'Shield'
        }
      },

      // System Module (4 routes)
      {
        path: '/system/users',
        name: 'SystemUsers',
        component: () => import('../views/system/SystemUsersView.vue'),
        meta: {
          title: '用戶管理',
          icon: 'Users'
        }
      },
      {
        path: '/system/roles',
        name: 'SystemRoles',
        component: () => import('../views/system/SystemRolesView.vue'),
        meta: {
          title: '角色管理',
          icon: 'UserCog'
        }
      },
      {
        path: '/system/logs',
        name: 'SystemLogs',
        component: () => import('../views/system/SystemLogsView.vue'),
        meta: {
          title: '操作日誌',
          icon: 'ScrollText'
        }
      },
      {
        path: '/system/settings',
        name: 'SystemSettings',
        component: () => import('../views/system/SystemSettingsView.vue'),
        meta: {
          title: '系統設定',
          icon: 'Cog'
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFoundView.vue'),
    meta: {
      title: '頁面不存在'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Route guard for authentication
router.beforeEach((to, from, next) => {
  const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true'

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.name === 'Login' && isAuthenticated) {
    next({ path: '/' })
  } else {
    next()
  }
})

export default router
