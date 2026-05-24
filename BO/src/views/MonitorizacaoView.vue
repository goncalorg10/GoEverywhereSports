<template>
  <div class="monitorizacao-wrap">

    <!-- Mapa Leaflet (full screen) -->
    <div id="map-monitorizacao" class="map-full"></div>

    <!-- Top Floating Bar -->
    <div class="top-bar">
      <div class="search-pill">
        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
        <input v-model="searchQuery" type="text" placeholder="Procurar estafeta..." @input="applyLayerVisibility" />
      </div>
      <div class="filter-pill">
        <button
          v-for="f in FILTERS" :key="f"
          @click="setFilter(f)"
          :class="['filter-btn', activeFilter === f ? 'filter-btn--active' : '']"
        >{{ f }}</button>
      </div>
    </div>

    <!-- Detalhe da Entrega -->
    <Transition name="panel-pop">
      <div v-if="selected" :key="selected.documentId" class="detail-panel">

        <div class="detail-top">
          <div class="detail-top-left">
            <div class="detail-id-row">
              <span class="detail-id">#{{ selected.orderNumber }}</span>
              <span class="live-badge">
                <span class="live-dot"></span>
                AO VIVO
              </span>
            </div>
            <h2 class="detail-name">{{ displayName(selected) }}</h2>
          </div>
          <div class="detail-initials">{{ initials(selected) }}</div>
        </div>

        <div class="detail-status-row">
          <span class="status-chip" :style="statusChipStyleDark(selected.orderStatus)">
            <div class="status-chip-dot"></div>
            {{ statusLabel(selected) }}
          </span>
          <span class="detail-store-tag">
            <svg width="10" height="10" fill="none" stroke="currentColor" stroke-width="2" viewBox="2 1.5 20 20"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/></svg>
            {{ selected.store?.name ?? '—' }}
          </span>
        </div>

        <div class="detail-stats">
          <div class="stat-card-dark">
            <span class="stat-label">Dist. Total</span>
            <span class="stat-value">{{ deliveryStats[selected.documentId]?.totalDistanceKm ?? '…' }}</span>
          </div>
          <div class="stat-card-dark">
            <span class="stat-label">ETA Inicial</span>
            <span class="stat-value">{{ deliveryStats[selected.documentId]?.etaMinutes ?? '…' }}</span>
          </div>
          <div class="stat-card-dark stat-card-dark--gold">
            <span class="stat-label stat-label--gold">Tempo Rest.</span>
            <span class="stat-value stat-value--gold">{{ deliveryStats[selected.documentId]?.currentEta ?? '…' }}</span>
          </div>
          <div class="stat-card-dark">
            <span class="stat-label">Encomenda</span>
            <span class="stat-value">#{{ selected.orderNumber }}</span>
          </div>
        </div>

        <router-link :to="`/encomendas/${selected.documentId}`" class="btn-details">
          Ver Detalhes da Encomenda
          <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
        </router-link>
      </div>
    </Transition>

    <!-- Zoom Controls -->
    <div class="zoom-controls">
      <div class="zoom-group">
        <button @click="map && map.zoomIn()" class="zoom-btn zoom-btn--top">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"/></svg>
        </button>
        <button @click="map && map.zoomOut()" class="zoom-btn">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M20 12H4"/></svg>
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, reactive } from 'vue'
import { orderService, courierService } from '../services/api'
import { getCourierLocation } from '../utils/courierLocations'
import { STATUS_LABELS, statusChipStyleDark } from '../utils/orderStatus'

const FILTERS = ['Todos', 'Em Trânsito', 'Em Recolha']
let map             = null
let pollingInterval = null
const deliveries     = ref([])
const selected       = ref(null)
const activeFilter   = ref('Todos')
const searchQuery    = ref('')
const deliveryLayers = {}
const busyMarkers    = {} // documentId → Leaflet marker
const deliveryStats  = reactive({})
// docId → { waypoints, currentIdx, targetIdx, foregroundPoly, animInterval, marker }
const simState = {}

function nearestForwardWaypoint(waypoints, fromIdx, lat, lng) {
  let best = fromIdx, bestDist = Infinity
  for (let i = fromIdx; i < waypoints.length; i++) {
    const d = (waypoints[i][0] - lat) ** 2 + (waypoints[i][1] - lng) ** 2
    if (d < bestDist) { bestDist = d; best = i }
  }
  return best
}

function startRouteAnimation(docId) {
  const s = simState[docId]
  if (!s || s.animInterval) return
  s.animInterval = setInterval(() => {
    if (s.currentIdx >= s.targetIdx || s.currentIdx >= s.waypoints.length - 1) {
      clearInterval(s.animInterval); s.animInterval = null; return
    }
    s.currentIdx++
    const [lat, lng] = s.waypoints[s.currentIdx]
    s.marker.setLatLng([lat, lng])
    if (s.foregroundPoly) {
      const rem = s.waypoints.slice(s.currentIdx)
      if (rem.length >= 2) s.foregroundPoly.setLatLngs(rem)
      else { s.foregroundPoly.remove(); s.foregroundPoly = null }
    }
  }, 150)
}

const displayName = (o) => o.courier?.user?.username ?? o.courier?.user?.email ?? 'Sem estafeta'
const initials    = (o) => {
  const n = displayName(o)
  if (n === 'Sem estafeta') return '?'
  return n.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase()
}
const statusLabel = (o) => STATUS_LABELS[o.orderStatus] ?? o.orderStatus

async function fetchRoute(from, to) {
  try {
    const res  = await fetch(`https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`)
    const data = await res.json()
    return data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng])
  } catch {
    return [[from.lat, from.lng], [to.lat, to.lng]]
  }
}

const geocodeCache = {}
async function geocode(addr) {
  if (!addr) return null
  if (geocodeCache[addr]) return geocodeCache[addr]
  try {
    const res  = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addr)}&format=json&limit=1&countrycodes=pt`, { headers: { 'Accept-Language': 'pt' } })
    const data = await res.json()
    if (data[0]) { const c = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }; geocodeCache[addr] = c; return c }
  } catch {}
  return null
}

async function getCoords(entity) {
  if (entity?.latitude && entity?.longitude) return { lat: parseFloat(entity.latitude), lng: parseFloat(entity.longitude) }
  const addr = [entity?.address, entity?.city, entity?.postalCode].filter(Boolean).join(', ')
  return addr ? await geocode(addr) : null
}

function isVisible(o) {
  const matchFilter = activeFilter.value === 'Todos' ||
    (activeFilter.value === 'Em Trânsito' && o.orderStatus === 'em_transito') ||
    (activeFilter.value === 'Em Recolha'  && o.orderStatus === 'em_recolha')
  const q = searchQuery.value.trim().toLowerCase()
  const matchSearch = !q || displayName(o).toLowerCase().includes(q)
  return matchFilter && matchSearch
}

function applyLayerVisibility() {
  if (!map) return
  for (const o of deliveries.value) {
    const layers = deliveryLayers[o.documentId] || []
    const visible = isVisible(o)
    layers.forEach(layer => { try { visible ? map.addLayer(layer) : map.removeLayer(layer) } catch {} })
  }
}

function setFilter(f) {
  activeFilter.value = f
  applyLayerVisibility()
  if (f !== 'Todos' && selected.value && statusLabel(selected.value) !== f) {
    selected.value = deliveries.value.find(o => statusLabel(o) === f) ?? null
  }
}

onMounted(async () => {
  map = window.L.map('map-monitorizacao', { zoomControl: false }).setView([38.726, -9.145], 12)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

  const [ordersRes, couriersRes] = await Promise.all([
    orderService.getActiveDetailed(),
    courierService.getAll()
  ])

  deliveries.value = ordersRes.data ?? []
  const allCouriers = couriersRes.data ?? []
  const busyIds = new Set(deliveries.value.map(o => o.courier?.documentId).filter(Boolean))

  // Available (disponivel) couriers not assigned to an active order
  const availIcon = window.L.divIcon({
    className: '',
    html: `<div style="width:38px;height:38px;background:#EBE5DB;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:3px solid #1C1510;"><svg width="15" height="15" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/></svg></div>`,
    iconSize: [38, 38], iconAnchor: [19, 19]
  })
  allCouriers
    .filter(c => c.courierStatus === 'disponivel' && (c.user || (c.latitude && c.longitude)) && !busyIds.has(c.documentId))
    .forEach(c => {
      const name = c.user?.username ?? c.user?.email ?? 'Estafeta'
      const cAvailPos = (c.latitude && c.longitude)
        ? { lat: parseFloat(c.latitude), lng: parseFloat(c.longitude) }
        : (c.user ? getCourierLocation(c.user) : null)
      if (!cAvailPos) return
      window.L.marker([cAvailPos.lat, cAvailPos.lng], { icon: availIcon }).addTo(map)
        .bindTooltip(
          `<div style="background:#EBE5DB;color:#1C1510;border-radius:10px;padding:6px 11px;font-size:10px;font-weight:700;white-space:nowrap;border:1px solid #1C1510;">${name} · <span style="color:#9C7F59;">Disponível</span></div>`,
          { permanent: true, direction: 'top', offset: [0, -22], className: 'leaflet-tooltip-clean' }
        )
    })

  // Active order markers + routes
  const busyIcon = window.L.divIcon({
    className: '',
    html: `<div style="width:44px;height:44px;background:#1C1510;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.4);border:3px solid #fff;cursor:pointer;"><svg width="18" height="18" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/></svg></div>`,
    iconSize: [44, 44], iconAnchor: [22, 22]
  })
  const makeStoreIcon = () => window.L.divIcon({
    className: '',
    html: `<div style="width:34px;height:34px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2px solid #1C1510;cursor:pointer;"><svg width="14" height="14" fill="none" stroke="#1C1510" stroke-width="2" viewBox="2 1.5 20 20"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/></svg></div>`,
    iconSize: [34, 34], iconAnchor: [17, 17]
  })
  const destIcon = window.L.divIcon({
    className: '',
    html: `<div style="width:32px;height:32px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2px solid #1C1510;"><svg width="13" height="13" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg></div>`,
    iconSize: [32, 32], iconAnchor: [16, 16]
  })

  for (const o of deliveries.value) {
    deliveryLayers[o.documentId] = []
    const selectOrder = () => { selected.value = o }
    const name   = displayName(o)
    const sLabel = statusLabel(o)

    const cPos = (o.courier?.latitude && o.courier?.longitude)
      ? { lat: parseFloat(o.courier.latitude), lng: parseFloat(o.courier.longitude) }
      : (o.courier?.user ? getCourierLocation(o.courier.user) : null)

    // Courier marker — only if GPS is available
    if (cPos) {
      const courierMarker = busyMarkers[o.documentId] = window.L.marker([cPos.lat, cPos.lng], { icon: busyIcon })
        .addTo(map)
        .on('click', selectOrder)
        .bindTooltip(
          `<div style="background:#1C1510;color:#fff;border-radius:10px;padding:8px 14px;font-size:11px;font-weight:700;display:flex;align-items:center;gap:8px;white-space:nowrap;border:1px solid #3D352D;cursor:pointer;"><span>${name}</span><span style="color:#EACFA8;">${sLabel}</span></div>`,
          { permanent: true, direction: 'top', offset: [0, -26], className: 'leaflet-tooltip-clean' }
        )
      requestAnimationFrame(() => {
        const el = courierMarker.getTooltip()?.getElement()
        if (el) el.addEventListener('click', selectOrder)
      })
      deliveryLayers[o.documentId].push(courierMarker)
    }

    const storeCoords = o.store ? await getCoords(o.store) : null
    if (storeCoords) {
      const sm = window.L.marker([storeCoords.lat, storeCoords.lng], { icon: makeStoreIcon() })
        .addTo(map)
        .on('click', selectOrder)
        .bindTooltip(
          `<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;letter-spacing:1px;">${o.store.name} · #${o.orderNumber}</div>`,
          { permanent: false, direction: 'bottom', offset: [0, 10], className: 'leaflet-tooltip-clean' }
        )
      deliveryLayers[o.documentId].push(sm)
    }

    const destCoords = o.deliveryAddress ? await getCoords(o.deliveryAddress) : null
    if (destCoords) {
      const dm = window.L.marker([destCoords.lat, destCoords.lng], { icon: destIcon })
        .addTo(map)
        .on('click', selectOrder)
      deliveryLayers[o.documentId].push(dm)
    }

    // Stats always from Strapi
    deliveryStats[o.documentId] = {
      distanceKm:      o.distanceKm ?? '—',
      remaining:       o.distanceKm ?? '—',
      eta:             o.currentEta != null ? `${o.currentEta} min` : (o.etaMinutes != null ? `${o.etaMinutes} min` : '—'),
      etaMinutes:      o.etaMinutes != null ? `${o.etaMinutes} min` : '—',
      totalDistanceKm: o.totalDistanceKm != null ? `${o.totalDistanceKm} km` : (o.distanceKm != null ? `${o.distanceKm} km` : '—'),
      currentEta:      o.currentEta != null ? `${o.currentEta} min` : '—'
    }

    if (storeCoords && destCoords) {
      let activeWaypoints = null
      let staticPoly = null
      if (cPos && o.orderStatus === 'em_transito') {
        const [c1, c2] = await Promise.all([fetchRoute(storeCoords, cPos), fetchRoute(cPos, destCoords)])
        if (c2.length > 0) c2[c2.length - 1] = [destCoords.lat, destCoords.lng]
        staticPoly = window.L.polyline(c1, { color: '#9C7F59', weight: 3, opacity: 0.35 }).addTo(map)
        deliveryLayers[o.documentId].push(staticPoly)
        activeWaypoints = c2
      } else if (cPos && o.orderStatus === 'em_recolha') {
        const [c1, c2] = await Promise.all([fetchRoute(cPos, storeCoords), fetchRoute(storeCoords, destCoords)])
        if (c1.length > 0) c1[c1.length - 1] = [storeCoords.lat, storeCoords.lng]
        staticPoly = window.L.polyline(c2, { color: '#9C7F59', weight: 3, opacity: 0.35 }).addTo(map)
        deliveryLayers[o.documentId].push(staticPoly)
        activeWaypoints = c1
      } else if (o.orderStatus === 'no_destino' || o.orderStatus === 'entregue') {
        // Estafeta já chegou — colocar marcador no destino e não criar animação
        if (busyMarkers[o.documentId]) busyMarkers[o.documentId].setLatLng([destCoords.lat, destCoords.lng])
        const faintRoute = await fetchRoute(storeCoords, destCoords)
        const faintPoly = window.L.polyline(faintRoute, { color: '#1C1510', weight: 3, opacity: 0.1 }).addTo(map)
        deliveryLayers[o.documentId].push(faintPoly)
      } else {
        activeWaypoints = await fetchRoute(storeCoords, destCoords)
      }
      if (activeWaypoints) {
        const marker = busyMarkers[o.documentId]
        const bg = window.L.polyline(activeWaypoints, { color: '#1C1510', weight: 3, opacity: 0.18 }).addTo(map)
        const fg = window.L.polyline(activeWaypoints, { color: '#1C1510', weight: 3, opacity: 0.9 }).addTo(map)
        deliveryLayers[o.documentId].push(bg, fg)
        simState[o.documentId] = {
          waypoints: activeWaypoints, currentIdx: 0, targetIdx: 0,
          foregroundPoly: fg, bgPoly: bg, staticPoly,
          animInterval: null, marker,
          storeCoords, destCoords, status: o.orderStatus
        }
      }
    }
  }

  selected.value = deliveries.value[0] ?? null

  // Polling every 2s (same as PWA push rate) — forward-only snap, smooth animation
  pollingInterval = setInterval(async () => {
    try {
      const res = await orderService.getActiveDetailed()
      for (const o of res.data ?? []) {
        if (deliveryStats[o.documentId] && (o.currentEta != null || o.etaMinutes != null)) {
          deliveryStats[o.documentId].eta = o.currentEta != null ? `${o.currentEta} min` : `${o.etaMinutes} min`
          if (o.currentEta != null) deliveryStats[o.documentId].currentEta = `${o.currentEta} min`
        }
        const s = simState[o.documentId]
        if (!s) continue

        if (s.status !== o.orderStatus) {
          s.status = o.orderStatus
          if (s.animInterval) { clearInterval(s.animInterval); s.animInterval = null }
          ;[s.bgPoly, s.foregroundPoly, s.staticPoly].forEach(l => { if (l) try { map.removeLayer(l) } catch {} })
          s.bgPoly = null; s.foregroundPoly = null; s.staticPoly = null
          s.waypoints = []; s.currentIdx = 0; s.targetIdx = 0
          const cPos = s.marker?.getLatLng()
          if (cPos && s.storeCoords && s.destCoords) {
            const cc = { lat: cPos.lat, lng: cPos.lng }
            if (o.orderStatus === 'em_transito') {
              const [c1, c2] = await Promise.all([fetchRoute(s.storeCoords, cc), fetchRoute(cc, s.destCoords)])
              if (c2.length > 0) c2[c2.length - 1] = [s.destCoords.lat, s.destCoords.lng]
              s.staticPoly = window.L.polyline(c1, { color: '#9C7F59', weight: 3, opacity: 0.35 }).addTo(map)
              s.bgPoly = window.L.polyline(c2, { color: '#1C1510', weight: 3, opacity: 0.18 }).addTo(map)
              s.foregroundPoly = window.L.polyline(c2, { color: '#1C1510', weight: 3, opacity: 0.9 }).addTo(map)
              s.waypoints = c2
            } else if (o.orderStatus === 'em_recolha') {
              const [c1, c2] = await Promise.all([fetchRoute(cc, s.storeCoords), fetchRoute(s.storeCoords, s.destCoords)])
              if (c1.length > 0) c1[c1.length - 1] = [s.storeCoords.lat, s.storeCoords.lng]
              s.staticPoly = window.L.polyline(c2, { color: '#9C7F59', weight: 3, opacity: 0.35 }).addTo(map)
              s.bgPoly = window.L.polyline(c1, { color: '#1C1510', weight: 3, opacity: 0.18 }).addTo(map)
              s.foregroundPoly = window.L.polyline(c1, { color: '#1C1510', weight: 3, opacity: 0.9 }).addTo(map)
              s.waypoints = c1
            } else if (o.orderStatus === 'no_destino' || o.orderStatus === 'entregue') {
              if (s.destCoords && s.marker) {
                s.marker.setLatLng([s.destCoords.lat, s.destCoords.lng])
              }
            }
          }
          if (selected.value?.documentId === o.documentId)
            selected.value = { ...selected.value, orderStatus: o.orderStatus }
          continue
        }

        const lat = parseFloat(o.courier?.latitude)
        const lng = parseFloat(o.courier?.longitude)
        if (!lat || !lng) continue
        const newTarget = nearestForwardWaypoint(s.waypoints, s.currentIdx, lat, lng)
        if (newTarget > s.targetIdx) {
          s.targetIdx = newTarget
          startRouteAnimation(o.documentId)
        }
      }
    } catch {}
  }, 2000)
})

onUnmounted(() => {
  if (pollingInterval) clearInterval(pollingInterval)
  Object.values(simState).forEach(s => { if (s?.animInterval) clearInterval(s.animInterval) })
  if (map) { map.remove(); map = null }
})
</script>

<style scoped>
.monitorizacao-wrap { position: absolute; inset: 0; z-index: 0; overflow: hidden; font-family: 'Inter', sans-serif; }
.map-full { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }

/* Top Bar */
.top-bar { position: absolute; top: 1.5rem; left: 1.5rem; z-index: 40; display: flex; flex-wrap: wrap; gap: 1rem; }
.search-pill { background: rgba(255,255,255,0.95); backdrop-filter: blur(8px); border-radius: 0.75rem; box-shadow: 0 4px 12px rgba(0,0,0,0.08); display: flex; align-items: center; padding: 0.625rem 1rem; width: 20rem; border: 1px solid #f3f4f6; color: #9ca3af; gap: 0.75rem; }
.search-pill input { background: transparent; border: none; outline: none; font-size: 0.875rem; font-weight: 500; width: 100%; color: #374151; }
.search-pill input::placeholder { color: #9ca3af; }
.filter-pill { background: rgba(255,255,255,0.95); backdrop-filter: blur(8px); border-radius: 0.75rem; box-shadow: 0 4px 12px rgba(0,0,0,0.08); padding: 0.25rem; display: flex; align-items: center; border: 1px solid #f3f4f6; }
.filter-btn { font-size: 0.6875rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.625rem 1.25rem; border-radius: 0.5rem; transition: background 0.15s, color 0.15s; color: #6b7280; background: none; border: none; cursor: pointer; }
.filter-btn:hover { color: #1f2937; background: rgba(243,244,246,0.5); }
.filter-btn--active { background: #2D241C; color: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.2); }

/* Detail Panel */
.detail-panel { position: absolute; top: 7rem; left: 1.5rem; z-index: 40; width: 360px; background: #2D241C; border: 1px solid rgba(255,255,255,0.06); border-radius: 1.5rem; padding: 1.5rem; box-shadow: 0 24px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.04); }

.detail-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; }
.detail-top-left { display: flex; flex-direction: column; gap: 0.25rem; }
.detail-id-row { display: flex; align-items: center; gap: 0.625rem; }
.detail-id { font-size: 0.5625rem; font-weight: 800; color: rgba(234,207,168,0.5); text-transform: uppercase; letter-spacing: 0.12em; }
.live-badge { display: inline-flex; align-items: center; gap: 0.3rem; background: rgba(74,222,128,0.12); border: 1px solid rgba(74,222,128,0.25); border-radius: 99px; padding: 0.2rem 0.5rem; font-size: 0.4375rem; font-weight: 900; letter-spacing: 0.1em; color: #4ADE80; }
.live-dot { width: 5px; height: 5px; border-radius: 50%; background: #4ADE80; flex-shrink: 0; animation: livepulse 1.6s infinite; }
@keyframes livepulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.75); } }
.detail-name { color: #fff; font-weight: 900; font-size: 1.1875rem; letter-spacing: -0.01em; line-height: 1.2; }
.detail-initials { width: 2.75rem; height: 2.75rem; background: rgba(255,255,255,0.08); border-radius: 50%; border: 1.5px solid rgba(234,207,168,0.3); display: flex; align-items: center; justify-content: center; color: #EACFA8; font-weight: 900; font-size: 0.8125rem; flex-shrink: 0; }

.detail-status-row { display: flex; align-items: center; gap: 0.625rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
.status-chip { display: inline-flex; align-items: center; gap: 0.375rem; font-size: 0.5rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.35rem 0.75rem; border-radius: 9999px; }
.status-chip-dot { width: 0.375rem; height: 0.375rem; border-radius: 50%; background: currentColor; animation: pulse 2s infinite; }
@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
.detail-store-tag { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.5rem; font-weight: 700; color: rgba(255,255,255,0.35); letter-spacing: 0.05em; }

.detail-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 0.625rem; margin-bottom: 1.25rem; }
.stat-card-dark { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.07); border-radius: 0.875rem; padding: 0.875rem 1rem; }
.stat-card-dark--gold { background: rgba(234,207,168,0.07); border-color: rgba(234,207,168,0.14); }
.stat-label { font-size: 0.4375rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.12em; color: rgba(255,255,255,0.35); display: block; margin-bottom: 0.35rem; }
.stat-label--gold { color: rgba(234,207,168,0.6); }
.stat-value { color: #fff; font-weight: 800; font-size: 0.9375rem; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.stat-value--gold { color: #EACFA8; }

.btn-details { width: 100%; background: #EACFA8; color: #2D241C; font-size: 0.625rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.875rem 1.25rem; border-radius: 0.875rem; display: flex; align-items: center; justify-content: space-between; transition: background 0.2s; text-decoration: none; box-shadow: 0 4px 12px rgba(234,207,168,0.2); }
.btn-details:hover { background: #fff; }

/* Zoom Controls */
.zoom-controls { position: absolute; bottom: 2.5rem; right: 2.5rem; z-index: 40; }
.zoom-group { background: rgba(255,255,255,0.95); backdrop-filter: blur(4px); border-radius: 0.75rem; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 1px solid #f3f4f6; overflow: hidden; display: flex; flex-direction: column; }
.zoom-btn { padding: 0.875rem; color: #1f2937; transition: background 0.15s; background: none; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.zoom-btn:hover { background: #f9fafb; }
.zoom-btn--top { border-bottom: 1px solid #f3f4f6; }

/* Panel transitions */
.panel-pop-enter-active { transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1); }
.panel-pop-leave-active { transition: all 0.14s ease; }
.panel-pop-enter-from   { opacity: 0; transform: translateY(14px) scale(0.96); }
.panel-pop-leave-to     { opacity: 0; transform: translateY(-6px) scale(0.97); }
</style>
