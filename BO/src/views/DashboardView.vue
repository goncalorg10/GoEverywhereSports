<template>
  <div class="dashboard">

    <!-- Header -->
    <header class="page-header">
      <h1 class="page-title">Visão Geral</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <!-- KPI Cards -->
    <section class="kpi-grid">
      <!-- Row 1: overview -->
      <div class="kpi-card kpi-card--g1">
        <h3 class="kpi-label kpi-label--light">Total Encomendas</h3>
        <p class="kpi-value kpi-value--light">{{ kpi.total }}</p>
        <div class="kpi-watermark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg></div>
      </div>

      <div class="kpi-card kpi-card--g5">
        <h3 class="kpi-label kpi-label--light">Estafetas <span class="kpi-label-sub kpi-label-sub--light">(D/O/Off)</span></h3>
        <p class="kpi-value kpi-value--light">
          {{ courierStats.disponivel }}
          <span class="kpi-value-sub kpi-value-sub--light">/ {{ courierStats.ocupado }} / {{ courierStats.offline }}</span>
        </p>
        <div class="kpi-watermark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg></div>
      </div>

      <div class="kpi-card kpi-card--g6">
        <h3 class="kpi-label kpi-label--dark">Lojas Parceiras</h3>
        <p class="kpi-value kpi-value--dark">{{ kpi.stores }}</p>
        <div class="kpi-watermark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg></div>
      </div>

      <!-- Row 2: order statuses -->
      <div class="kpi-card kpi-card--g2">
        <h3 class="kpi-label kpi-label--light">Pendentes Validação</h3>
        <div class="kpi-row">
          <p class="kpi-value kpi-value--light">{{ kpi.pending }}</p>
          <span v-if="kpi.pending > 0" class="badge badge--warning">ATENÇÃO!</span>
        </div>
        <div class="kpi-watermark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
      </div>

      <div class="kpi-card kpi-card--g3">
        <h3 class="kpi-label kpi-label--dark">Em Curso</h3>
        <p class="kpi-value kpi-value--dark">{{ kpi.active }}</p>
        <div class="kpi-watermark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="1" y="3" width="15" height="13" rx="1" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div>
      </div>

      <div class="kpi-card kpi-card--g4">
        <h3 class="kpi-label kpi-label--dark">Concluídas</h3>
        <p class="kpi-value kpi-value--dark">{{ kpi.done }}</p>
        <div class="kpi-watermark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
      </div>

      <div class="kpi-card kpi-card--g8">
        <h3 class="kpi-label kpi-label--light">Trocadas</h3>
        <p class="kpi-value kpi-value--light">{{ kpi.exchanged }}</p>
        <div class="kpi-watermark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg></div>
      </div>

      <div class="kpi-card kpi-card--g7">
        <h3 class="kpi-label kpi-label--light">Canceladas / Rejeitadas</h3>
        <p class="kpi-value kpi-value--light">{{ kpi.cancelled }}</p>
        <div class="kpi-watermark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
      </div>
    </section>

    <!-- Charts -->
    <section class="charts-grid">
      <div class="chart-card">
        <h3 class="chart-title">Volume de Pedidos (7 dias)</h3>
        <div class="chart-area">
          <Bar :data="volumeChartData" :options="volumeChartOptions" />
        </div>
      </div>
      <div class="chart-card">
        <h3 class="chart-title">Estado dos Pedidos</h3>
        <div class="chart-donut-wrapper">
          <div class="donut-container">
            <Doughnut :data="statusChartData" :options="statusChartOptions" />
            <div class="donut-center">
              <span class="donut-pct">{{ donePct }}%</span>
            </div>
          </div>
          <div class="donut-legend">
            <div class="legend-item">
              <div class="legend-dot" style="background:#2D241C"></div>
              <span class="legend-label">Concluído</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background:#6B4B9A"></div>
              <span class="legend-label legend-label--purple">Trocado</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background:#EACFA8"></div>
              <span class="legend-label legend-label--muted">Em Curso</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background:#C4701F"></div>
              <span class="legend-label legend-label--orange">Pendente</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background:#7C2E2E"></div>
              <span class="legend-label legend-label--red">Cancelado</span>
            </div>
          </div>
        </div>
      </div>
      <div class="chart-card">
        <h3 class="chart-title">Pedidos por Prioridade</h3>
        <div class="priority-list">
          <div v-for="p in priorities" :key="p.label" class="priority-item">
            <div class="priority-header">
              <span class="priority-name">{{ p.label }}</span>
              <span class="priority-count">{{ p.count }}</span>
            </div>
            <div class="priority-bar-bg">
              <div class="priority-bar-fill" :style="{ width: p.pct }"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Map -->
    <section class="map-section">
      <div class="map-header">
        <h2 class="map-title">Monitorização em Tempo Real</h2>
        <router-link to="/monitorizacao" class="btn-fullscreen">Ver em Ecrã Inteiro</router-link>
      </div>
      <div class="map-container">
        <div id="map-dashboard" class="map-el"></div>
        <div class="map-legend">
          <h4 class="legend-title">Legenda Operacional</h4>
          <div class="legend-list">
            <div class="legend-item"><div class="legend-dot" style="background:#EBE5DB;border:1.5px solid #1C1510"></div><span class="legend-text">Estafeta Disponível</span></div>
            <div class="legend-item"><div class="legend-dot" style="background:#1C1510"></div><span class="legend-text">Em Entrega</span></div>
            <div class="legend-item"><div class="legend-sq"></div><span class="legend-text">Loja Parceira</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Recent Orders -->
    <section class="table-section">
      <div class="table-header">
        <h2 class="table-title">Pedidos Recentes</h2>
        <router-link to="/encomendas" class="link-action">Ver Todos →</router-link>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Loja</th>
              <th class="text-center">Prioridade</th>
              <th>Estado</th>
              <th class="text-right">Valor</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="recentOrders.length === 0">
              <td colspan="6" class="empty-row">Sem pedidos recentes.</td>
            </tr>
            <tr v-for="o in recentOrders" :key="o.id">
              <td class="td-bold">#{{ o.orderNumber ?? o.id }}</td>
              <td class="td-semi">{{ o.user?.username ?? o.user?.email ?? '—' }}</td>
              <td class="td-muted">{{ o.store?.name ?? '—' }}</td>
              <td class="text-center">
                <span class="priority-badge" :style="{ background: PRIORITY_BG[o.priority] ?? '#111' }">
                  {{ PRIORITY_LABELS[o.priority] ?? o.priority ?? '—' }}
                </span>
              </td>
              <td>
                <div class="status-row">
                  <div class="status-dot-sm" :style="{ background: statusDotColor(o.orderStatus) }"></div>
                  <span>{{ STATUS_LABELS[o.orderStatus] ?? o.orderStatus ?? '—' }}</span>
                </div>
              </td>
              <td class="text-right td-bold">{{ o.total != null ? `${Number(o.total).toFixed(2)} €` : '—' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Bar, Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement } from 'chart.js'
import { orderService, orderCount, storeService, courierService } from '../services/api'
import { STATUS_LABELS, statusDotColor } from '../utils/orderStatus'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)
const PRIORITY_BG    = { economica: '#D4C4AE', standard: '#B89878', express: '#9B7250', flash: '#6B4226', ultra: '#2C1A0E' }
const PRIORITY_LABELS = { economica: 'Económica', standard: 'Standard', express: 'Express', flash: 'Flash', ultra: 'Ultra' }
const DAYS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB']
const ACTIVE_FILTERS = 'filters[orderStatus][$in][0]=confirmado&filters[orderStatus][$in][1]=atribuido&filters[orderStatus][$in][2]=em_recolha&filters[orderStatus][$in][3]=em_transito&filters[orderStatus][$in][4]=no_destino'

const kpi = ref({ total: 0, pending: 0, active: 0, done: 0, exchanged: 0, stores: 0, cancelled: 0 })
const couriersData  = ref([])
const recentOrders  = ref([])
const priorities    = ref([
  { label: 'Económica', key: 'economica', count: 0, pct: '0%' },
  { label: 'Standard',  key: 'standard',  count: 0, pct: '0%' },
  { label: 'Express',   key: 'express',   count: 0, pct: '0%' },
  { label: 'Flash',     key: 'flash',     count: 0, pct: '0%' },
  { label: 'Ultra',     key: 'ultra',     count: 0, pct: '0%' },
])

const courierStats = computed(() => ({
  disponivel: couriersData.value.filter(c => c.courierStatus === 'disponivel').length,
  ocupado:    couriersData.value.filter(c => c.courierStatus === 'ocupado').length,
  offline:    couriersData.value.filter(c => c.courierStatus === 'offline').length,
}))

const donePct = computed(() => {
  if (!kpi.value.total) return 0
  return Math.round((kpi.value.done / kpi.value.total) * 100)
})
const exchangedPct = computed(() => {
  if (!kpi.value.total) return 0
  return Math.round((kpi.value.exchanged / kpi.value.total) * 100)
})
const cancelPct = computed(() => {
  if (!kpi.value.total) return 0
  return Math.round((kpi.value.cancelled / kpi.value.total) * 100)
})
const pendingPct = computed(() => {
  if (!kpi.value.total) return 0
  return Math.round((kpi.value.pending / kpi.value.total) * 100)
})
const activePct = computed(() => Math.max(0, 100 - donePct.value - exchangedPct.value - cancelPct.value - pendingPct.value))

const statusChartData = computed(() => ({
  labels: ['Concluído', 'Trocado', 'Em Curso', 'Pendente', 'Cancelado/Rejeitado'],
  datasets: [{ backgroundColor: ['#2D241C', '#6B4B9A', '#EACFA8', '#C4701F', '#7C2E2E'], borderWidth: 0, data: [donePct.value, exchangedPct.value, activePct.value, pendingPct.value, cancelPct.value], cutout: '75%' }]
}))

const volumeChartData = ref({
  labels: DAYS,
  datasets: [{ label: 'Volume', backgroundColor: Array(7).fill('#E6E6E6'), borderRadius: 4, borderSkipped: false, data: Array(7).fill(0) }]
})

const volumeChartOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: '#2D241C', padding: 10, cornerRadius: 6, displayColors: false } },
  scales: { x: { grid: { display: false }, ticks: { font: { size: 9, weight: 'bold' }, color: '#A0A0A0' } }, y: { display: false } }
}
const statusChartOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.raw}%` } } }
}

// Geocoding
const geocodeCache = {}
async function geocode(addr) {
  if (!addr) return null
  if (geocodeCache[addr]) return geocodeCache[addr]
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addr)}&format=json&limit=1&countrycodes=pt`, { headers: { 'Accept-Language': 'pt' } })
    const data = await res.json()
    if (data[0]) { const c = [parseFloat(data[0].lat), parseFloat(data[0].lon)]; geocodeCache[addr] = c; return c }
  } catch {}
  return null
}

async function buildVolumeChart() {
  const labels = []
  const counts = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i)
    labels.push(DAYS[d.getDay()]); counts.push(0)
  }
  try {
    const res = await orderService.getWeekly()
    ;(res.data ?? []).forEach(o => {
      const d = new Date(o.createdAt)
      const dayLabel = DAYS[d.getDay()]
      const idx = labels.indexOf(dayLabel)
      if (idx !== -1) counts[idx]++
    })
  } catch {}
  const colors = counts.map((_, i) => {
    const shades = ['#E6E6E6','#D1D1D1','#BCBCBC','#A8A8A8','#666','#2F271E','#3D352D']
    return shades[i]
  })
  volumeChartData.value = { labels, datasets: [{ label: 'Volume', backgroundColor: colors, borderRadius: 4, borderSkipped: false, data: counts }] }
}

// Map
let dashMap = null
async function initMap(stores) {
  if (!window.L || dashMap) return
  dashMap = window.L.map('map-dashboard', { zoomControl: true, dragging: true, scrollWheelZoom: true }).setView([38.726, -9.145], 11)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(dashMap)

  const storeIcon = (name) => window.L.divIcon({ className: '', iconSize: [28, 28], iconAnchor: [14, 14],
    html: `<div style="width:28px;height:28px;background:#fff;border-radius:6px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.2);border:2px solid #1C1510;"><svg width="12" height="12" fill="none" stroke="#1C1510" stroke-width="2" viewBox="2 1.5 20 20"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/></svg></div>`
  })
  const courierIcon = (active) => window.L.divIcon({ className: '', iconSize: [32, 32], iconAnchor: [16, 16],
    html: `<div style="width:32px;height:32px;background:${active ? '#1C1510' : '#EBE5DB'};border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(0,0,0,0.3);border:2px solid ${active ? '#fff' : '#1C1510'};"><svg width="13" height="13" fill="none" stroke="${active ? '#EACFA8' : '#1C1510'}" stroke-width="2" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/></svg></div>`
  })
  const tooltip = (name) => `<div style="background:#1C1510;color:#fff;border-radius:6px;padding:3px 8px;font-size:9px;font-weight:700;letter-spacing:1px;">${name}</div>`

  for (const s of stores) {
    const coords = await geocode(s.address)
    if (!coords) continue
    window.L.marker(coords, { icon: storeIcon(s.name) }).addTo(dashMap)
      .bindTooltip(tooltip(s.name), { permanent: false, direction: 'top', offset: [0, -18], className: 'leaflet-tooltip-clean' })
  }

  couriersData.value.forEach(c => {
    if (!c.latitude || !c.longitude) return
    window.L.marker([c.latitude, c.longitude], { icon: courierIcon(c.courierStatus === 'ocupado') }).addTo(dashMap)
      .bindTooltip(tooltip(c.user?.username ?? 'Estafeta'), { permanent: false, direction: 'top', offset: [0, -20], className: 'leaflet-tooltip-clean' })
  })
}

async function fetchAll() {
  const [total, pending, active, done, exchanged, cancelled, couriersRes, storesRes, recentRes] = await Promise.all([
    orderCount(),
    orderCount('filters[orderStatus][$eq]=pendente'),
    orderCount(ACTIVE_FILTERS),
    orderCount('filters[orderStatus][$eq]=entregue'),
    orderCount('filters[orderStatus][$eq]=trocado'),
    orderCount('filters[orderStatus][$in][0]=cancelado&filters[orderStatus][$in][1]=rejeitado'),
    courierService.getAll(),
    storeService.getAll(),
    orderService.getRecent(),
  ])

  couriersData.value = couriersRes.data ?? []
  recentOrders.value = recentRes.data ?? []
  const stores = storesRes.data ?? []
  kpi.value = { total, pending, active, done, exchanged, stores: stores.length, cancelled }

  const pCounts = await Promise.all(
    priorities.value.map(p => orderCount(`filters[priority][$eq]=${p.key}`))
  )
  const maxCount = Math.max(...pCounts, 1)
  priorities.value = priorities.value.map((p, i) => ({
    ...p, count: pCounts[i], pct: `${Math.round((pCounts[i] / maxCount) * 100)}%`
  }))

  buildVolumeChart()
  initMap(stores)
}

onMounted(fetchAll)
onUnmounted(() => { if (dashMap) { dashMap.remove(); dashMap = null } })
</script>

<style scoped>
.dashboard { display: flex; flex-direction: column; gap: 2rem; padding-bottom: 2.5rem; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }

.kpi-grid { display: grid; grid-template-columns: repeat(15, 1fr); gap: 1rem; }
.kpi-card--g1, .kpi-card--g5, .kpi-card--g6 { grid-column: span 5; }
.kpi-card--g2, .kpi-card--g3, .kpi-card--g4, .kpi-card--g8, .kpi-card--g7 { grid-column: span 3; }
.kpi-card { border-radius: 0.75rem; padding: 1.25rem; box-shadow: 0 2px 8px rgba(0,0,0,0.12); display: flex; flex-direction: column; justify-content: space-between; position: relative; overflow: hidden; min-height: 100px; }
.kpi-card--g1 { background: linear-gradient(135deg, #2D241C, #4A3828); }
.kpi-card--g2 { background: linear-gradient(135deg, #7C3D1A, #A0521F); }
.kpi-card--g3 { background: linear-gradient(135deg, #EACFA8, #D4B88A); }
.kpi-card--g4 { background: linear-gradient(135deg, #EAE4D7, #D9D0C0); }
.kpi-card--g5 { background: linear-gradient(135deg, #9B8878, #7A6A5C); }
.kpi-card--g6 { background: linear-gradient(135deg, #F0EBE3, #E2D9CE); }
.kpi-card--g7 { background: linear-gradient(135deg, #5C1F1F, #7C2E2E); }
.kpi-card--g8 { background: linear-gradient(135deg, #3B2A5C, #6B4B9A); }
.kpi-watermark { position: absolute; bottom: -8px; right: -8px; width: 68px; height: 68px; opacity: 0.1; pointer-events: none; }
.kpi-watermark svg { width: 100%; height: 100%; }
.kpi-label { font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.5rem; }
.kpi-label--light { color: rgba(255,255,255,0.75); }
.kpi-label--dark  { color: rgba(45,36,28,0.65); }
.kpi-label-sub { font-size: 0.5625rem; font-weight: 500; text-transform: none; letter-spacing: 0; }
.kpi-label-sub--light { color: rgba(255,255,255,0.5); }
.kpi-value { font-size: 1.875rem; font-weight: 700; line-height: 1; }
.kpi-value--light { color: #fff; }
.kpi-value--dark  { color: #2D241C; }
.kpi-value-sub { font-size: 1rem; font-weight: 500; }
.kpi-value-sub--light { color: rgba(255,255,255,0.6); }
.kpi-row { display: flex; align-items: center; gap: 0.75rem; }
.badge { display: inline-block; font-size: 0.5625rem; font-weight: 700; padding: 0.25rem 0.5rem; border-radius: 0.25rem; letter-spacing: 0.06em; text-transform: uppercase; }
.badge--warning { background: rgba(255,255,255,0.2); color: #fff; }

.charts-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.chart-card { background: #fff; padding: 1.5rem; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; flex-direction: column; }
.chart-title { font-size: 0.6875rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #374151; margin-bottom: 1.5rem; }
.chart-area { flex: 1; min-height: 160px; position: relative; }
.chart-donut-wrapper { flex: 1; display: flex; align-items: center; justify-content: center; gap: 1.5rem; }
.donut-container { width: 8rem; height: 8rem; position: relative; }
.donut-center { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.donut-pct { font-size: 1.25rem; font-weight: 700; color: #2D241C; }
.donut-legend { display: flex; flex-direction: column; gap: 0.75rem; }
.legend-item { display: flex; align-items: center; gap: 0.5rem; }
.legend-dot { width: 0.625rem; height: 0.625rem; border-radius: 50%; flex-shrink: 0; }
.legend-label { font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #2D241C; }
.legend-label--muted { color: #9C7F59; }
.legend-label--orange { color: #C4701F; }
.legend-label--red   { color: #7C2E2E; }
.legend-label--purple { color: #6B4B9A; }
.priority-list { display: flex; flex-direction: column; gap: 0.875rem; flex: 1; justify-content: center; }
.priority-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 0.25rem; }
.priority-name { font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #2D241C; }
.priority-count { font-size: 0.625rem; font-weight: 700; color: #4b5563; }
.priority-bar-bg { width: 100%; background: #f3f4f6; height: 0.375rem; border-radius: 9999px; }
.priority-bar-fill { background: #2D241C; height: 0.375rem; border-radius: 9999px; transition: width 0.6s ease; }

.map-section { background: #fff; padding: 1.5rem; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; flex-direction: column; position: relative; overflow: hidden; height: 360px; }
.map-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; position: relative; z-index: 10; }
.map-title { font-size: 1.25rem; font-weight: 700; color: #111; }
.btn-fullscreen { background: #EFE9DE; color: #987E5E; font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.625rem 1rem; border-radius: 0.375rem; transition: background 0.2s; text-decoration: none; }
.btn-fullscreen:hover { background: #E3D9C8; }
.map-container { position: absolute; bottom: 0; left: 0; width: 100%; height: 300px; border-radius: 0 0 0.75rem 0.75rem; overflow: hidden; }
.map-el { width: 100%; height: 100%; }
.map-legend { position: absolute; bottom: 1.5rem; left: 1.5rem; background: #fff; padding: 1rem; border-radius: 0.75rem; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 1px solid #f3f4f6; z-index: 1000; }
.legend-title { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #111; margin-bottom: 0.75rem; }
.legend-list { display: flex; flex-direction: column; gap: 0.5rem; }
.legend-text { font-size: 0.5625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #4b5563; }
.legend-sq { width: 0.75rem; height: 0.75rem; border-radius: 0.125rem; background: #DFDCD4; border: 1px solid #1C1510; flex-shrink: 0; }

.table-section { background: #fff; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; overflow: hidden; }
.table-header { padding: 1.5rem; border-bottom: 1px solid #f3f4f6; display: flex; align-items: center; justify-content: space-between; }
.table-title { font-size: 1.25rem; font-weight: 700; color: #111; }
.link-action { font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #2D241C; text-decoration: none; }
.link-action:hover { text-decoration: underline; }
.table-wrap { overflow-x: auto; overflow-y: auto; max-height: 20rem; }
.table-wrap::-webkit-scrollbar { width: 4px; }
.table-wrap::-webkit-scrollbar-track { background: transparent; }
.table-wrap::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 99px; }
table { width: 100%; font-size: 0.875rem; text-align: left; border-collapse: collapse; }
thead { background: #FDFCFB; border-bottom: 1px solid #f3f4f6; position: sticky; top: 0; z-index: 1; }
thead th { padding: 1rem 1.5rem; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #6b7280; }
.text-center { text-align: center; }
.text-right { text-align: right; }
tbody tr { border-bottom: 1px solid #f9fafb; transition: background 0.15s; border-left: 3px solid transparent; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: #FDFAF6; border-left-color: #2D241C; }
tbody td { padding: 1.25rem 1.5rem; }
.td-bold  { font-weight: 700; color: #111; }
.td-semi  { font-weight: 600; color: #374151; }
.td-muted { color: #4b5563; }
.empty-row { text-align: center; color: #9ca3af; padding: 2rem; }
.priority-badge { display: inline-block; color: #fff; font-size: 0.5625rem; font-weight: 700; padding: 0.25rem 0.625rem; border-radius: 9999px; text-transform: uppercase; letter-spacing: 0.1em; }
.status-row { display: flex; align-items: center; gap: 0.5rem; font-weight: 500; color: #374151; }
.status-dot-sm { width: 0.5rem; height: 0.5rem; border-radius: 50%; flex-shrink: 0; }
</style>
