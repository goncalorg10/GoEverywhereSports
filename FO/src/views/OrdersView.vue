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
  pendente: 'PENDENTE', confirmado: 'CONFIRMADO', atribuido: 'ATRIBUÍDO',
  em_recolha: 'EM RECOLHA', em_transito: 'EM TRÂNSITO', no_destino: 'NO DESTINO',
  entregue: 'ENTREGUE', trocado: 'TROCADO', cancelado: 'CANCELADO', rejeitado: 'REJEITADO'
}

const STATUS_LIGHT = {
  pendente:    { bg: '#F1F5F9', color: '#475569', dot: '#94A3B8' },
  confirmado:  { bg: '#EFF6FF', color: '#1D4ED8', dot: '#3B82F6' },
  atribuido:   { bg: '#EEF2FF', color: '#4338CA', dot: '#818CF8' },
  em_recolha:  { bg: '#FFFBEB', color: '#92400E', dot: '#F59E0B' },
  em_transito: { bg: '#FFF7ED', color: '#9A3412', dot: '#F97316' },
  no_destino:  { bg: '#F0FDFA', color: '#0F766E', dot: '#14B8A6' },
  entregue:    { bg: '#F0FDF4', color: '#166534', dot: '#22C55E' },
  trocado:     { bg: '#FAF5FF', color: '#6B21A8', dot: '#A855F7' },
  cancelado:   { bg: '#FEF2F2', color: '#991B1B', dot: '#EF4444' },
  rejeitado:   { bg: '#FFF1F2', color: '#9F1239', dot: '#F43F5E' },
}
const FALLBACK = { bg: '#F1F5F9', color: '#475569', dot: '#94A3B8' }

function chipStyle(status) {
  const c = STATUS_LIGHT[status] ?? FALLBACK
  return { background: c.bg, color: c.color }
}
function dotColor(status) {
  return (STATUS_LIGHT[status] ?? FALLBACK).dot
}

function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })
}
function fmt(n) { return '€' + (n || 0).toFixed(2).replace('.', ',') }
function logoForStore(store) { return STORE_LOGOS[store?.slug || ''] || null }

const HISTORY_STATUSES = ['entregue', 'trocado', 'cancelado', 'rejeitado']

onMounted(async () => {
  if (!isLoggedIn.value) { router.replace('/login'); return }
  try {
    const res = await orderService.getMyOrders()
    orders.value = (res.data || []).filter(o => HISTORY_STATUSES.includes(o.orderStatus))
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="orders-page">
    <!-- Background blobs -->
    <div class="bg-blob bg-blob-1"></div>
    <div class="bg-blob bg-blob-2"></div>
    <div class="bg-blob bg-blob-3"></div>

    <div class="orders-view container">
      <div class="orders-header animate-fade-up stagger-1">
        <h1 class="orders-title">AS MINHAS ENCOMENDAS</h1>
        <p class="orders-sub">Histórico completo das tuas encomendas.</p>
      </div>

      <div v-if="loading" class="empty-state">A carregar encomendas…</div>

      <div v-else-if="orders.length === 0" class="empty-state animate-fade-up stagger-2">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" opacity="0.3"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <p>Ainda não tens encomendas.</p>
        <RouterLink to="/lojas" class="btn-explore">Explorar lojas →</RouterLink>
      </div>

      <div v-else class="orders-list animate-fade-up stagger-2">
        <div
          v-for="order in orders"
          :key="order.documentId"
          class="order-card"
        >
          <!-- Status accent line -->
          <div class="card-accent" :style="{ background: dotColor(order.orderStatus) }"></div>

          <!-- Logo -->
          <div class="order-logo">
            <img v-if="logoForStore(order.store)" :src="logoForStore(order.store)" :alt="order.store?.name" />
            <div v-else class="logo-placeholder">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            </div>
          </div>

          <!-- Info -->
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

          <!-- Status -->
          <div class="order-status-col">
            <span class="status-chip" :style="chipStyle(order.orderStatus)">
              <span class="chip-dot" :style="{ background: dotColor(order.orderStatus) }"></span>
              {{ STATUS_LABELS[order.orderStatus] || order.orderStatus }}
            </span>
          </div>

          <!-- Actions -->
          <div class="order-actions">
            <p class="order-total">{{ fmt(order.total) }}</p>
            <RouterLink
              v-if="['pendente','confirmado','atribuido','em_recolha','em_transito'].includes(order.orderStatus)"
              to="/tracking"
              class="btn-track"
            >Tracking →</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ── Page shell ─────────────────────────────────────────── */
.orders-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

/* Background blobs to make glassmorphism visible */
.bg-blob {
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  filter: blur(80px);
}
.bg-blob-1 {
  width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(196,172,148,0.35) 0%, transparent 70%);
  top: -150px; right: -100px;
}
.bg-blob-2 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(139,100,80,0.25) 0%, transparent 70%);
  bottom: -80px; left: -120px;
}
.bg-blob-3 {
  width: 350px; height: 350px;
  background: radial-gradient(circle, rgba(200,185,165,0.2) 0%, transparent 70%);
  top: 40%; left: 40%;
}

/* ── Content ────────────────────────────────────────────── */
.orders-view {
  position: relative;
  z-index: 1;
  padding-top: 2.5rem;
  padding-bottom: 5rem;
}

.orders-header { margin-bottom: 2.5rem; }
.orders-title {
  font-size: clamp(1.75rem, 3vw, 2.75rem);
  font-weight: 900;
  letter-spacing: -0.03em;
}
.orders-sub { font-size: 0.95rem; opacity: 0.55; margin-top: 0.4rem; }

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
}

/* ── Cards ──────────────────────────────────────────────── */
.orders-list { display: flex; flex-direction: column; gap: 0.875rem; }

.order-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem 1.75rem;
  border-radius: 1.375rem;
  overflow: hidden;

  /* Glassmorphism */
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.75);
  box-shadow:
    0 4px 24px rgba(26, 22, 20, 0.07),
    inset 0 1px 0 rgba(255,255,255,0.9);

  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}
.order-card:hover {
  background: rgba(255, 255, 255, 0.72);
  transform: translateY(-2px);
  box-shadow:
    0 10px 40px rgba(26, 22, 20, 0.11),
    inset 0 1px 0 rgba(255,255,255,1);
}

/* Sheen on hover */
.order-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.45) 50%, transparent 60%);
  transform: translateX(-150%);
  transition: transform 0.6s ease;
  pointer-events: none;
}
.order-card:hover::before { transform: translateX(150%); }

/* Left accent bar */
.card-accent {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  border-radius: 4px 0 0 4px;
}

/* Logo */
.order-logo img,
.logo-placeholder {
  width: 62px; height: 62px;
  border-radius: 1rem;
  object-fit: contain;
  background: rgba(255,255,255,0.8);
  padding: 0.4rem;
  flex-shrink: 0;
  border: 1px solid rgba(0,0,0,0.05);
}
.logo-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.3;
}

/* Info */
.order-info { flex: 1; min-width: 0; }
.order-number {
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.38;
  margin-bottom: 0.18rem;
}
.order-store {
  font-size: 0.95rem;
  font-weight: 900;
  margin-bottom: 0.12rem;
}
.order-date {
  font-size: 0.68rem;
  opacity: 0.42;
  font-weight: 600;
  margin-bottom: 0.55rem;
}
.order-items-preview { display: flex; flex-wrap: wrap; gap: 0.3rem; }
.item-pill {
  font-size: 0.62rem;
  font-weight: 700;
  background: rgba(26,22,20,0.07);
  padding: 0.18rem 0.55rem;
  border-radius: 99px;
}
.item-pill.muted { opacity: 0.5; }

/* Status chip */
.order-status-col { flex-shrink: 0; }
.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.8px;
  padding: 0.35rem 0.85rem;
  border-radius: 99px;
}
.chip-dot {
  width: 5px; height: 5px;
  border-radius: 50%;
  flex-shrink: 0;
}

/* Actions */
.order-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
  flex-shrink: 0;
  min-width: 100px;
}
.order-total {
  font-size: 1.2rem;
  font-weight: 900;
  letter-spacing: -0.02em;
}
.btn-track {
  font-size: 0.7rem;
  font-weight: 800;
  color: var(--color-text);
  text-decoration: none;
  opacity: 0.55;
  transition: opacity 0.15s;
}
.btn-track:hover { opacity: 1; }

/* ── Responsive ─────────────────────────────────────────── */
@media (max-width: 820px) {
  .order-card { flex-wrap: wrap; gap: 0.85rem; padding: 1.25rem 1.25rem; }
  .order-status-col { display: none; }
  .order-actions { flex-direction: row; align-items: center; width: 100%; justify-content: space-between; min-width: 0; }
}
@media (max-width: 500px) {
  .order-logo img, .logo-placeholder { width: 48px; height: 48px; }
}
</style>
