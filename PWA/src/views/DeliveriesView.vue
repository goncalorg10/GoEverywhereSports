<template>
  <div class="deliveries-view">

    <!-- Dark hero + glassmorphism stats -->
    <div class="hero">
      <div class="hero-top">
        <div>
          <p class="hero-label">BOM DIA,</p>
          <h1 class="hero-name">{{ courierName }}</h1>
        </div>
        <button class="notif-btn" @click="router.push('/notifications')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span v-if="unreadCount > 0" class="notif-badge">{{ unreadCount > 9 ? '9+' : unreadCount }}</span>
        </button>
      </div>

      <div class="hero-status-row">
        <div class="status-badge">
          <span class="status-pulse"></span>
          DISPONÍVEL
        </div>
        <span class="hero-date">{{ todayLabel }}</span>
      </div>

      <!-- Glassmorphism stat cards -->
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-icon-wrap">
            <!-- Route / total deliveries: map pin with route -->
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12h18M3 6h18M3 18h18"/>
            </svg>
          </div>
          <span class="stat-num">{{ String(orders.length).padStart(2,'0') }}</span>
          <span class="stat-lbl">Total</span>
        </div>
        <div class="stat-card">
          <div class="stat-icon-wrap">
            <!-- Bicycle for in-progress deliveries -->
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="5.5" cy="17.5" r="3.5"/>
              <circle cx="18.5" cy="17.5" r="3.5"/>
              <path d="M15 6h-5l-3 5.5"/>
              <path d="M15 6l3 5.5"/>
              <path d="M10 11.5 8.5 17.5"/>
            </svg>
          </div>
          <span class="stat-num">{{ String(inProgress.length).padStart(2,'0') }}</span>
          <span class="stat-lbl">Em Curso</span>
        </div>
        <div class="stat-card">
          <div class="stat-icon-wrap">
            <!-- Clipboard / assigned -->
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
              <path d="M9 12h6M9 16h4"/>
            </svg>
          </div>
          <span class="stat-num">{{ String(assigned.length).padStart(2,'0') }}</span>
          <span class="stat-lbl">Atribuídas</span>
        </div>
      </div>
    </div>

    <main class="main-content">

      <!-- Loading -->
      <div v-if="loading" class="empty-state">
        <div class="spinner"></div>
        <p>A carregar entregas…</p>
      </div>

      <!-- Sem entregas -->
      <div v-else-if="orders.length === 0" class="empty-state">
        <div class="empty-icon">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="5.5" cy="17.5" r="3.5"/>
            <circle cx="18.5" cy="17.5" r="3.5"/>
            <path d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/>
          </svg>
        </div>
        <p class="empty-title">Sem entregas</p>
        <p class="empty-sub">Não tens entregas atribuídas de momento.</p>
      </div>

      <template v-else>

        <!-- Em curso -->
        <section v-if="inProgress.length > 0" class="section">
          <div class="section-header">
            <h2 class="section-title">Em Curso</h2>
            <span class="section-badge">{{ inProgress.length }}</span>
          </div>

          <div
            v-for="o in inProgress"
            :key="o.documentId"
            class="delivery-card delivery-card--active"
            @click="o.orderStatus === 'no_destino' ? router.push(`/confirm-delivery/${o.documentId}`) : router.push(`/deliveries/${o.documentId}`)"
          >
            <!-- Left status bar -->
            <div class="card-bar" :style="{ background: statusDot(o.orderStatus) }"></div>

            <div class="card-inner">
              <!-- Header row -->
              <div class="card-head">
                <span class="card-order-num">#{{ o.orderNumber }}</span>
                <div class="card-badges">
                  <span v-if="o.isExchange" class="badge-exchange">TROCA</span>
                  <span class="badge-status" :style="{ background: statusBg(o.orderStatus), color: statusColor(o.orderStatus) }">
                    <span class="badge-dot" :style="{ background: statusColor(o.orderStatus) }"></span>
                    {{ STATUS_LABELS[o.orderStatus] }}
                  </span>
                </div>
              </div>

              <!-- Store -->
              <h3 class="card-store">{{ o.store?.name ?? '—' }}</h3>

              <!-- Route line -->
              <div class="card-route">
                <div class="route-node route-node--store">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
                </div>
                <div class="route-line"></div>
                <div class="route-node route-node--dest">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/></svg>
                </div>
                <span class="route-addr">{{ o.store?.address ?? '—' }}</span>
              </div>

              <div class="card-sep"></div>

              <!-- Meta row -->
              <div class="card-meta">
                <div class="meta-block">
                  <span class="meta-lbl">CLIENTE</span>
                  <span class="meta-val">{{ o.user?.username ?? o.user?.email ?? '—' }}</span>
                </div>
                <div class="meta-block meta-block--center" v-if="o.currentEta || o.etaMinutes">
                  <span class="meta-lbl">ETA</span>
                  <span class="meta-eta">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    {{ o.currentEta ?? o.etaMinutes }} min
                  </span>
                </div>
                <div class="meta-block meta-block--end">
                  <span class="meta-lbl">PRIORIDADE</span>
                  <span class="priority-pill" :style="{ background: PRIORITY_COLOR[o.priority]?.bg ?? '#D4C4AE', color: PRIORITY_COLOR[o.priority]?.text ?? '#2C1A0E' }">{{ PRIORITY_LABELS[o.priority] ?? '—' }}</span>
                </div>
              </div>
            </div>

            <!-- CTA bar -->
            <div class="card-cta">
              <span>{{ o.orderStatus === 'no_destino' ? 'Confirmar Entrega' : 'Continuar Entrega' }}</span>
              <div class="cta-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </div>
            </div>
          </div>
        </section>

        <!-- Atribuídas -->
        <section v-if="assigned.length > 0" class="section">
          <div class="section-header">
            <h2 class="section-title">Atribuídas</h2>
            <span class="section-badge">{{ assigned.length }}</span>
          </div>

          <div
            v-for="o in assigned"
            :key="o.documentId"
            class="delivery-card"
            @click="router.push(`/deliveries/${o.documentId}`)"
          >
            <div class="card-bar" style="background:#C8C3BB"></div>

            <div class="card-inner">
              <div class="card-head">
                <span class="card-order-num">#{{ o.orderNumber }}</span>
                <div class="card-badges">
                  <span v-if="o.isExchange" class="badge-exchange">TROCA</span>
                  <span class="badge-status badge-status--neutral">
                    <span class="badge-dot badge-dot--neutral"></span>
                    Atribuída
                  </span>
                </div>
              </div>

              <h3 class="card-store">{{ o.store?.name ?? '—' }}</h3>

              <div class="card-route">
                <div class="route-node route-node--store">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
                </div>
                <div class="route-line"></div>
                <div class="route-node route-node--dest">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/></svg>
                </div>
                <span class="route-addr">{{ o.store?.address ?? '—' }}</span>
              </div>

              <div class="card-sep"></div>

              <div class="card-meta">
                <div class="meta-block">
                  <span class="meta-lbl">PRIORIDADE</span>
                  <span class="priority-pill" :style="{ background: PRIORITY_COLOR[o.priority]?.bg ?? '#D4C4AE', color: PRIORITY_COLOR[o.priority]?.text ?? '#2C1A0E' }">{{ PRIORITY_LABELS[o.priority] ?? '—' }}</span>
                </div>
                <div class="meta-block meta-block--end">
                  <span class="meta-lbl">VALOR</span>
                  <span class="meta-val">€{{ o.total?.toFixed(2) ?? '—' }}</span>
                </div>
              </div>
            </div>

            <div class="card-cta card-cta--light">
              <span class="cta-label--dark">Ver Detalhes</span>
              <div class="cta-arrow cta-arrow--dark">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </div>
            </div>
          </div>
        </section>

      </template>
    </main>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { orderService } from '../services/api'
import { useNotifications } from '../composables/useNotifications'

const router = useRouter()
const { unreadCount, addNotification } = useNotifications()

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

const STATUS_COLORS = {
  atribuido:   { bg: '#EEF2FF', color: '#4338CA', dot: '#818CF8' },
  em_recolha:  { bg: '#FFFBEB', color: '#92400E', dot: '#F59E0B' },
  em_transito: { bg: '#FFF7ED', color: '#9A3412', dot: '#F97316' },
  no_destino:  { bg: '#F0FDFA', color: '#0F766E', dot: '#14B8A6' },
}
const FALLBACK_STATUS = { bg: '#F1F5F9', color: '#475569', dot: '#94A3B8' }

function statusColor(s) { return (STATUS_COLORS[s] ?? FALLBACK_STATUS).color }
function statusBg(s)    { return (STATUS_COLORS[s] ?? FALLBACK_STATUS).bg }
function statusDot(s)   { return (STATUS_COLORS[s] ?? FALLBACK_STATUS).dot }

const PRIORITY_COLOR = {
  economica: { bg: '#D4C4AE', text: '#2C1A0E' },
  standard:  { bg: '#B89878', text: '#fff' },
  express:   { bg: '#9B7250', text: '#fff' },
  flash:     { bg: '#6B4226', text: '#fff' },
  ultra:     { bg: '#2C1A0E', text: '#EACFA8' },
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

const todayLabel = computed(() =>
  new Date().toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })
)

const ACTIVE_STATUSES = ['atribuido', 'em_recolha', 'em_transito', 'no_destino']
const NOTIFIED_KEY = 'pwa_notified_assigned_ids'
let pollTimer = null

function loadNotifiedIds() {
  try { return new Set(JSON.parse(localStorage.getItem(NOTIFIED_KEY) || '[]')) }
  catch { return new Set() }
}

function markNotified(id) {
  const ids = loadNotifiedIds()
  ids.add(id)
  // Limita a 200 IDs para não crescer indefinidamente
  const trimmed = [...ids].slice(-200)
  localStorage.setItem(NOTIFIED_KEY, JSON.stringify(trimmed))
}

async function fetchOrders(silent = false) {
  if (!silent) loading.value = true
  try {
    const res = await orderService.getActive()
    const fetched = (res.data ?? []).filter(o => ACTIVE_STATUSES.includes(o.orderStatus))

    const notifiedIds = loadNotifiedIds()
    fetched
      .filter(o => o.orderStatus === 'atribuido' && !notifiedIds.has(o.documentId))
      .forEach(o => {
        addNotification(
          'delivery',
          'Nova entrega atribuída',
          `A loja ${o.store?.name ?? '—'} tem uma nova entrega para ti.`
        )
        markNotified(o.documentId)
      })

    orders.value = fetched
  } catch (e) {
    console.error('Erro ao carregar entregas:', e)
  } finally {
    if (!silent) loading.value = false
  }
}

onMounted(async () => {
  await fetchOrders()
  pollTimer = setInterval(() => fetchOrders(true), 8000)
})

onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer)
})
</script>

<style scoped>
.deliveries-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: var(--cor-fundo);
  padding-bottom: 100px;
}

/* ── Hero ───────────────────────────────────────────────── */
.hero {
  background: #2C1A0E;
  padding: 52px 20px 28px;
}

.hero-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.hero-label {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: rgba(234,207,168,0.4);
  margin-bottom: 4px;
}

.hero-name {
  font-size: 30px;
  font-weight: 900;
  color: #EACFA8;
  letter-spacing: -0.5px;
  line-height: 1.1;
}

.notif-btn {
  position: relative;
  width: 44px; height: 44px; padding: 0;
  background: rgba(234,207,168,0.1);
  border: 1px solid rgba(234,207,168,0.18);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; flex-shrink: 0;
  transition: background 0.2s;
}
.notif-btn:hover { background: rgba(234,207,168,0.18); }

.notif-badge {
  position: absolute;
  top: -3px; right: -3px;
  min-width: 17px; height: 17px;
  background: #EF4444;
  color: #fff;
  border-radius: 99px;
  font-size: 9px;
  font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  padding: 0 4px;
  border: 2px solid #2C1A0E;
  pointer-events: none;
}

.hero-status-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(234,207,168,0.08);
  border: 1px solid rgba(234,207,168,0.18);
  border-radius: 99px;
  padding: 5px 13px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: #EACFA8;
}

.status-pulse {
  width: 7px; height: 7px;
  background: #4ADE80;
  border-radius: 50%;
  flex-shrink: 0;
  animation: pulse 2s infinite;
  box-shadow: 0 0 0 2px rgba(74,222,128,0.25);
}
@keyframes pulse {
  0%,100% { box-shadow: 0 0 0 2px rgba(74,222,128,0.25); }
  50%      { box-shadow: 0 0 0 5px rgba(74,222,128,0); }
}

.hero-date {
  font-size: 11px;
  font-weight: 600;
  color: rgba(234,207,168,0.3);
  text-transform: capitalize;
}

/* ── Glassmorphism stat cards ───────────────────────────── */
.stats-row {
  display: flex;
  gap: 10px;
}

.stat-card {
  flex: 1;
  background: rgba(255,255,255,0.07);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 20px;
  padding: 16px 8px 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.stat-icon-wrap {
  width: 38px; height: 38px;
  background: rgba(234,207,168,0.1);
  border: 1px solid rgba(234,207,168,0.15);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-num {
  font-size: 26px;
  font-weight: 900;
  color: #EACFA8;
  line-height: 1;
}

.stat-lbl {
  font-size: 8px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: rgba(234,207,168,0.45);
}

/* ── Main ───────────────────────────────────────────────── */
.main-content { padding: 24px 20px 0; }

/* ── Empty / Loading ────────────────────────────────────── */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 60px 24px;
  text-align: center;
}

.empty-icon {
  width: 64px; height: 64px;
  background: #2C1A0E;
  border-radius: 20px;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 4px;
}

.empty-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.empty-sub {
  font-size: 13px;
  color: #8C867E;
  line-height: 1.4;
}

.spinner {
  width: 28px; height: 28px;
  border: 3px solid #E0DDD6;
  border-top-color: #2C1A0E;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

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

.section-badge {
  font-size: 10px;
  font-weight: 800;
  background: #2C1A0E;
  color: #EACFA8;
  padding: 2px 9px;
  border-radius: 99px;
}

/* ── Delivery card ──────────────────────────────────────── */
.delivery-card {
  background: #fff;
  border-radius: 22px;
  margin-bottom: 12px;
  overflow: hidden;
  box-shadow: 0 2px 16px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.18s, box-shadow 0.18s;
}
.delivery-card:hover  { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,0,0,0.1); }
.delivery-card:active { transform: translateY(0); }

.delivery-card--active {
  box-shadow: 0 4px 20px rgba(44,26,14,0.1);
}

/* coloured top bar */
.card-bar {
  height: 3px;
  width: 100%;
  flex-shrink: 0;
}

.card-inner {
  padding: 16px 18px 14px;
}

/* header row */
.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.card-order-num {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: #A39B91;
}

.card-badges {
  display: flex;
  align-items: center;
  gap: 6px;
}

.badge-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.4px;
  padding: 4px 9px;
  border-radius: 99px;
}
.badge-status--neutral {
  background: #F0EDE8;
  color: #7A756D;
}

.badge-dot {
  width: 5px; height: 5px;
  border-radius: 50%;
  flex-shrink: 0;
}
.badge-dot--neutral { background: #C8C3BB; }

.badge-exchange {
  font-size: 9px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 99px;
  background: #7C3AED;
  color: #fff;
  letter-spacing: 0.5px;
}

/* store name */
.card-store {
  font-size: 18px;
  font-weight: 900;
  color: var(--cor-texto-principal);
  letter-spacing: -0.3px;
  line-height: 1.2;
  margin-bottom: 10px;
}

/* route visualisation */
.card-route {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 14px;
}

.route-node {
  width: 18px; height: 18px;
  border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

.route-node--store {
  background: #2C1A0E;
  color: #EACFA8;
}
.route-node--dest {
  background: #F0EDE8;
  color: #8C867E;
}

.route-line {
  flex: 0 0 18px;
  height: 1.5px;
  background: repeating-linear-gradient(90deg, #C8C3BB 0, #C8C3BB 4px, transparent 4px, transparent 8px);
  flex-shrink: 0;
}

.route-addr {
  font-size: 12px;
  color: #8C867E;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.card-sep {
  height: 1px;
  background: #F0EDE8;
  margin-bottom: 14px;
}

/* meta row */
.card-meta {
  display: flex;
  align-items: flex-end;
  gap: 0;
}

.meta-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}
.meta-block--center { align-items: center; }
.meta-block--end    { align-items: flex-end; }

.meta-lbl {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: #A39B91;
}

.meta-val {
  font-size: 13px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.meta-eta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 800;
  color: #2C1A0E;
  background: #F0EDE8;
  padding: 3px 9px;
  border-radius: 8px;
}

.priority-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  width: fit-content;
  font-size: 8px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  padding: 3px 8px;
  border-radius: 6px;
  line-height: 1.4;
}

.meta-block--end .priority-pill {
  align-self: flex-end;
}

/* ── CTA bar ────────────────────────────────────────────── */
.card-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 18px;
  background: #2C1A0E;
  color: #EACFA8;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.3px;
  flex-shrink: 0;
}

.card-cta--light {
  background: #F0EDE8;
  color: #2C1A0E;
}

.cta-arrow {
  width: 28px; height: 28px;
  background: rgba(234,207,168,0.15);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

.cta-arrow--dark {
  background: rgba(44,26,14,0.1);
  color: #2C1A0E;
}

.cta-label--dark { color: #2C1A0E; }
</style>
