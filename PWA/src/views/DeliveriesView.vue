<template>
  <div class="deliveries-view">

    <header class="app-header">
      <div class="header-content">
        <div class="user-info">
          <p class="greeting">Olá,</p>
          <h1 class="user-name">{{ courierName }}</h1>
        </div>
        <button class="notif-btn" @click="router.push('/notifications')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A1208" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
      </div>
    </header>

    <main class="main-content">

      <!-- Stats -->
      <div class="stats-row">
        <div class="stat-card stat-card--dark">
          <div class="stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            </svg>
          </div>
          <span class="stat-value">{{ String(orders.length).padStart(2,'0') }}</span>
          <span class="stat-label">Total</span>
        </div>
        <div class="stat-card stat-card--amber">
          <div class="stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
              <path d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/>
            </svg>
          </div>
          <span class="stat-value">{{ String(inProgress.length).padStart(2,'0') }}</span>
          <span class="stat-label">Em Curso</span>
        </div>
        <div class="stat-card stat-card--green">
          <div class="stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
          </div>
          <span class="stat-value">{{ String(assigned.length).padStart(2,'0') }}</span>
          <span class="stat-label">Atribuídas</span>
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
                <span v-if="o.isExchange" class="exchange-badge">TROCA</span>
                <span class="status-pill status-pill--active">{{ STATUS_LABELS[o.orderStatus] }}</span>
                <span v-if="o.etaMinutes" class="eta-badge">{{ o.etaMinutes }} min</span>
              </div>
            </div>
            <div class="card-meta">
              <div class="meta-item">
                <span class="meta-label">Prioridade</span>
                <span class="priority-badge" :class="`priority-badge--${o.priority}`">{{ PRIORITY_LABELS[o.priority] ?? o.priority }}</span>
              </div>
              <div class="meta-item meta-item--right">
                <span class="meta-label">Cliente</span>
                <span class="meta-val">{{ o.user?.username ?? o.user?.email ?? '—' }}</span>
              </div>
            </div>
            <div class="card-actions">
              <button class="btn-primary-card btn-primary-card--active" @click="o.orderStatus === 'no_destino' ? router.push(`/confirm-delivery/${o.documentId}`) : router.push(`/deliveries/${o.documentId}`)">
                <span>{{ o.orderStatus === 'no_destino' ? 'Confirmar Entrega' : 'Continuar Entrega' }}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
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
                <span v-if="o.isExchange" class="exchange-badge">TROCA</span>
                <span class="status-pill">Atribuída</span>
              </div>
            </div>
            <div class="card-meta">
              <div class="meta-item">
                <span class="meta-label">Prioridade</span>
                <span class="priority-badge" :class="`priority-badge--${o.priority}`">{{ PRIORITY_LABELS[o.priority] ?? o.priority }}</span>
              </div>
              <div class="meta-item meta-item--right">
                <span class="meta-label">Valor</span>
                <span class="meta-val">€{{ o.total?.toFixed(2) ?? '—' }}</span>
              </div>
            </div>
            <div class="card-actions">
              <button class="btn-primary-card" @click="router.push(`/deliveries/${o.documentId}`)">
                <span>Ver Detalhes</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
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
  atribuido:   'Atribuída',
  em_recolha:  'Em Recolha',
  em_transito: 'Em Trânsito',
  no_destino:  'No Destino',
  trocado:     'Trocado'
}

const PRIORITY_LABELS = {
  economica: 'Económica',
  standard:  'Standard',
  express:   'Express',
  flash:     'Flash',
  ultra:     'Ultra'
}


const orders  = ref([])
const loading = ref(true)

const inProgress = computed(() => orders.value.filter(o => ['em_recolha', 'em_transito', 'no_destino'].includes(o.orderStatus)))
const assigned   = computed(() => orders.value.filter(o => o.orderStatus === 'atribuido'))

const courierName = computed(() => {
  try {
    const p = JSON.parse(localStorage.getItem('pwa_courier_profile') || '{}')
    return p.user?.username ?? p.user?.email ?? 'Estafeta'
  } catch { return 'Estafeta' }
})

const ACTIVE_STATUSES = ['atribuido', 'em_recolha', 'em_transito', 'no_destino']

async function fetchOrders() {
  loading.value = true
  try {
    const res = await orderService.getActive()
    orders.value = (res.data ?? []).filter(o => ACTIVE_STATUSES.includes(o.orderStatus))
  } catch (e) {
    console.error('Erro ao carregar entregas:', e)
  } finally {
    loading.value = false
  }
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
  padding: 0;
  background: #fff;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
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
  border-radius: 22px;
  padding: 18px 10px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.stat-card--dark {
  background: linear-gradient(145deg, #1a0d06 0%, #2C1A0E 60%, #3d2514 100%);
  box-shadow: 0 6px 24px rgba(44,26,14,0.30);
}

.stat-card--amber {
  background: linear-gradient(145deg, #B45309 0%, #D97706 55%, #F59E0B 100%);
  box-shadow: 0 6px 24px rgba(217,119,6,0.32);
}

.stat-card--green {
  background: linear-gradient(145deg, #047857 0%, #059669 55%, #10B981 100%);
  box-shadow: 0 6px 24px rgba(5,150,105,0.30);
}

.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(255,255,255,0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.95);
  backdrop-filter: blur(4px);
}

.stat-card--dark .stat-icon {
  background: rgba(234,207,168,0.15);
  color: #EACFA8;
}

.stat-value {
  font-size: 28px;
  font-weight: 900;
  color: #fff;
  line-height: 1;
}

.stat-card--dark .stat-value { color: #EACFA8; }

.stat-label {
  font-size: 8px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: rgba(255,255,255,0.65);
}

.stat-card--dark .stat-label { color: rgba(234,207,168,0.55); }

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

.priority-badge {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 6px;
  flex-shrink: 0;
}

.priority-badge--economica { background: #F0EDE8; color: #8C7B6B; }
.priority-badge--standard  { background: #E0F2FE; color: #0369A1; }
.priority-badge--express   { background: #FEF3C7; color: #B45309; }
.priority-badge--flash     { background: #FEE2E2; color: #B91C1C; }
.priority-badge--ultra     { background: #2C1A0E; color: #EACFA8; }

.exchange-badge {
  font-size: 9px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 99px;
  background: #7C3AED;
  color: #fff;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

.card-actions { display: flex; gap: 10px; align-items: stretch; }

.btn-primary-card {
  flex: 1;
  background: #F0EDE8;
  color: #2C1A0E;
  border: none;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 800;
  padding: 16px 20px;
  cursor: pointer;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  letter-spacing: 0.1px;
  transition: transform 0.17s, box-shadow 0.17s, background 0.17s;
  box-shadow: 0 2px 8px rgba(44,26,14,0.06);
}

.btn-primary-card:hover {
  background: #E2DDD5;
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(44,26,14,0.1);
}

.btn-primary-card:active { transform: translateY(0); box-shadow: none; }

.btn-primary-card--active {
  background: linear-gradient(135deg, #2C1A0E 0%, #3d2514 100%);
  color: #EACFA8;
  box-shadow: 0 4px 16px rgba(44,26,14,0.28);
}

.btn-primary-card--active:hover {
  background: linear-gradient(135deg, #1a0f08 0%, #2C1A0E 100%);
  box-shadow: 0 8px 24px rgba(44,26,14,0.38);
}

</style>
