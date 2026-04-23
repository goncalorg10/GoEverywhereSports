<template>
  <div class="detalhe">
    <header class="page-header">
      <h1 class="page-title">Encomendas</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <div v-if="!delivery" class="not-found">
      <p>Encomenda não encontrada.</p>
      <router-link to="/encomendas">← Voltar</router-link>
    </div>

    <div v-else class="content">

      <!-- Top: Map + Stepper -->
      <section class="top-section">
        <div class="top-header">
          <h2 class="top-title">Encomenda #{{ delivery.id }}</h2>
          <div class="eta-badge">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span class="eta-text">Chegada Estimada<br><span class="eta-value">{{ realEta ?? delivery.courier.eta }}</span></span>
          </div>
        </div>

        <!-- Map -->
        <div class="map-wrap">
          <div id="map-detalhe" class="map-el"></div>
          <div class="stats-overlay">
            <div class="stat-row">
              <span class="stat-label">Distância</span>
              <span class="stat-val">{{ realDistanceKm ?? delivery.distanceKm }} km</span>
            </div>
            <div class="stat-row">
              <span class="stat-label">Tempo Estimado</span>
              <span class="stat-val">{{ realEta ?? delivery.courier.eta }}</span>
            </div>
            <div class="stat-live">
              <div class="live-dot"></div>
              <span>Estado: {{ delivery.status }}</span>
            </div>
          </div>
        </div>

        <!-- Stepper -->
        <div class="stepper-wrap">
          <div class="stepper">
            <div class="stepper-line-bg"></div>
            <div class="stepper-line-fill" :style="{ width: `${((delivery.step - 1) / 3) * 100}%` }"></div>
            <div v-for="(step, i) in steps" :key="i" class="step">
              <div :class="['step-circle', delivery.step > i+1 ? 'step-circle--done' : delivery.step === i+1 ? 'step-circle--active' : 'step-circle--pending']">
                <component :is="'svg'" v-if="step.icon === 'check' || delivery.step > i+1" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></component>
                <span v-else-if="step.icon === 'store'" v-html="storeIcon"></span>
                <span v-else-if="step.icon === 'bike'" v-html="bikeIcon"></span>
                <span v-else-if="step.icon === 'home'" v-html="homeIcon"></span>
              </div>
              <span :class="['step-label', delivery.step >= i+1 ? 'step-label--active' : '']">{{ step.label }}</span>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="top-footer">
          <div>
            <span class="meta-label">Prioridade</span>
            <span class="meta-val">{{ delivery.priority }}</span>
          </div>
          <div class="courier-info">
            <div class="courier-avatar">{{ delivery.courier.initials }}</div>
            <div>
              <span class="meta-label">Estafeta</span>
              <span class="meta-val">{{ delivery.courier.name.split(' ')[0] }} · {{ delivery.courier.rating }} <span class="star">★</span></span>
            </div>
          </div>
          <div :class="['status-chip', delivery.status === 'Em Trânsito' ? 'status-chip--blue' : 'status-chip--warm']">
            <div class="chip-dot"></div>
            <span>{{ delivery.status }}</span>
          </div>
        </div>
      </section>

      <!-- Bottom columns -->
      <div class="bottom-grid">
        <div class="col-left">
          <div class="info-card">
            <h3 class="card-label">Detalhes do Cliente</h3>
            <div class="info-row"><span class="meta-label">Nome</span><span class="meta-val">{{ delivery.client.name }}</span></div>
            <div class="info-row">
              <span class="meta-label">Contacto</span>
              <span class="meta-val">{{ delivery.client.phone }}</span>
              <span class="meta-muted">{{ delivery.client.email }}</span>
            </div>
          </div>
          <div class="info-card">
            <h3 class="card-label">Pontos Críticos</h3>
            <div class="points">
              <div class="point-item">
                <div class="point-dot point-dot--green"></div>
                <div><span class="meta-val-sm">Recolha: {{ delivery.store.name }}</span><p class="meta-muted">{{ delivery.store.address }}</p></div>
              </div>
              <div class="point-item">
                <div class="point-dot point-dot--red"></div>
                <div><span class="meta-val-sm">Entrega</span><p class="meta-muted">{{ delivery.dest.address }}</p></div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-right">
          <div class="summary-card">
            <h2 class="summary-title">Resumo do pedido</h2>
            <div class="summary-item-row">
              <div class="summary-img">
                <svg width="32" height="32" fill="none" stroke="#9ca3af" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 12l-4-4-6 6-3-3-4 4"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 17h18a1 1 0 001-1v-1H2v1a1 1 0 001 1z"/></svg>
              </div>
              <div class="summary-item-body">
                <h3 class="summary-item-name">Artigo desportivo</h3>
                <span class="meta-label">Loja: {{ delivery.store.name }}</span>
                <span class="summary-price">{{ delivery.subtotal }}</span>
              </div>
            </div>
            <div class="summary-lines">
              <div class="summary-line"><span>Subtotal produto</span><span class="fw-bold">{{ delivery.subtotal }}</span></div>
              <div class="summary-block">
                <span class="meta-label">Detalhes da Entrega ({{ delivery.priority }})</span>
                <div class="summary-line"><span class="meta-muted">Distância:</span><span class="fw-bold">{{ realDistanceKm ?? delivery.distanceKm }} km</span></div>
                <div class="summary-line"><span class="meta-muted">Custo de entrega:</span><span class="fw-bold">{{ delivery.deliveryCost }}</span></div>
              </div>
            </div>
            <div class="summary-total">
              <div class="summary-line"><span class="meta-label-upper">Total Entrega</span><span class="fw-bold-sm">{{ delivery.deliveryCost }}</span></div>
              <div class="summary-grand">
                <span class="grand-label">TOTAL</span>
                <span class="grand-value">{{ delivery.total }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { deliveries } from '../data/deliveries.js'

const route    = useRoute()
const delivery = computed(() => deliveries.find(d => d.id === route.params.id) ?? null)

let map = null
const realDistanceKm = ref(null)
const realEta        = ref(null)

const storeIcon = `<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/></svg>`
const bikeIcon  = `<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/></svg>`
const homeIcon  = `<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`

const steps = [
  { label: 'Pedido Confirmado', icon: 'check' },
  { label: 'Recolha Na Loja',   icon: 'store' },
  { label: 'A Caminho',         icon: 'bike'  },
  { label: 'Entregue',          icon: 'home'  },
]

async function fetchRoute(from, to) {
  try {
    const res  = await fetch(`https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson`)
    const data = await res.json()
    const r    = data.routes[0]
    return { coords: r.geometry.coordinates.map(([lng, lat]) => [lat, lng]), distance: r.distance, duration: r.duration }
  } catch { return { coords: [from, to], distance: 0, duration: 0 } }
}

onMounted(async () => {
  if (!delivery.value) return
  const d = delivery.value
  const storeLL   = [d.store.lat,   d.store.lng]
  const courierLL = [d.courier.lat, d.courier.lng]
  const homeLL    = [d.dest.lat,    d.dest.lng]

  map = window.L.map('map-detalhe', { zoomControl: false }).setView([(storeLL[0]+homeLL[0])/2, (storeLL[1]+homeLL[1])/2], 13)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

  const mkIcon = (bg, stroke, size, svgPath) => window.L.divIcon({ className: '', html: `<div style="width:${size}px;height:${size}px;background:${bg};border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.25);border:3px solid #1C1510;">${svgPath}</div>`, iconSize: [size,size], iconAnchor: [size/2,size/2] })

  window.L.marker(storeLL,   { icon: mkIcon('#fff','#1C1510',36,`<svg width="16" height="16" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/></svg>`) }).addTo(map).bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;">${d.store.name}</div>`, { permanent:true, direction:'bottom', offset:[0,10], className:'leaflet-tooltip-clean' })
  window.L.marker(courierLL, { icon: mkIcon('#1C1510','#EACFA8',44,`<svg width="18" height="18" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/></svg>`) }).addTo(map).bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;">${d.courier.name} · ${d.status}</div>`, { permanent:true, direction:'top', offset:[0,-26], className:'leaflet-tooltip-clean' })
  window.L.marker(homeLL,    { icon: mkIcon('#fff','#1C1510',36,`<svg width="16" height="16" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`) }).addTo(map).bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;">Destino</div>`, { permanent:true, direction:'bottom', offset:[0,10], className:'leaflet-tooltip-clean' })

  let r1, r2
  if (d.status === 'Em Trânsito') {
    ;[r1, r2] = await Promise.all([fetchRoute(storeLL, courierLL), fetchRoute(courierLL, homeLL)])
    window.L.polyline(r1.coords, { color:'#9C7F59', weight:4, opacity:0.6 }).addTo(map)
    window.L.polyline(r2.coords, { color:'#1C1510', weight:4, opacity:0.9 }).addTo(map)
    realDistanceKm.value = parseFloat(((r1.distance+r2.distance)/1000).toFixed(1))
    realEta.value = `${Math.ceil(r2.duration/60)} min`
  } else {
    ;[r1, r2] = await Promise.all([fetchRoute(courierLL, storeLL), fetchRoute(storeLL, homeLL)])
    window.L.polyline(r1.coords, { color:'#1C1510', weight:4, opacity:0.9 }).addTo(map)
    window.L.polyline(r2.coords, { color:'#9C7F59', weight:4, opacity:0.6 }).addTo(map)
    realDistanceKm.value = parseFloat(((r1.distance+r2.distance)/1000).toFixed(1))
    realEta.value = `${Math.ceil((r1.duration+r2.duration)/60)} min`
  }
})
onUnmounted(() => { if (map) { map.remove(); map = null } })
</script>

<style scoped>
.detalhe { display:flex; flex-direction:column; gap:1.5rem; padding-bottom:2.5rem; }
.page-header { display:flex; align-items:center; justify-content:space-between; }
.page-title  { font-size:2rem; font-weight:800; color:#111; letter-spacing:-0.02em; }
.header-logo { height:2.5rem; width:auto; object-fit:contain; }
.not-found { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:5rem 0; color:#9ca3af; gap:1rem; }
.not-found a { font-size:0.875rem; font-weight:700; color:#2D241C; text-decoration:none; }

/* Top Section */
.top-section { background:#D8D0C5; border-radius:1rem; overflow:hidden; box-shadow:0 1px 3px rgba(0,0,0,0.1); }
.top-header { padding:1.25rem 2rem; display:flex; align-items:center; justify-content:space-between; }
.top-title  { font-size:1.25rem; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:#2D241C; }
.eta-badge  { background:#2D241C; color:#fff; padding:0.625rem 1.25rem; border-radius:9999px; display:flex; align-items:center; gap:0.5rem; box-shadow:0 2px 8px rgba(0,0,0,0.2); }
.eta-text   { font-size:0.5625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; line-height:1.4; }
.eta-value  { font-size:0.875rem; font-weight:700; text-transform:none; letter-spacing:0; }

.map-wrap { height:340px; position:relative; overflow:hidden; }
.map-el   { width:100%; height:100%; }
.stats-overlay { position:absolute; top:1.5rem; left:1.5rem; background:rgba(255,255,255,0.95); backdrop-filter:blur(4px); padding:1.5rem; border-radius:1rem; box-shadow:0 4px 12px rgba(0,0,0,0.1); z-index:40; width:16rem; border:1px solid #fff; display:flex; flex-direction:column; gap:1rem; }
.stat-row   { display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #f3f4f6; padding-bottom:0.75rem; }
.stat-row:last-of-type { border-bottom:none; padding-bottom:0; }
.stat-label { font-size:0.5625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; color:#6b7280; }
.stat-val   { font-size:0.875rem; font-weight:900; color:#111; }
.stat-live  { display:flex; align-items:center; gap:0.5rem; font-size:0.625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; color:#2D241C; }
.live-dot   { width:0.625rem; height:0.625rem; border-radius:50%; background:#2D241C; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }

/* Stepper */
.stepper-wrap { background:#fff; padding:2rem 2.5rem; border-bottom:1px solid rgba(243,244,246,0.5); }
.stepper { display:flex; align-items:flex-start; justify-content:space-between; position:relative; width:100%; max-width:56rem; margin:0 auto; }
.stepper-line-bg   { position:absolute; top:1.25rem; left:0; width:100%; height:3px; background:#e5e7eb; z-index:0; }
.stepper-line-fill { position:absolute; top:1.25rem; left:0; height:3px; background:#2D241C; z-index:0; transition:width 1s; }
.step { display:flex; flex-direction:column; align-items:center; gap:0.75rem; z-index:10; }
.step-circle { width:2.5rem; height:2.5rem; border-radius:50%; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 6px rgba(0,0,0,0.1); }
.step-circle--done   { background:#2D241C; color:#fff; }
.step-circle--active { background:#2D241C; color:#EACFA8; outline:4px solid #EACFA8; box-shadow:0 4px 12px rgba(0,0,0,0.2); }
.step-circle--pending { background:#e5e7eb; color:#9ca3af; }
.step-label { font-size:0.5625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; text-align:center; width:6rem; line-height:1.4; color:#9ca3af; }
.step-label--active { color:#1f2937; }

.top-footer { padding:1.25rem 2rem; display:flex; align-items:center; justify-content:space-between; }
.meta-label { font-size:0.5625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; color:#6b7280; display:block; margin-bottom:0.125rem; }
.meta-val   { font-size:0.875rem; font-weight:900; color:#111; display:block; }
.star       { color:#2D241C; font-size:0.75rem; }
.courier-info { display:flex; align-items:center; gap:0.75rem; }
.courier-avatar { width:2.5rem; height:2.5rem; border-radius:50%; background:#2D241C; display:flex; align-items:center; justify-content:center; color:#EACFA8; font-weight:900; font-size:0.875rem; border:2px solid #fff; box-shadow:0 1px 3px rgba(0,0,0,0.1); }
.status-chip { display:flex; align-items:center; gap:0.5rem; padding:0.375rem 0.875rem; border-radius:9999px; font-size:0.5625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; }
.status-chip--blue { background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; }
.status-chip--warm { background:#EBE5DB; color:#2D241C; border:1px solid #DFD8CC; }
.chip-dot { width:0.5rem; height:0.5rem; border-radius:50%; background:currentColor; }

/* Bottom Grid */
.bottom-grid { display:grid; grid-template-columns:5fr 7fr; gap:1.5rem; align-items:start; }
.col-left { display:flex; flex-direction:column; gap:1.5rem; }
.info-card { background:#DFD8CE; padding:1.5rem; border-radius:1rem; }
.card-label { font-size:0.625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; color:#374151; margin-bottom:1rem; }
.info-row { display:flex; flex-direction:column; gap:0.125rem; margin-bottom:1rem; }
.info-row:last-child { margin-bottom:0; }
.meta-muted { font-size:0.875rem; font-weight:700; color:#374151; }
.points { position:relative; display:flex; flex-direction:column; gap:1.5rem; }
.point-item { display:flex; align-items:flex-start; gap:1rem; position:relative; z-index:10; }
.point-dot { width:2rem; height:2rem; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; border:2px solid #fff; }
.point-dot::after { content:''; display:block; width:0.625rem; height:0.625rem; border-radius:50%; }
.point-dot--green { background:#D1E6D3; }
.point-dot--green::after { background:#21895B; }
.point-dot--red   { background:#EBD0D0; }
.point-dot--red::after   { background:#B02828; }
.meta-val-sm  { font-size:0.75rem; font-weight:900; color:#111; display:block; }

/* Summary */
.col-right {}
.summary-card { background:#fff; padding:2rem; border-radius:1.5rem; box-shadow:0 1px 3px rgba(0,0,0,0.06); border:1px solid #f3f4f6; display:flex; flex-direction:column; }
.summary-title { font-size:1.25rem; font-weight:700; color:#111; margin-bottom:1.5rem; }
.summary-item-row { display:flex; align-items:center; gap:1.25rem; border-bottom:1px solid #f3f4f6; padding-bottom:1.5rem; margin-bottom:1.5rem; }
.summary-img { width:5rem; height:5rem; background:#f3f4f6; border-radius:0.75rem; display:flex; align-items:center; justify-content:center; overflow:hidden; }
.summary-item-body { flex:1; display:flex; flex-direction:column; gap:0.25rem; }
.summary-item-name { font-size:0.875rem; font-weight:900; color:#111; }
.summary-price { font-size:1.125rem; font-weight:900; color:#111; }
.summary-lines { display:flex; flex-direction:column; gap:0.75rem; border-bottom:1px solid #f3f4f6; padding-bottom:1.5rem; margin-bottom:1.5rem; }
.summary-line { display:flex; justify-content:space-between; align-items:center; font-size:0.875rem; color:#4b5563; }
.summary-block { display:flex; flex-direction:column; gap:0.5rem; margin-top:0.5rem; }
.fw-bold    { font-weight:900; color:#111; }
.fw-bold-sm { font-weight:900; color:#111; font-size:0.875rem; }
.summary-total { display:flex; flex-direction:column; gap:1.25rem; margin-top:auto; }
.meta-label-upper { font-size:0.625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; color:#111; }
.summary-grand { display:flex; justify-content:space-between; align-items:flex-end; border-top:1px solid #f3f4f6; padding-top:1.25rem; }
.grand-label { font-size:1.25rem; font-weight:900; color:#111; }
.grand-value { font-size:2.5rem; font-weight:800; letter-spacing:-0.03em; color:#111; }
</style>
