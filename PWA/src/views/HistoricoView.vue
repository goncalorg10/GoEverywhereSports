<template>
  <div class="historico-view">

    <!-- Dark hero -->
    <div class="hero">
      <div class="hero-top-row">
        <span class="hero-badge">HISTÓRICO</span>
        <NotifBell />
      </div>
      <h1 class="hero-title">Entregas</h1>
      <p class="hero-sub">Todas as tuas entregas concluídas</p>

      <div class="hero-stats" v-if="!loading && orders.length">
        <div class="hero-stat">
          <span class="hero-stat-val">{{ entregueCount }}</span>
          <span class="hero-stat-lbl">Entregues</span>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="loading-wrap">
      <div class="spinner"></div>
    </div>

    <!-- Empty -->
    <div v-else-if="orders.length === 0" class="empty-state">
      <div class="empty-icon">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B89878" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
          <rect x="9" y="3" width="6" height="4" rx="1"/>
          <path d="M9 12h6M9 16h4"/>
        </svg>
      </div>
      <p class="empty-title">Sem entregas concluídas</p>
      <p class="empty-sub">As tuas entregas aparecerão aqui depois de concluídas.</p>
    </div>

    <!-- Timeline grouped by day -->
    <div v-else class="timeline">
      <div v-for="[dayLabel, dayOrders] in groupedOrders" :key="dayLabel" class="day-group">

        <div class="day-header">
          <span class="day-label">{{ dayLabel }}</span>
          <span class="day-count">{{ dayOrders.length }} entrega{{ dayOrders.length !== 1 ? 's' : '' }}</span>
        </div>

        <div class="day-cards">
          <div class="delivery-card" v-for="o in dayOrders" :key="o.documentId">

            <!-- Coloured top strip -->
            <div class="card-strip" :class="o.orderStatus === 'trocado' ? 'card-strip--trocado' : 'card-strip--entregue'"></div>

            <div class="card-inner">
              <!-- Top row: time + status -->
              <div class="card-top-row">
                <span class="card-time">{{ formatTime(o.updatedAt) }}</span>
                <span class="status-pill" :class="o.orderStatus === 'trocado' ? 'status-pill--trocado' : 'status-pill--entregue'">
                  <span class="status-dot"></span>
                  {{ o.orderStatus === 'trocado' ? 'Trocada' : 'Concluída' }}
                </span>
              </div>

              <!-- Store + total -->
              <div class="card-main-row">
                <div class="card-store-col">
                  <span class="store-name">{{ o.store?.name ?? '—' }}</span>
                  <span class="store-addr">{{ o.store?.address ?? '—' }}</span>
                </div>
                <span class="card-total" v-if="o.total != null">€{{ o.total.toFixed(2) }}</span>
              </div>

              <!-- Items -->
              <div class="card-items" v-if="o.items?.length">
                <span class="item-chip" v-for="(item, i) in o.items.slice(0, 3)" :key="i">
                  {{ item.quantity }}× {{ item.product?.name ?? '—' }}
                </span>
                <span class="item-chip item-chip--more" v-if="o.items.length > 3">+{{ o.items.length - 3 }}</span>
              </div>

              <!-- Order number -->
              <div class="card-bottom-row">
                <span class="order-num">#{{ o.orderNumber }}</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { orderService } from '../services/api'
import NotifBell from '../components/NotifBell.vue'

const orders  = ref([])
const loading = ref(true)

const entregueCount = computed(() => orders.value.filter(o => o.orderStatus === 'entregue').length)
const trocadoCount  = computed(() => orders.value.filter(o => o.orderStatus === 'trocado').length)

function formatDayLabel(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const today     = new Date()
  const yesterday = new Date(); yesterday.setDate(today.getDate() - 1)

  const sameDay = (a, b) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()

  if (sameDay(d, today))     return 'HOJE'
  if (sameDay(d, yesterday)) return 'ONTEM'

  return d.toLocaleDateString('pt-PT', { weekday: 'short', day: '2-digit', month: 'short' }).toUpperCase()
}

function formatTime(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`
}

function dayKey(iso) {
  const d = new Date(iso)
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
}

const groupedOrders = computed(() => {
  const map = new Map()
  for (const o of orders.value) {
    const key   = dayKey(o.updatedAt)
    const label = formatDayLabel(o.updatedAt)
    if (!map.has(key)) map.set(key, { label, orders: [] })
    map.get(key).orders.push(o)
  }
  return [...map.values()].map(g => [g.label, g.orders])
})

onMounted(async () => {
  try {
    const res = await orderService.getHistory()
    orders.value = (res.data ?? []).filter(o => o.orderStatus === 'entregue' || o.orderStatus === 'trocado')
  } catch (e) {
    console.error('Erro ao carregar histórico:', e)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.historico-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: var(--cor-fundo);
  padding-bottom: 120px;
}

/* ── Hero ── */
.hero {
  background: #2C1A0E;
  padding: 56px 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.hero-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.hero-badge {
  font-size: 10px; font-weight: 800; letter-spacing: 1.5px;
  color: rgba(234,207,168,0.5);
  margin-bottom: 4px;
}

.hero-title {
  font-size: 34px; font-weight: 900; letter-spacing: -1px;
  color: #EACFA8;
  line-height: 1;
}

.hero-sub {
  font-size: 13px; font-weight: 500;
  color: rgba(234,207,168,0.5);
  margin-top: 4px;
}

.hero-stats {
  display: flex;
  align-items: center;
  gap: 0;
  background: rgba(234,207,168,0.07);
  border: 1px solid rgba(234,207,168,0.1);
  border-radius: 16px;
  padding: 14px 0;
  margin-top: 20px;
}

.hero-stat {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.hero-stat-val {
  font-size: 22px; font-weight: 900;
  color: #EACFA8;
  line-height: 1;
}

.hero-stat-lbl {
  font-size: 10px; font-weight: 600;
  color: rgba(234,207,168,0.45);
  letter-spacing: 0.3px;
}

.hero-stat-divider {
  width: 1px;
  height: 32px;
  background: rgba(234,207,168,0.12);
}

/* ── Loading ── */
.loading-wrap {
  flex: 1; display: flex; align-items: center; justify-content: center;
  padding: 60px 0;
}

.spinner {
  width: 36px; height: 36px;
  border: 3px solid #E0DDD6;
  border-top-color: #2C1A0E;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

/* ── Empty ── */
.empty-state {
  flex: 1; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 10px; padding: 60px 32px; text-align: center;
}

.empty-icon {
  width: 72px; height: 72px;
  background: #EDE9E3;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 4px;
}

.empty-title {
  font-size: 17px; font-weight: 800;
  color: var(--cor-texto-principal);
}

.empty-sub {
  font-size: 13px; font-weight: 500;
  color: var(--cor-texto-secundario);
  line-height: 1.5;
}

/* ── Timeline ── */
.timeline {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px 20px 0;
}

.day-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.day-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
}

.day-label {
  font-size: 11px; font-weight: 800; letter-spacing: 0.8px;
  color: var(--cor-texto-principal);
}

.day-count {
  font-size: 10px; font-weight: 600;
  color: var(--cor-texto-secundario);
}

.day-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 12px;
}

/* ── Card ── */
.delivery-card {
  background: #fff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
}

.card-strip {
  height: 4px;
  width: 100%;
}

.card-strip--entregue { background: linear-gradient(90deg, #10B981, #34D399); }
.card-strip--trocado  { background: linear-gradient(90deg, #7C3AED, #A78BFA); }

.card-inner {
  padding: 14px 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* top row */
.card-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-time {
  font-size: 11px; font-weight: 700;
  color: var(--cor-texto-secundario);
}

.status-pill {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 10px; font-weight: 800; letter-spacing: 0.4px;
  padding: 3px 10px;
  border-radius: 99px;
}

.status-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
}

.status-pill--entregue {
  background: #ECFDF5; color: #059669;
}
.status-pill--entregue .status-dot { background: #10B981; }

.status-pill--trocado {
  background: #EDE9FE; color: #7C3AED;
}
.status-pill--trocado .status-dot { background: #7C3AED; }

/* main row */
.card-main-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.card-store-col {
  display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0;
}

.store-name {
  font-size: 16px; font-weight: 900; letter-spacing: -0.3px;
  color: var(--cor-texto-principal);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

.store-addr {
  font-size: 11px; font-weight: 500;
  color: var(--cor-texto-secundario);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

.card-total {
  font-size: 18px; font-weight: 900;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
}

/* items */
.card-items {
  display: flex; flex-wrap: wrap; gap: 6px;
}

.item-chip {
  font-size: 11px; font-weight: 700;
  background: #F5F2EE;
  color: var(--cor-texto-secundario);
  padding: 4px 10px;
  border-radius: 99px;
}

.item-chip--more {
  background: #2C1A0E;
  color: #EACFA8;
}

/* bottom row */
.card-bottom-row {
  display: flex;
  justify-content: flex-end;
  padding-top: 2px;
  border-top: 1px solid rgba(0,0,0,0.04);
}

.order-num {
  font-size: 11px; font-weight: 700;
  color: var(--cor-texto-secundario);
}
</style>
