import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import EncomendasView from '../views/EncomendasView.vue'
import EncomendaDetalheView from '../views/EncomendaDetalheView.vue'
import MonitorizacaoView from '../views/MonitorizacaoView.vue'
import EstafetasView from '../views/EstafetasView.vue'
import ParceirosView from '../views/ParceirosView.vue'
import DefinicoesView from '../views/DefinicoesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { public: true }
    },
    {
      path: '/auth/google/callback',
      component: () => import('../views/GoogleCallbackView.vue'),
      meta: { public: true }
    },
    {
      path: '/',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', redirect: '/dashboard' },
        { path: 'dashboard',    name: 'dashboard',         component: DashboardView },
        { path: 'encomendas',   name: 'encomendas',        component: EncomendasView },
        { path: 'encomendas/:id', name: 'encomenda-detalhe', component: EncomendaDetalheView },
        { path: 'monitorizacao', name: 'monitorizacao',    component: MonitorizacaoView },
        { path: 'estafetas',    name: 'estafetas',          component: EstafetasView },
        { path: 'parceiros',    name: 'parceiros',          component: ParceirosView },
        { path: 'definicoes',   name: 'definicoes',         component: DefinicoesView },
      ]
    }
  ]
})

router.beforeEach((to) => {
  const token = localStorage.getItem('bo_jwt')
  if (!to.meta.public && !token) return { name: 'login' }
  if (to.name === 'login' && token) return { name: 'dashboard' }
})

export default router
