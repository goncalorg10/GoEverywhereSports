import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    scrollBehavior: () => ({ top: 0, behavior: 'instant' }),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeView
        },
        {
            path: '/lojas',
            name: 'lojas',
            component: () => import('../views/LojasView.vue')
        },
        {
            path: '/sobre-nos',
            name: 'sobre-nos',
            component: () => import('../views/SobreNosView.vue')
        },
        {
            path: '/login',
            name: 'login',
            component: () => import('../views/LoginView.vue')
        },
        {
            path: '/registo',
            name: 'registo',
            component: () => import('../views/RegisterView.vue')
        },
        {
            path: '/lojas/:storeId',
            name: 'loja-detail',
            component: () => import('../views/LojaDetailView.vue')
        },
        {
            path: '/lojas/:storeId/produto/:productId',
            name: 'product-detail',
            component: () => import('../views/ProductView.vue')
        },
        {
            path: '/carrinho',
            name: 'carrinho',
            component: () => import('../views/CartView.vue')
        },
        {
            path: '/checkout',
            name: 'checkout',
            component: () => import('../views/CheckoutView.vue')
        },
        {
            path: '/conta',
            name: 'conta',
            component: () => import('../views/AccountView.vue')
        },
        {
            path: '/encomendas',
            name: 'encomendas',
            component: () => import('../views/OrdersView.vue')
        },
        {
            path: '/tracking',
            name: 'tracking',
            component: () => import('../views/TrackingView.vue')
        },
        {
            path: '/tracking/contactar',
            name: 'contactar-estafeta',
            component: () => import('../views/ContactCourierView.vue')
        },
        {
            path: '/lojas/:storeId/painel',
            name: 'partner-dashboard',
            component: () => import('../views/PartnerDashboardView.vue')
        }
    ]
})

export default router
