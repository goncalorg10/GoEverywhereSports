import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../views/LoginView.vue') },
  { path: '/register', component: () => import('../views/RegisterView.vue') },
  { path: '/forgot-password', component: () => import('../views/ForgotPasswordView.vue') },
  { path: '/verify-code', component: () => import('../views/VerifyCodeView.vue') },
  { path: '/new-password', component: () => import('../views/NewPasswordView.vue') },
  { path: '/password-success', component: () => import('../views/PasswordSuccessView.vue') },
  { path: '/deliveries', component: () => import('../views/DeliveriesView.vue') },
  { path: '/deliveries/:id', component: () => import('../views/DeliveryDetailView.vue') },
  { path: '/contact-client', component: () => import('../views/ContactClientView.vue') },
  { path: '/update-status', component: () => import('../views/UpdateStatusView.vue') },
  { path: '/update-status-recolhido', component: () => import('../views/UpdateStatusRecolhidoView.vue') },
  { path: '/update-status-a-caminho', component: () => import('../views/UpdateStatusACaminhoView.vue') },
  { path: '/navigate-store', name: 'navigate-store', component: () => import('../views/NavigateStoreView.vue') },
  { path: '/navigate-client', component: () => import('../views/NavigateClientView.vue') },
  { path: '/confirm-delivery/:id', component: () => import('../views/ConfirmDeliveryView.vue') },
  { path: '/proof-delivery', component: () => import('../views/ProofDeliveryView.vue') },
  { path: '/delivery-success', component: () => import('../views/DeliverySuccessView.vue') },
  { path: '/exchange-size', component: () => import('../views/ExchangeSizeView.vue') },
  { path: '/exchange-success', component: () => import('../views/ExchangeSuccessView.vue') },
  { path: '/history', component: () => import('../views/HistoricoView.vue') },
  { path: '/profile', component: () => import('../views/PerfilView.vue') },
  { path: '/profile/edit', component: () => import('../views/EditarPerfilView.vue') },
  { path: '/notifications', component: () => import('../views/NotificationsView.vue') }
]

const PUBLIC_ROUTES = ['/', '/register', '/forgot-password', '/verify-code', '/new-password', '/password-success']

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to) => {
  const hasToken = !!localStorage.getItem('pwa_jwt')
  if (!hasToken && !PUBLIC_ROUTES.includes(to.path)) return '/'
})

export default router
