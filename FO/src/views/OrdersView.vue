<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { isLoggedIn } from '@/stores/auth'
import { orderService } from '@/services/api'

const router = useRouter()
const orders = ref([])
const loading = ref(true)

const STORE_LOGOS = {
  'decathlon': '/images/logos/logo-decathlon.png',
  'jd-sports': '/images/logos/logo-jd.png',
  'sports-direct': '/images/logos/logo-sports_direct.png',
}

const STATUS_LABELS = {
  pendente: 'PENDENTE',
  confirmado: 'CONFIRMADO',
  atribuido: 'ATRIBUÍDO',
  em_recolha: 'EM RECOLHA',
  em_transito: 'EM TRÂNSITO',
  entregue: 'ENTREGUE',
  cancelado: 'CANCELADO',
  rejeitado: 'REJEITADO'
}
const STATUS_CLASS = {
  pendente: 'pending',
  confirmado: 'pending',
  atribuido: 'active',
  em_recolha: 'active',
  em_transito: 'active',
  entregue: 'success',
  cancelado: 'cancelled',
  rejeitado: 'cancelled'
}

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })
}
function fmt(n) { return '€' + (n || 0).toFixed(2).replace('.', ',') }
function storeSlug(store) { return store?.slug || '' }
function logoForStore(store) { return STORE_LOGOS[storeSlug(store)] || null }

onMounted(async () => {
  if (!isLoggedIn.value) { router.replace('/login'); return }
  try {
    const res = await orderService.getMyOrders()
    orders.value = res.data || []
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="orders-view container">
    <div class="orders-header animate-fade-up stagger-1">
      <h1 class="orders-title">AS MINHAS ENCOMENDAS</h1>
      <p class="orders-sub">Histórico completo das tuas encomendas.</p>
    </div>

    <div v-if="loading" class="empty-state">A carregar encomendas…</div>

    <div v-else-if="orders.length === 0" class="empty-state animate-fade-up stagger-2">
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" opacity="0.25"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
      <p>Ainda não tens encomendas.</p>
      <RouterLink to="/lojas" class="btn-explore">Explorar lojas →</RouterLink>
    </div>

    <div v-else class="orders-list animate-fade-up stagger-2">
      <div v-for="order in orders" :key="order.documentId" class="order-card">
        <div class="order-logo">
          <img v-if="logoForStore(order.store)" :src="logoForStore(order.store)" :alt="order.store?.name" />
          <div v-else class="logo-placeholder">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
          </div>
        </div>

        <div class="order-info">
          <p class="order-number">ENCOMENDA #{{ order.orderNumber }}</p>
          <h3 class="order-store">{{ order.store?.name || '—' }}</h3>
          <p class="order-date">{{ formatDate(order.createdAt) }}</p>
          <div class="order-items-preview" v-if="order.items?.length">
            <span v-for="(item, i) in order.items.slice(0, 2)" :key="i" class="item-pill">
              {{ item.product?.name || 'Produto' }} × {{ item.quantity }}
            </span>
            <span v-if="order.items.length > 2" class="item-pill muted">+{{ order.items.length - 2 }} mais</span>
          </div>
        </div>

        <div class="order-status-col">
          <span class="status-badge" :class="STATUS_CLASS[order.orderStatus]">
            {{ STATUS_LABELS[order.orderStatus] || order.orderStatus }}
          </span>
        </div>

        <div class="order-actions">
          <p class="order-total">{{ fmt(order.total) }}</p>
          <RouterLink v-if="['pendente','confirmado','atribuido','em_recolha','em_transito'].includes(order.orderStatus)" to="/tracking" class="btn-track">
            Tracking →
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orders-view {
  padding-top: 2.5rem;
  padding-bottom: 5rem;
}
.orders-header { margin-bottom: 2.5rem; }
.orders-title {
  font-size: clamp(1.75rem, 3vw, 2.75rem);
  font-weight: 900;
  letter-spacing: -0.03em;
}
.orders-sub { font-size: 0.95rem; opacity: 0.6; margin-top: 0.4rem; }

.empty-state {
  text-align: center;
  padding: 4rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  font-size: 0.95rem;
  opacity: 0.55;
}
.btn-explore {
  display: inline-block;
  padding: 0.85rem 1.75rem;
  border-radius: var(--radius-full);
  background: var(--color-text);
  color: var(--color-white);
  font-weight: 800;
  font-size: 0.85rem;
  text-decoration: none;
  opacity: 1;
}

.orders-list { display: flex; flex-direction: column; gap: 1rem; }

.order-card {
  background: #e8ded4;
  border-radius: var(--radius-lg);
  padding: 1.75rem 2rem;
  display: flex;
  align-items: center;
  gap: 1.75rem;
}

.order-logo img,
.logo-placeholder {
  width: 72px; height: 72px;
  border-radius: var(--radius-md);
  object-fit: contain;
  background: #fff;
  padding: 0.4rem;
  flex-shrink: 0;
}
.logo-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.4;
}

.order-info { flex: 1; min-width: 0; }
.order-number {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.5;
  margin-bottom: 0.25rem;
}
.order-store {
  font-size: 1rem;
  font-weight: 900;
  margin-bottom: 0.2rem;
}
.order-date {
  font-size: 0.75rem;
  opacity: 0.5;
  font-weight: 600;
  margin-bottom: 0.6rem;
}
.order-items-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}
.item-pill {
  font-size: 0.7rem;
  font-weight: 700;
  background: rgba(26,22,20,0.08);
  padding: 0.2rem 0.6rem;
  border-radius: 99px;
}
.item-pill.muted { opacity: 0.55; }

.order-status-col { flex-shrink: 0; }
.status-badge {
  display: inline-block;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 0.4rem 0.85rem;
  border-radius: 99px;
}
.status-badge.success { background: #c9ebd8; color: #1a6b3a; }
.status-badge.active { background: #fde4d0; color: #c94a0c; }
.status-badge.pending { background: rgba(26,22,20,0.1); color: var(--color-text); }
.status-badge.cancelled { background: #fde0e0; color: #c94040; }

.order-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.6rem;
  flex-shrink: 0;
  min-width: 110px;
}
.order-total {
  font-size: 1.25rem;
  font-weight: 900;
  letter-spacing: -0.02em;
}
.btn-track {
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--color-text);
  text-decoration: none;
  opacity: 0.75;
  transition: opacity 0.15s;
}
.btn-track:hover { opacity: 1; }

@media (max-width: 820px) {
  .order-card { flex-wrap: wrap; gap: 1rem; padding: 1.5rem; }
  .order-status-col { display: none; }
  .order-actions { flex-direction: row; align-items: center; width: 100%; justify-content: space-between; min-width: 0; }
}
@media (max-width: 500px) {
  .order-logo img, .logo-placeholder { width: 52px; height: 52px; }
}
</style>
