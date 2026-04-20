<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue'

const mapContainer = ref(null)

const orderStatus = ref('pickup')
const distanceRemaining = ref(0)
const totalDistance = ref(0)
const etaMinutes = ref(0)
const progressPercent = ref(0)
const courierSpeed = ref('32 km/h')

const statusLabels = {
  confirmed: 'PEDIDO CONFIRMADO',
  pickup: 'RECOLHA NA LOJA',
  transit: 'EM TRÂNSITO',
  delivered: 'ENTREGUE'
}
const currentStatusLabel = computed(() => statusLabels[orderStatus.value] || 'EM TRÂNSITO')

const STORE_COORDS = [41.4425, -8.2917]
const DELIVERY_COORDS = [41.4500, -8.3000]

let animationInterval = null

onUnmounted(() => {
  if (animationInterval) clearInterval(animationInterval)
})

onMounted(() => {
  if (!mapContainer.value || !window.L) return

  const map = window.L.map(mapContainer.value, {
    zoomControl: false,
    attributionControl: false
  }).setView(STORE_COORDS, 14)

  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
  }).addTo(map)

  const storeIcon = window.L.divIcon({
    className: '',
    html: `<div style="width:40px;height:40px;background:#1a1614;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(0,0,0,0.35);border:2.5px solid rgba(255,255,255,0.25);">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  })
  window.L.marker(STORE_COORDS, { icon: storeIcon }).addTo(map)

  const deliveryIcon = window.L.divIcon({
    className: '',
    html: `<div style="width:40px;height:40px;background:white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 16px rgba(0,0,0,0.18);border:2.5px solid #1a1614;">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="#1a1614" stroke="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
    </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  })
  window.L.marker(DELIVERY_COORDS, { icon: deliveryIcon }).addTo(map)

  const courierIcon = window.L.divIcon({
    className: '',
    html: `<div style="width:52px;height:52px;background:#c94a0c;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 7px rgba(201,74,12,0.16),0 8px 24px rgba(0,0,0,0.22);border:3px solid white;">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
    </div>`,
    iconSize: [52, 52],
    iconAnchor: [26, 26]
  })
  const courierMarker = window.L.marker(STORE_COORDS, { icon: courierIcon, zIndexOffset: 1000 }).addTo(map)

  const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${STORE_COORDS[1]},${STORE_COORDS[0]};${DELIVERY_COORDS[1]},${DELIVERY_COORDS[0]}?overview=full&geometries=geojson`

  fetch(osrmUrl)
    .then(r => r.json())
    .then(data => {
      if (!data.routes || data.routes.length === 0) return
      const route = data.routes[0]
      const coords = route.geometry.coordinates
      const latLngs = coords.map(c => [c[1], c[0]])
      const totalDist = route.distance / 1000
      const totalDur = route.duration / 60
      totalDistance.value = parseFloat(totalDist.toFixed(1))
      distanceRemaining.value = totalDistance.value
      etaMinutes.value = Math.ceil(totalDur)

      window.L.polyline(latLngs, {
        color: '#ddd', weight: 5, lineCap: 'round', opacity: 1
      }).addTo(map)

      const travelledLine = window.L.polyline([], {
        color: '#c94a0c', weight: 5, lineCap: 'round', opacity: 1
      }).addTo(map)

      map.fitBounds(window.L.latLngBounds(latLngs), { padding: [80, 80] })

      const startIndex = Math.floor(latLngs.length * 0.4)
      let currentIndex = startIndex
      travelledLine.setLatLngs(latLngs.slice(0, currentIndex + 1))
      courierMarker.setLatLng(latLngs[currentIndex])
      orderStatus.value = 'transit'

      progressPercent.value = Math.round((currentIndex / latLngs.length) * 100)
      distanceRemaining.value = parseFloat((totalDist * (1 - currentIndex / latLngs.length)).toFixed(1))
      etaMinutes.value = Math.ceil(totalDur * (1 - currentIndex / latLngs.length))

      animationInterval = setInterval(() => {
        currentIndex++
        if (currentIndex >= latLngs.length) {
          clearInterval(animationInterval)
          orderStatus.value = 'delivered'
          distanceRemaining.value = 0
          etaMinutes.value = 0
          progressPercent.value = 100
          return
        }
        courierMarker.setLatLng(latLngs[currentIndex])
        travelledLine.setLatLngs(latLngs.slice(0, currentIndex + 1))

        const pct = currentIndex / latLngs.length
        progressPercent.value = Math.round(pct * 100)
        distanceRemaining.value = parseFloat((totalDist * (1 - pct)).toFixed(1))
        etaMinutes.value = Math.max(1, Math.ceil(totalDur * (1 - pct)))

        const speeds = [28, 30, 32, 35, 25, 33, 31, 29]
        courierSpeed.value = speeds[currentIndex % speeds.length] + ' km/h'
      }, 1500)
    })
    .catch(err => console.error('Erro ao carregar rota:', err))
})
</script>

<template>
  <div class="tracking-page">

    <!-- Dark Hero Header -->
    <div class="tracking-hero">
      <div class="container hero-inner">
        <div class="hero-top-row">
          <img src="/images/logos/goeverywhere.png" alt="GoEverywhere" class="hero-logo" />
          <div class="hero-badges">
            <span class="order-badge">#GE-20495</span>
            <span class="status-chip" :class="orderStatus">
              <span class="dot"></span>
              {{ currentStatusLabel }}
            </span>
          </div>
        </div>
        <h1 class="hero-title">Acompanhamento</h1>
        <p class="hero-sub">Decathlon — Entrega Ultra</p>
      </div>
    </div>

    <!-- Content Body -->
    <div class="tracking-body container">

      <!-- Metric Strip -->
      <div class="metric-strip">
        <div class="metric">
          <span class="metric-label">Distância</span>
          <span class="metric-value">{{ distanceRemaining }}<small>km</small></span>
        </div>
        <div class="metric-sep"></div>
        <div class="metric highlight">
          <span class="metric-label">Chegada est.</span>
          <span class="metric-value">{{ etaMinutes }}<small>min</small></span>
        </div>
        <div class="metric-sep"></div>
        <div class="metric">
          <span class="metric-label">Velocidade</span>
          <span class="metric-value speed-val">{{ courierSpeed }}</span>
        </div>
        <div class="metric-sep"></div>
        <div class="metric">
          <span class="metric-label">Progresso</span>
          <span class="metric-value">{{ progressPercent }}<small>%</small></span>
        </div>
      </div>

      <!-- Map Card -->
      <div class="map-card">
        <div class="map-wrapper">
          <div ref="mapContainer" class="map-canvas"></div>

          <!-- Floating ETA pill -->
          <div class="floating-eta">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span class="eta-number">{{ etaMinutes }}</span>
            <span class="eta-unit">min</span>
          </div>
        </div>

        <!-- Progress bar -->
        <div class="progress-strip">
          <div class="progress-track">
            <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
          </div>
          <div class="progress-meta">
            <span>{{ progressPercent }}% concluído</span>
            <span>{{ distanceRemaining }} km restantes</span>
          </div>
        </div>
      </div>

      <!-- Bottom Row: Timeline + Courier -->
      <div class="bottom-row">

        <!-- Timeline -->
        <div class="timeline-card">
          <h3 class="card-label">ESTADO DA ENTREGA</h3>
          <div class="timeline">
            <div class="tl-step" :class="{ done: ['pickup','transit','delivered'].includes(orderStatus) }">
              <div class="tl-dot">
                <svg v-if="['pickup','transit','delivered'].includes(orderStatus)" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>1</span>
              </div>
              <div class="tl-content">
                <p class="tl-title">Pedido confirmado</p>
                <p class="tl-time">19:32</p>
              </div>
            </div>

            <div class="tl-line" :class="{ done: ['pickup','transit','delivered'].includes(orderStatus) }"></div>

            <div class="tl-step" :class="{ done: ['transit','delivered'].includes(orderStatus), active: orderStatus === 'pickup' }">
              <div class="tl-dot">
                <svg v-if="['transit','delivered'].includes(orderStatus)" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>2</span>
              </div>
              <div class="tl-content">
                <p class="tl-title">Recolha na loja</p>
                <p class="tl-time">{{ ['transit','delivered'].includes(orderStatus) ? '19:38' : '—' }}</p>
              </div>
            </div>

            <div class="tl-line" :class="{ done: orderStatus === 'delivered', active: orderStatus === 'transit' }"></div>

            <div class="tl-step" :class="{ done: orderStatus === 'delivered', active: orderStatus === 'transit' }">
              <div class="tl-dot">
                <svg v-if="orderStatus === 'delivered'" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>3</span>
              </div>
              <div class="tl-content">
                <p class="tl-title">Em trânsito</p>
                <p class="tl-time">{{ orderStatus === 'transit' ? etaMinutes + ' min' : orderStatus === 'delivered' ? '19:52' : '—' }}</p>
              </div>
            </div>

            <div class="tl-line" :class="{ done: orderStatus === 'delivered' }"></div>

            <div class="tl-step" :class="{ done: orderStatus === 'delivered' }">
              <div class="tl-dot">
                <svg v-if="orderStatus === 'delivered'" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>4</span>
              </div>
              <div class="tl-content">
                <p class="tl-title" :class="{ muted: orderStatus !== 'delivered' }">Entregue</p>
                <p class="tl-time" :class="{ muted: orderStatus !== 'delivered' }">{{ orderStatus === 'delivered' ? 'Agora' : '—' }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Courier Card -->
        <div class="courier-card">
          <h3 class="card-label">ESTAFETA</h3>
          <div class="courier-body">
            <div class="courier-avatar-wrap">
              <img src="https://placehold.co/56x56/1a1614/ffffff?text=J&font=Outfit" alt="João" />
              <span class="courier-online-dot"></span>
            </div>
            <div class="courier-info">
              <p class="courier-name">João Mendes</p>
              <p class="courier-meta">4.9 ★ &nbsp;·&nbsp; 312 entregas</p>
              <span class="status-chip small" :class="orderStatus">
                <span class="dot"></span>{{ currentStatusLabel }}
              </span>
            </div>
          </div>
          <RouterLink to="/tracking/contactar" class="btn-contact">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Contactar estafeta
          </RouterLink>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.tracking-page {
  min-height: 100vh;
  padding-bottom: 5rem;
}

/* ── Hero ── */
.tracking-hero {
  background: #1a1614;
  padding: 2.5rem 0 3rem;
  margin-bottom: -1.5rem;
}
.hero-inner {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.hero-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.hero-logo {
  height: 36px;
  width: auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
  opacity: 0.9;
}
.hero-badges {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.order-badge {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: rgba(255,255,255,0.35);
}
.hero-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 1;
  color: #fff;
}
.hero-sub {
  font-size: 0.9rem;
  color: rgba(255,255,255,0.4);
  font-weight: 500;
}

/* ── Status Chip ── */
.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 1.2px;
  padding: 0.35rem 0.85rem;
  border-radius: 100px;
  background: rgba(255,255,255,0.12);
  color: rgba(255,255,255,0.75);
  text-transform: uppercase;
}
.status-chip.transit { background: #c94a0c; color: #fff; }
.status-chip.delivered { background: #1e6b3a; color: #fff; }
.status-chip.small {
  font-size: 0.55rem;
  padding: 0.28rem 0.7rem;
  background: rgba(0,0,0,0.06);
  color: var(--color-text);
  margin-top: 0.5rem;
}
.status-chip.small.transit { background: #c94a0c; color: #fff; }
.status-chip.small.delivered { background: #1e6b3a; color: #fff; }
.dot {
  width: 5px; height: 5px;
  border-radius: 50%;
  background: currentColor;
  animation: blink 1.5s infinite;
}
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:.25} }

/* ── Body / Content ── */
.tracking-body {
  padding-top: 3rem;
  position: relative;
  z-index: 2;
}

/* ── Metric Strip ── */
.metric-strip {
  display: flex;
  align-items: stretch;
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 1.25rem;
  box-shadow: 0 4px 24px rgba(0,0,0,0.07);
}
.metric {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.35rem 0.75rem;
  text-align: center;
}
.metric-sep {
  width: 1px;
  background: rgba(0,0,0,0.07);
  margin: 0.75rem 0;
}
.metric-label {
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  opacity: 0.4;
  margin-bottom: 0.3rem;
}
.metric-value {
  font-size: 1.6rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
}
.metric-value small {
  font-size: 0.65rem;
  font-weight: 700;
  opacity: 0.45;
  margin-left: 2px;
}
.speed-val {
  font-size: 1rem;
  letter-spacing: -0.01em;
}
.metric.highlight {
  background: #1a1614;
  color: #fff;
  flex: 1.2;
  border-radius: 16px;
  margin: -2px;
  z-index: 2;
  box-shadow: 0 0 0 2px #fff inset;
}
.metric.highlight .metric-label { color: rgba(255,255,255,0.5); opacity: 1; }

/* ── Map Card ── */
.map-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0,0,0,0.07);
  margin-bottom: 1.25rem;
}
.map-wrapper {
  position: relative;
  height: 440px;
}
.map-canvas {
  width: 100%;
  height: 100%;
  background: #f0ede8;
}

/* Floating ETA pill */
.floating-eta {
  position: absolute;
  top: 1.25rem; right: 1.25rem;
  background: #1a1614; color: #fff;
  padding: 0.55rem 1rem;
  border-radius: 100px;
  display: flex; align-items: center; gap: 5px;
  z-index: 400;
  box-shadow: 0 6px 20px rgba(0,0,0,0.2);
}
.eta-number { font-size: 1.2rem; font-weight: 900; }
.eta-unit { font-size: 0.6rem; font-weight: 700; opacity: 0.55; }

/* Progress */
.progress-strip {
  padding: 1rem 1.5rem 1.25rem;
  border-top: 1px solid rgba(0,0,0,0.05);
}
.progress-track {
  width: 100%;
  height: 5px;
  background: #eae6e1;
  border-radius: 999px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #1a1614, #c94a0c);
  border-radius: 999px;
  transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.progress-meta {
  display: flex;
  justify-content: space-between;
  margin-top: 0.45rem;
  font-size: 0.65rem;
  font-weight: 600;
  opacity: 0.38;
}

/* ── Bottom Row ── */
.bottom-row {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 1.25rem;
}

/* Shared card label */
.card-label {
  font-size: 0.55rem;
  font-weight: 800;
  letter-spacing: 2px;
  opacity: 0.35;
  margin-bottom: 1.5rem;
}

/* ── Timeline ── */
.timeline-card {
  background: #fff;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 24px rgba(0,0,0,0.07);
}
.timeline {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}
.tl-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  text-align: center;
  position: relative;
  z-index: 2;
}
.tl-dot {
  width: 2.75rem; height: 2.75rem;
  border-radius: 50%;
  background: #f0ede8;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.75rem; font-weight: 800; color: rgba(0,0,0,0.3);
  margin-bottom: 0.6rem;
  transition: all 0.4s ease;
}
.tl-step.done .tl-dot { background: #1a1614; color: #fff; }
.tl-step.active .tl-dot {
  background: #c94a0c; color: #fff;
  box-shadow: 0 0 0 6px rgba(201,74,12,0.14);
}
.tl-title {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.3px;
  margin-bottom: 0.15rem;
}
.tl-time {
  font-size: 0.6rem;
  font-weight: 600;
  opacity: 0.35;
}
.tl-title.muted, .tl-time.muted { opacity: 0.28; }
.tl-line {
  flex: 1;
  height: 2px;
  background: #eae6e1;
  margin: 0 -12px;
  position: relative;
  top: 1.375rem;
  z-index: 1;
  transition: background 0.5s;
}
.tl-line.done { background: #1a1614; }
.tl-line.active {
  background: linear-gradient(90deg, #c94a0c 50%, #eae6e1 50%);
}

/* ── Courier Card ── */
.courier-card {
  background: #fff;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 24px rgba(0,0,0,0.07);
  display: flex;
  flex-direction: column;
}
.courier-body {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex: 1;
}
.courier-avatar-wrap {
  position: relative;
  flex-shrink: 0;
}
.courier-avatar-wrap img {
  width: 56px; height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 2.5px solid #1a1614;
}
.courier-online-dot {
  position: absolute;
  bottom: 2px; right: 2px;
  width: 11px; height: 11px;
  background: #22c55e;
  border-radius: 50%;
  border: 2px solid #fff;
}
.courier-info {
  display: flex;
  flex-direction: column;
}
.courier-name {
  font-weight: 900;
  font-size: 1rem;
  margin-bottom: 0.2rem;
}
.courier-meta {
  font-size: 0.7rem;
  opacity: 0.38;
  font-weight: 600;
}
.btn-contact {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: #1a1614;
  color: #fff;
  text-decoration: none;
  padding: 0.85rem 1rem;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.3px;
  transition: transform 0.15s, box-shadow 0.15s;
  margin-top: auto;
}
.btn-contact:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(26,22,20,0.2);
}

/* ── Responsive ── */
@media (max-width: 1024px) {
  .bottom-row { grid-template-columns: 1fr; }
  .timeline { justify-content: flex-start; gap: 0; }
}

@media (max-width: 900px) {
  .tracking-hero { padding: 2rem 0 2.5rem; }
  .hero-title { font-size: 2.5rem; }
  .metric-strip { flex-wrap: wrap; }
  .metric { min-width: 45%; }
  .metric-sep { display: none; }
  .metric.highlight { margin: 0; border-radius: 12px; flex: 1 0 45%; }
  .map-wrapper { height: 320px; }
}

@media (max-width: 600px) {
  .hero-top-row { flex-direction: column; align-items: flex-start; gap: 0.75rem; }
  .hero-logo { height: 28px; }
  .hero-title { font-size: 2rem; }
  .map-wrapper { height: 260px; }
  .floating-eta { top: 0.75rem; right: 0.75rem; padding: 0.4rem 0.75rem; }
  .eta-number { font-size: 1rem; }
  .metric-value { font-size: 1.25rem; }
  .timeline-card, .courier-card { padding: 1.5rem; }
  .timeline { flex-direction: column; gap: 0.75rem; align-items: flex-start; }
  .tl-step { flex-direction: row; width: 100%; text-align: left; gap: 0.75rem; }
  .tl-dot { margin-bottom: 0; flex-shrink: 0; }
  .tl-line { display: none; }
}
</style>
