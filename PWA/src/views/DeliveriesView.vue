<template>
  <div class="deliveries-view">

    <header class="app-header">
      <div class="header-content">
        <div class="user-info">
          <p class="greeting">Olá,</p>
          <h1 class="user-name">{{ courierName }}</h1>
        </div>
        <button class="notif-btn" @click="router.push('/notifications')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
      </div>
    </header>

    <main class="main-content">

      <!-- Stats -->
      <div class="stats-row">
        <div class="stat-card">
          <span class="stat-label">Total</span>
          <span class="stat-value">{{ String(orders.length).padStart(2,'0') }}</span>
        </div>
        <div class="stat-card stat-card--accent">
          <span class="stat-label">Em Curso</span>
          <span class="stat-value stat-value--light">{{ String(inProgress.length).padStart(2,'0') }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Atribuídas</span>
          <span class="stat-value stat-value--muted">{{ String(assigned.length).padStart(2,'0') }}</span>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="empty-state">
        <p>A carregar entregas…</p>
      </div>

      <!-- Sem entregas -->
      <div v-else-if="orders.length === 0" class="empty-state">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14M5 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0zM5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8m-9 4h4"/></svg>
        <p>Não tens entregas atribuídas.</p>
      </div>

      <template v-else>

        <!-- Em curso -->
        <section v-if="inProgress.length > 0" class="section">
          <div class="section-header">
            <h2 class="section-title">Em Curso</h2>
            <span class="section-count">{{ inProgress.length }}</span>
          </div>
          <div class="delivery-card delivery-card--active" v-for="o in inProgress" :key="o.documentId">
            <div class="card-top">
              <div class="card-top-left">
                <span class="order-num">#{{ o.orderNumber }}</span>
                <h3 class="store-name">{{ o.store?.name ?? '—' }}</h3>
                <p class="store-addr">{{ o.store?.address ?? '—' }}</p>
              </div>
              <div class="card-top-right">
                <span class="status-pill status-pill--active">{{ STATUS_LABELS[o.orderStatus] }}</span>
                <span v-if="o.etaMinutes" class="eta-badge">{{ o.etaMinutes }} min</span>
              </div>
            </div>
            <div class="card-meta">
              <div class="meta-item">
                <span class="meta-label">Prioridade</span>
                <div class="priority-bar">
                  <span v-for="n in 7" :key="n" class="seg" :class="{ 'seg--on': n <= PRIORITY_SEGMENTS[o.priority] }"></span>
                </div>
              </div>
              <div class="meta-item meta-item--right">
                <span class="meta-label">Cliente</span>
                <span class="meta-val">{{ o.user?.username ?? o.user?.email ?? '—' }}</span>
              </div>
            </div>
            <div class="card-actions">
              <button class="btn-primary-card" @click="router.push(`/deliveries/${o.documentId}`)">Continuar Entrega</button>
              <button class="btn-map-card" @click="navigateToStore(o)">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </button>
            </div>
          </div>
        </section>

        <!-- Atribuídas -->
        <section v-if="assigned.length > 0" class="section">
          <div class="section-header">
            <h2 class="section-title">Atribuídas</h2>
            <span class="section-count">{{ assigned.length }}</span>
          </div>
          <div class="delivery-card" v-for="o in assigned" :key="o.documentId">
            <div class="card-top">
              <div class="card-top-left">
                <span class="order-num">#{{ o.orderNumber }}</span>
                <h3 class="store-name">{{ o.store?.name ?? '—' }}</h3>
                <p class="store-addr">{{ o.store?.address ?? '—' }}</p>
              </div>
              <div class="card-top-right">
                <span class="status-pill">Atribuída</span>
              </div>
            </div>
            <div class="card-meta">
              <div class="meta-item">
                <span class="meta-label">Prioridade</span>
                <div class="priority-bar">
                  <span v-for="n in 7" :key="n" class="seg" :class="{ 'seg--on': n <= PRIORITY_SEGMENTS[o.priority] }"></span>
                </div>
              </div>
              <div class="meta-item meta-item--right">
                <span class="meta-label">Valor</span>
                <span class="meta-val">€{{ o.total?.toFixed(2) ?? '—' }}</span>
              </div>
            </div>
            <div class="card-actions">
              <button class="btn-primary-card" @click="router.push(`/deliveries/${o.documentId}`)">Ver Detalhes</button>
              <button class="btn-map-card" @click="navigateToStore(o)">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </button>
            </div>
          </div>
        </section>

      </template>
    </main>

    <BottomNav active="entregas" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'
import { orderService } from '../services/api'

const router = useRouter()

const STATUS_LABELS = {
  atribuido: 'Atribuída',
  em_recolha: 'Em Recolha',
  em_transito: 'Em Trânsito'
}

const PRIORITY_SEGMENTS = {
  economica: 1, standard: 3, express: 5, flash: 6, ultra: 7
}

const orders  = ref([])
const loading = ref(true)

const inProgress = computed(() => orders.value.filter(o => o.orderStatus === 'em_recolha' || o.orderStatus === 'em_transito'))
const assigned   = computed(() => orders.value.filter(o => o.orderStatus === 'atribuido'))

const courierName = computed(() => {
  try {
    const p = JSON.parse(localStorage.getItem('pwa_courier_profile') || '{}')
    return p.user?.username ?? p.user?.email ?? 'Estafeta'
  } catch { return 'Estafeta' }
})

async function fetchOrders() {
  loading.value = true
  try {
    const res = await orderService.getActive()
    orders.value = res.data ?? []
  } catch (e) {
    console.error('Erro ao carregar entregas:', e)
  } finally {
    loading.value = false
  }
}

function navigateToStore(o) {
  router.push({
    name: 'navigate-store',
    query: {
      storeName: o.store?.name,
      storeAddress: o.store?.address,
      storeLat: o.store?.latitude,
      storeLng: o.store?.longitude,
      deliveryId: o.documentId
    }
  })
}

onMounted(fetchOrders)
</script>

<style scoped>
.deliveries-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: var(--cor-fundo);
  padding-bottom: 100px;
}

/* ── Header ────────────────────────────────────────────── */
.app-header {
  position: sticky;
  top: 0;
  background: var(--cor-fundo);
  padding: 52px 24px 16px;
  z-index: 50;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.greeting {
  font-size: 13px;
  color: var(--cor-texto-secundario);
  font-weight: 500;
  margin-bottom: 2px;
}

.user-name {
  font-size: 28px;
  font-weight: 900;
  color: var(--cor-texto-principal);
  letter-spacing: -0.5px;
}

.notif-btn {
  width: 44px;
  height: 44px;
  background: #fff;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  flex-shrink: 0;
}

/* ── Main ───────────────────────────────────────────────── */
.main-content { padding: 16px 24px 0; }

/* ── Stats ──────────────────────────────────────────────── */
.stats-row {
  display: flex;
  gap: 10px;
  margin-bottom: 28px;
}

.stat-card {
  flex: 1;
  background: #fff;
  border-radius: 16px;
  padding: 16px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}

.stat-card--accent {
  background: var(--cor-primaria);
}

.stat-label {
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--cor-texto-secundario);
}

.stat-card--accent .stat-label { color: rgba(234,207,168,0.6); }

.stat-value {
  font-size: 28px;
  font-weight: 900;
  color: var(--cor-texto-principal);
}

.stat-value--light { color: #EACFA8; }
.stat-value--muted { color: var(--cor-texto-secundario); }

/* ── Empty ──────────────────────────────────────────────── */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 60px 24px;
  color: var(--cor-texto-secundario);
  font-size: 14px;
  font-weight: 600;
  text-align: center;
}

/* ── Section ────────────────────────────────────────────── */
.section { margin-bottom: 28px; }

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.section-title {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.section-count {
  font-size: 11px;
  font-weight: 800;
  background: var(--cor-primaria);
  color: #EACFA8;
  padding: 2px 8px;
  border-radius: 99px;
}

/* ── Delivery card ──────────────────────────────────────── */
.delivery-card {
  background: #fff;
  border-radius: 20px;
  padding: 20px;
  margin-bottom: 14px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
  border: 1.5px solid transparent;
}

.delivery-card--active {
  border-color: var(--cor-primaria);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  gap: 12px;
}

.card-top-left { flex: 1; }

.order-num {
  font-size: 10px;
  font-weight: 800;
  color: var(--cor-texto-secundario);
  letter-spacing: 0.5px;
  display: block;
  margin-bottom: 4px;
}

.store-name {
  font-size: 16px;
  font-weight: 900;
  color: var(--cor-texto-principal);
  letter-spacing: -0.3px;
  margin-bottom: 3px;
}

.store-addr {
  font-size: 12px;
  color: var(--cor-texto-secundario);
  line-height: 1.4;
}

.card-top-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
}

.status-pill {
  font-size: 10px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 99px;
  background: #F0EDE8;
  color: var(--cor-texto-secundario);
  white-space: nowrap;
}

.status-pill--active {
  background: var(--cor-primaria);
  color: #EACFA8;
}

.eta-badge {
  font-size: 11px;
  font-weight: 800;
  background: #F0EDE8;
  color: var(--cor-texto-principal);
  padding: 3px 8px;
  border-radius: 6px;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 20px;
}

.meta-item { display: flex; flex-direction: column; gap: 5px; }
.meta-item--right { align-items: flex-end; }

.meta-label {
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #A39B91;
}

.meta-val {
  font-size: 13px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.priority-bar { display: flex; gap: 4px; }

.seg {
  width: 14px;
  height: 5px;
  border-radius: 3px;
  background: #E2DDD5;
}

.seg--on { background: var(--cor-primaria); }

.card-actions { display: flex; gap: 10px; }

.btn-primary-card {
  flex: 1;
  background: var(--cor-primaria);
  color: #EACFA8;
  border: none;
  border-radius: 50px;
  font-size: 14px;
  font-weight: 800;
  padding: 15px;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.2s;
}

.btn-primary-card:hover { background: #1a0f08; }

.btn-map-card {
  width: 50px;
  height: 50px;
  background: #F0EDE8;
  border: none;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-primaria);
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.2s;
}

.btn-map-card:hover { background: #E2DDD5; }
</style>
