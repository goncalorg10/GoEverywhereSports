<template>
  <div class="encomendas">

    <!-- Header -->
    <header class="page-header">
      <h1 class="page-title">Encomendas</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <!-- Secção 1: Pendentes de Validação -->
    <section>
      <div class="section-title-row">
        <div>
          <p class="section-eyebrow">VALIDAÇÃO MANUAL</p>
          <h2 class="section-title">Pendentes de Validação</h2>
        </div>
        <span v-if="pendingOrders.length > 1" class="pending-counter">
          {{ currentPendingIdx + 1 }} / {{ pendingOrders.length }}
          <button class="nav-btn" @click="currentPendingIdx = Math.max(0, currentPendingIdx - 1)" :disabled="currentPendingIdx === 0">‹</button>
          <button class="nav-btn" @click="currentPendingIdx = Math.min(pendingOrders.length - 1, currentPendingIdx + 1)" :disabled="currentPendingIdx === pendingOrders.length - 1">›</button>
        </span>
      </div>

      <!-- Sem pendentes -->
      <div v-if="pendingOrders.length === 0" class="empty-pending">
        <div class="empty-icon empty-icon--green">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div>
          <p class="empty-title">Tudo em ordem</p>
          <p class="empty-sub">Nenhum pedido pendente de validação.</p>
        </div>
      </div>

      <!-- Card pendente -->
      <div v-else class="pending-card">
        <!-- Esquerda: detalhes do pedido -->
        <div class="pending-main">
          <div class="pending-header-row">
            <div class="pending-id-wrap">
              <span class="order-id">#{{ currentPending.orderNumber }}</span>
              <span class="priority-badge" :style="{ background: priorityBg[currentPending.priority] ?? '#111' }">
                {{ priorityLabel[currentPending.priority] ?? currentPending.priority }}
              </span>
            </div>
            <span class="pending-date-lbl">{{ formatDate(currentPending.createdAt) }}</span>
          </div>

          <div class="pending-stats-row">
            <div class="stat-pill">
              <span class="stat-label">Distância</span>
              <span class="stat-value">{{ pendingDistanceKm != null ? pendingDistanceKm + ' km' : '…' }}</span>
            </div>
            <div class="stat-pill">
              <span class="stat-label">Tempo Est.</span>
              <span class="stat-value">{{ pendingEta ?? '…' }}</span>
            </div>
            <div class="stat-pill">
              <span class="stat-label">Artigos</span>
              <span class="stat-value">{{ currentPending.items?.length ?? '—' }}</span>
            </div>
          </div>

          <div class="pending-route">
            <div class="route-stop">
              <div class="route-icon route-icon--store">
                <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="2 1.5 20 20"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/></svg>
              </div>
              <div class="route-stop-info">
                <span class="route-stop-type">Recolha</span>
                <span class="route-stop-name">{{ currentPending.store?.name ?? '—' }}</span>
                <span class="route-stop-addr">{{ currentPending.store?.address ?? '—' }}</span>
              </div>
            </div>
            <div class="route-divider"></div>
            <div class="route-stop">
              <div class="route-icon route-icon--home">
                <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              </div>
              <div class="route-stop-info">
                <span class="route-stop-type">Entrega — {{ currentPending.user?.username ?? currentPending.user?.email ?? '—' }}</span>
                <span class="route-stop-name">
                  {{ currentPending.deliveryAddress?.address ?? '—' }}<template v-if="currentPending.deliveryAddress?.city">, {{ currentPending.deliveryAddress.city }}</template>
                </span>
                <span class="route-stop-addr" v-if="currentPending.deliveryAddress?.postalCode">{{ currentPending.deliveryAddress.postalCode }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Direita: mapa + ações -->
        <div class="pending-side">
          <div id="map-encomenda" class="pending-map"></div>
          <div class="pending-actions">
            <button class="btn-reject" @click="rejectOrder" :disabled="loadingAction">
              {{ loadingAction ? '…' : 'Rejeitar' }}
            </button>
            <button class="btn-accept" @click="acceptOrder" :disabled="loadingAction">
              {{ loadingAction ? '…' : 'Aceitar' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Secção 2: Em Curso -->
    <section class="table-section">
      <div class="table-header">
        <div>
          <p class="section-eyebrow">EM ANDAMENTO</p>
          <h2 class="section-title-sm">Entregas em Curso <span class="hdr-count">{{ activeOrders.length }}</span></h2>
        </div>
        <router-link to="/monitorizacao" class="link-map">
          <span>Ver Mapa</span>
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
        </router-link>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th class="text-center">Pedido</th>
              <th>Cliente</th>
              <th>Loja</th>
              <th class="text-center">Prioridade</th>
              <th>Estado</th>
              <th>Valor</th>
              <th>Estafeta</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="activeOrders.length === 0">
              <td colspan="8" class="empty-table-cell">
                <div class="empty-table-state">
                  <div class="empty-icon empty-icon--muted">
                    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                  </div>
                  <span>Sem entregas em curso</span>
                </div>
              </td>
            </tr>
            <tr v-for="o in activeOrders" :key="o.id">
              <td class="text-center td-bold">
                #{{ o.orderNumber }}
                <span v-if="o.isExchange" class="badge-exchange">TROCA</span>
              </td>
              <td class="td-semi">{{ o.user?.username ?? '—' }}</td>
              <td class="td-muted">{{ o.store?.name ?? '—' }}</td>
              <td class="text-center">
                <span class="priority-badge" :style="{ background: priorityBg[o.priority] ?? '#111' }">
                  {{ priorityLabel[o.priority] ?? o.priority }}
                </span>
              </td>
              <td>
                <span class="status-chip-sm" :style="statusChipStyle(o.orderStatus)">
                  <span class="chip-dot-sm" :style="{ background: statusDotColor(o.orderStatus) }"></span>
                  {{ STATUS_LABELS[o.orderStatus] ?? o.orderStatus }}
                </span>
              </td>
              <td class="td-bold">€{{ o.total?.toFixed(2) ?? '—' }}</td>
              <td>
                <template v-if="o.courier?.user">
                  <div class="courier-cell">
                    <img v-if="o.courier.avatar?.url" :src="`http://localhost:1337${o.courier.avatar.url}`" class="courier-av-img" />
                    <div v-else class="courier-av-initials">{{ courierInitials(o.courier) }}</div>
                    <span class="td-semi">{{ o.courier.user.username ?? o.courier.user.email }}</span>
                  </div>
                </template>
                <button v-else-if="o.orderStatus === 'confirmado'" class="btn-assign" @click.stop="openAssign(o)">
                  + Atribuir
                </button>
                <span v-else class="td-muted">—</span>
              </td>
              <td class="text-right">
                <router-link :to="`/encomendas/${o.documentId}`" class="link-arrow">
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Secção 3: Histórico -->
    <section class="history-section">
      <div class="table-header">
        <div>
          <p class="section-eyebrow">ÚLTIMAS 20</p>
          <h2 class="section-title-sm">Histórico de Entregas <span class="hdr-count">{{ historyOrders.length }}</span></h2>
        </div>
      </div>
      <div class="history-list">
        <div v-if="historyOrders.length === 0" class="empty-history">
          Sem histórico disponível.
        </div>
        <template v-else>
          <div class="history-col-hdr">
            <span>Pedido</span>
            <span>Loja</span>
            <span>Cliente</span>
            <span>Estado</span>
            <span>Atualizado</span>
            <span></span>
          </div>
          <div
            v-for="(o, i) in historyOrders"
            :key="o.id"
            class="history-row"
            :class="{ 'history-row--last': i === historyOrders.length - 1 }"
            :style="{ borderLeftColor: statusDotColor(o.orderStatus) }"
          >
            <span class="h-num">
              #{{ o.orderNumber }}
              <span v-if="o.isExchange" class="badge-exchange">TROCA</span>
            </span>
            <span class="h-store">{{ o.store?.name ?? '—' }}</span>
            <span class="h-client">{{ o.user?.username ?? o.user?.email ?? '—' }}</span>
            <span class="status-chip-sm" :style="statusChipStyle(o.orderStatus)">
              <span class="chip-dot-sm" :style="{ background: statusDotColor(o.orderStatus) }"></span>
              {{ STATUS_LABELS[o.orderStatus] ?? o.orderStatus }}
            </span>
            <span class="h-date">{{ formatDate(o.updatedAt) }}</span>
            <router-link :to="`/encomendas/${o.documentId}`" class="link-arrow">
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            </router-link>
          </div>
        </template>
      </div>
    </section>

    <!-- Modal: Atribuir Estafeta -->
    <div v-if="assignModal" class="assign-overlay" @click.self="closeAssign">
      <div class="assign-panel">
        <div class="assign-panel-header">
          <span class="assign-panel-title">Atribuir Estafeta — #{{ assignModal.orderNumber }}</span>
          <button class="assign-close" @click="closeAssign">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="assign-list">
          <div v-if="couriers.length === 0" class="assign-empty">Nenhum estafeta encontrado.</div>
          <button v-for="c in sortedCouriers" :key="c.documentId"
            class="assign-courier-btn"
            :class="{
              'assign-courier-btn--selected': assigningCourierId === c.documentId,
              'assign-courier-btn--disabled': c.courierStatus !== 'disponivel'
            }"
            :disabled="c.courierStatus !== 'disponivel'"
            @click="assigningCourierId = c.documentId">
            <div class="assign-av-wrap">
              <img v-if="c.avatar?.url" :src="`http://localhost:1337${c.avatar.url}`" class="assign-av-img" :style="{ opacity: c.courierStatus !== 'disponivel' ? 0.4 : 1 }" />
              <div v-else class="assign-av-initials" :style="{ opacity: c.courierStatus !== 'disponivel' ? 0.4 : 1 }">{{ courierInitials(c) }}</div>
              <div class="assign-status-dot" :class="`assign-status-dot--${c.courierStatus}`"></div>
            </div>
            <div class="assign-courier-info">
              <span class="assign-courier-name" :style="{ color: c.courierStatus !== 'disponivel' ? '#9ca3af' : '#111' }">{{ c.user?.username ?? c.user?.email }}</span>
              <span class="assign-courier-status" :class="`assign-courier-status--${c.courierStatus}`">{{ { disponivel: 'Disponível', ocupado: 'Ocupado', offline: 'Offline' }[c.courierStatus] ?? c.courierStatus }}</span>
            </div>
            <svg v-if="assigningCourierId === c.documentId" class="assign-check" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
          </button>
        </div>
        <div class="assign-actions">
          <button class="btn-assign-cancel" @click="closeAssign">Cancelar</button>
          <button class="btn-assign-confirm" :disabled="!assigningCourierId || assigning" @click="doAssign">
            {{ assigning ? 'A atribuir…' : 'Confirmar' }}
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed, watch, nextTick } from 'vue'
import { orderService, courierService } from '../services/api'
import { STATUS_LABELS, statusChipStyle, statusDotColor } from '../utils/orderStatus'

const priorityBg = {
  economica: '#D4C4AE',
  standard:  '#B89878',
  express:   '#9B7250',
  flash:     '#6B4226',
  ultra:     '#2C1A0E'
}

const priorityLabel = {
  economica: 'Económica',
  standard: 'Standard',
  express: 'Express',
  flash: 'Flash',
  ultra: 'Ultra'
}

const FALLBACK_COORDS = [38.717, -9.195]

// Cache de geocodificação para não repetir pedidos
const geocodeCache = {}

async function geocode(addressStr) {
  if (!addressStr) return null
  if (geocodeCache[addressStr]) return geocodeCache[addressStr]
  try {
    const q = encodeURIComponent(addressStr)
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1&countrycodes=pt`,
      { headers: { 'Accept-Language': 'pt' } }
    )
    const data = await res.json()
    if (data.length > 0) {
      const coords = [parseFloat(data[0].lat), parseFloat(data[0].lon)]
      geocodeCache[addressStr] = coords
      return coords
    }
  } catch {}
  return null
}

// ── State ─────────────────────────────────────────────────
const pendingOrders = ref([])
const activeOrders  = ref([])
const historyOrders = ref([])
const currentPendingIdx = ref(0)
const loadingAction = ref(false)
const pendingDistanceKm = ref(null)
const pendingEta = ref(null)

const couriers          = ref([])
const assignModal       = ref(null)
const assigningCourierId = ref(null)
const assigning         = ref(false)

const availableCouriers = computed(() =>
  couriers.value.filter(c => c.courierStatus === 'disponivel')
)

const STATUS_ORDER = { disponivel: 0, ocupado: 1, offline: 2 }
const sortedCouriers = computed(() =>
  [...couriers.value].sort((a, b) => (STATUS_ORDER[a.courierStatus] ?? 3) - (STATUS_ORDER[b.courierStatus] ?? 3))
)

function openAssign(order) {
  assignModal.value = order
  assigningCourierId.value = null
}

function closeAssign() {
  assignModal.value = null
  assigningCourierId.value = null
}

async function doAssign() {
  if (!assignModal.value || !assigningCourierId.value || assigning.value) return
  assigning.value = true
  try {
    await orderService.assignCourier(assignModal.value.documentId, assigningCourierId.value)
    closeAssign()
    await fetchAll()
  } catch (e) {
    console.error('Erro ao atribuir estafeta:', e)
  } finally {
    assigning.value = false
  }
}

const currentPending = computed(() => pendingOrders.value[currentPendingIdx.value] ?? null)

// ── Helpers ───────────────────────────────────────────────
function courierInitials(c) {
  const name = c.user?.username ?? c.user?.email ?? '?'
  return name.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?'
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  const d = new Date(dateStr)
  return d.toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' })
}

// ── Map ───────────────────────────────────────────────────
let map = null

async function renderMap(order) {
  if (!window.L || !order) return

  pendingDistanceKm.value = null
  pendingEta.value = null

  if (!map) {
    map = window.L.map('map-encomenda', { zoomControl: true, dragging: true, scrollWheelZoom: true })
      .setView(FALLBACK_COORDS, 12)
    window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)
  } else {
    map.eachLayer(layer => { if (!(layer instanceof window.L.TileLayer)) map.removeLayer(layer) })
  }

  if (!order) return

  // Geocodificar endereço da loja
  const storeAddress = order.store?.address
  const storeLatLng = (storeAddress ? await geocode(storeAddress) : null) ?? FALLBACK_COORDS

  // Coordenadas do endereço de entrega (Strapi) ou geocodificação como fallback
  const addr = order.deliveryAddress
  let homeLatLng = FALLBACK_COORDS
  if (addr?.latitude && addr?.longitude) {
    homeLatLng = [Number(addr.latitude), Number(addr.longitude)]
  } else if (addr?.address) {
    const addrStr = [addr.address, addr.city].filter(Boolean).join(', ')
    homeLatLng = (await geocode(addrStr)) ?? FALLBACK_COORDS
  }

  const makeIcon = (svgPath) => window.L.divIcon({
    className: '',
    html: `<div style="width:30px;height:30px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.25);border:2px solid #1C1510;">${svgPath}</div>`,
    iconSize: [30, 30], iconAnchor: [15, 15]
  })

  const storeIcon = makeIcon(`<svg width="13" height="13" fill="none" stroke="#1C1510" stroke-width="2" viewBox="2 1.5 20 20"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/></svg>`)
  const homeIcon  = makeIcon(`<svg width="13" height="13" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`)

  const tooltip = (label) => `<div style="background:#1C1510;color:#fff;border-radius:6px;padding:3px 8px;font-size:9px;font-weight:700;letter-spacing:1px;">${label}</div>`

  window.L.marker(storeLatLng, { icon: storeIcon }).addTo(map)
    .bindTooltip(tooltip(order.store?.name ?? 'Loja'), { permanent: true, direction: 'top', offset: [0, -18], className: 'leaflet-tooltip-clean' })
  window.L.marker(homeLatLng, { icon: homeIcon }).addTo(map)
    .bindTooltip(tooltip('Destino'), { permanent: true, direction: 'top', offset: [0, -18], className: 'leaflet-tooltip-clean' })

  // Valores do Strapi têm prioridade
  if (order.totalDistanceKm ?? order.distanceKm) pendingDistanceKm.value = order.totalDistanceKm ?? order.distanceKm
  if (order.etaMinutes) pendingEta.value = `${order.etaMinutes} min`
  else if (order.distanceMin) pendingEta.value = `${order.distanceMin} min`

  map.fitBounds([storeLatLng, homeLatLng], { padding: [30, 30] })

  try {
    const res = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${storeLatLng[1]},${storeLatLng[0]};${homeLatLng[1]},${homeLatLng[0]}?overview=full&geometries=geojson`
    )
    const data = await res.json()
    const route = data.routes[0]
    const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng])
    window.L.polyline(coords, { color: '#1C1510', weight: 3, opacity: 0.8 }).addTo(map)
    // Só usa valores OSRM se o Strapi não tiver
    if (!order.distanceKm) pendingDistanceKm.value = parseFloat((route.distance / 1000).toFixed(1))
    if (!order.etaMinutes && !order.distanceMin) pendingEta.value = `${Math.ceil(route.duration / 60)} min`
  } catch {
    window.L.polyline([storeLatLng, homeLatLng], { color: '#1C1510', weight: 3, dashArray: '6 6', opacity: 0.8 }).addTo(map)
  }
}

// ── Data fetching ─────────────────────────────────────────
async function fetchAll() {
  try {
    const [pRes, aRes, hRes] = await Promise.all([
      orderService.getPending(),
      orderService.getActive(),
      orderService.getHistory()
    ])
    pendingOrders.value = pRes.data ?? []
    activeOrders.value  = aRes.data ?? []
    historyOrders.value = hRes.data ?? []
  } catch (e) {
    console.error('Erro ao carregar encomendas:', e)
  }
}

// ── Actions ───────────────────────────────────────────────
async function acceptOrder() {
  const order = currentPending.value
  if (!order || loadingAction.value) return
  loadingAction.value = true
  try {
    await orderService.updateStatus(order.documentId, 'confirmado')
    await fetchAll()
    currentPendingIdx.value = Math.min(currentPendingIdx.value, Math.max(0, pendingOrders.value.length - 1))
  } catch (e) {
    console.error('Erro ao aceitar:', e)
  } finally {
    loadingAction.value = false
  }
}

async function rejectOrder() {
  const order = currentPending.value
  if (!order || loadingAction.value) return
  loadingAction.value = true
  try {
    await orderService.updateStatus(order.documentId, 'rejeitado')
    await fetchAll()
    currentPendingIdx.value = Math.min(currentPendingIdx.value, Math.max(0, pendingOrders.value.length - 1))
  } catch (e) {
    console.error('Erro ao rejeitar:', e)
  } finally {
    loadingAction.value = false
  }
}

// ── Lifecycle ─────────────────────────────────────────────
watch(currentPending, async (order) => {
  await nextTick()
  renderMap(order)
})

onMounted(async () => {
  const [, couriersRes] = await Promise.all([fetchAll(), courierService.getAll()])
  couriers.value = couriersRes.data ?? []
  await nextTick()
  renderMap(currentPending.value)
})

onBeforeUnmount(() => { if (map) { map.remove(); map = null } })
</script>

<style scoped>
.encomendas { display: flex; flex-direction: column; gap: 2.5rem; padding-bottom: 2.5rem; }

/* ── Page header ── */
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }

/* ── Section typography ── */
.section-eyebrow  { font-size: 0.5rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.15em; color: #9ca3af; margin-bottom: 0.25rem; }
.section-title    { font-size: 1.25rem; font-weight: 800; color: #111; margin-bottom: 0; }
.section-title-sm { font-size: 1.125rem; font-weight: 800; color: #111; display: flex; align-items: center; gap: 0.5rem; }
.section-title-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; }
.hdr-count { display: inline-flex; align-items: center; justify-content: center; min-width: 1.375rem; height: 1.375rem; background: #2D241C; color: #EACFA8; border-radius: 99px; font-size: 0.5rem; font-weight: 900; padding: 0 0.4rem; }

/* ── Navigation counter ── */
.pending-counter { font-size: 0.75rem; font-weight: 700; color: #6b7280; display: flex; align-items: center; gap: 0.4rem; }
.nav-btn { background: #f3f4f6; border: none; border-radius: 4px; width: 24px; height: 24px; font-size: 1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.nav-btn:disabled { opacity: 0.35; cursor: not-allowed; }
.nav-btn:not(:disabled):hover { background: #e5e7eb; }

/* ── Empty states ── */
.empty-pending { display: flex; align-items: center; gap: 1rem; padding: 2rem 1.75rem; background: #fff; border-radius: 1.25rem; border: 1px solid #f0ece6; }
.empty-icon { width: 2.5rem; height: 2.5rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.empty-icon--green { background: #dcfce7; color: #16a34a; }
.empty-icon--muted { background: #f3f4f6; color: #9ca3af; }
.empty-title { font-size: 0.875rem; font-weight: 800; color: #111; margin-bottom: 0.2rem; }
.empty-sub   { font-size: 0.75rem; font-weight: 500; color: #9ca3af; }
.empty-history { padding: 2.5rem; text-align: center; color: #9ca3af; font-size: 0.875rem; font-weight: 600; }
.empty-table-cell { padding: 2.5rem !important; }
.empty-table-state { display: flex; align-items: center; justify-content: center; gap: 0.75rem; color: #9ca3af; font-size: 0.875rem; font-weight: 600; }

/* ── Pending Card (two-column grid) ── */
.pending-card {
  background: #fff;
  border-radius: 1.25rem;
  border: 1px solid #f0ece6;
  border-top: 3px solid #2D241C;
  box-shadow: 0 2px 16px rgba(0,0,0,0.07);
  display: grid;
  grid-template-columns: 1fr 300px;
  overflow: hidden;
}

/* Left column */
.pending-main { padding: 1.75rem; display: flex; flex-direction: column; gap: 1.5rem; }
.pending-header-row { display: flex; align-items: center; justify-content: space-between; }
.pending-id-wrap { display: flex; align-items: center; gap: 0.75rem; }
.order-id { font-size: 1.125rem; font-weight: 900; color: #111; letter-spacing: -0.02em; }
.priority-badge { display: inline-block; color: #fff; font-size: 0.5rem; font-weight: 800; padding: 0.3rem 0.75rem; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.1em; }
.pending-date-lbl { font-size: 0.75rem; font-weight: 600; color: #9ca3af; }

/* Stat pills row */
.pending-stats-row { display: flex; gap: 0.75rem; }
.stat-pill { flex: 1; display: flex; flex-direction: column; gap: 0.2rem; background: #FDFAF6; border-radius: 0.75rem; padding: 0.75rem 1rem; border: 1px solid #f0ece6; }
.stat-label { font-size: 0.4375rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.12em; color: #9ca3af; }
.stat-value { font-size: 0.9375rem; font-weight: 800; color: #111; }

/* Route card */
.pending-route { border: 1px solid #f0ece6; border-radius: 1rem; overflow: hidden; }
.route-stop { display: flex; align-items: flex-start; gap: 1rem; padding: 1rem 1.25rem; background: #FDFCFB; }
.route-divider { height: 1px; background: #f0ece6; }
.route-icon { width: 2.25rem; height: 2.25rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.route-icon--store { background: #2D241C; color: #EACFA8; }
.route-icon--home  { background: #f0ece6; color: #4b5563; }
.route-stop-info { display: flex; flex-direction: column; gap: 0.1rem; min-width: 0; }
.route-stop-type { font-size: 0.4375rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.12em; color: #9ca3af; }
.route-stop-name { font-size: 0.875rem; font-weight: 700; color: #111; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.route-stop-addr { font-size: 0.75rem; font-weight: 500; color: #6b7280; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Right column: map + actions */
.pending-side { border-left: 1px solid #f0ece6; display: flex; flex-direction: column; min-height: 320px; }
.pending-map  { flex: 1; min-height: 220px; }
.pending-actions { display: flex; gap: 0.75rem; padding: 1rem 1.25rem; border-top: 1px solid #f0ece6; flex-shrink: 0; }
.btn-accept { flex: 1; background: #2D241C; color: #EACFA8; font-size: 0.5625rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.75rem; border-radius: 0.625rem; border: none; cursor: pointer; transition: background 0.2s; box-shadow: 0 4px 10px rgba(45,36,28,0.2); }
.btn-accept:hover:not(:disabled) { background: #111; }
.btn-reject { flex: 1; background: transparent; border: 1.5px solid #e5e7eb; color: #6b7280; font-size: 0.5625rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.75rem; border-radius: 0.625rem; cursor: pointer; transition: all 0.2s; }
.btn-reject:hover:not(:disabled) { border-color: #7C2E2E; color: #7C2E2E; }
.btn-accept:disabled, .btn-reject:disabled { opacity: 0.45; cursor: not-allowed; }

/* ── Active Table ── */
.table-section { background: #fff; border-radius: 1.25rem; box-shadow: 0 2px 12px rgba(0,0,0,0.05); border: 1px solid #f0ece6; overflow: hidden; }
.table-header  { padding: 1.5rem 1.75rem; border-bottom: 1px solid #f3f4f6; display: flex; align-items: center; justify-content: space-between; }
.table-wrap    { overflow-x: auto; }
table { width: 100%; font-size: 0.875rem; text-align: left; border-collapse: collapse; }
thead { background: #FDFCFB; border-bottom: 1px solid #f3f4f6; }
thead th { padding: 1rem 1.5rem; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #9ca3af; }
tbody tr { border-bottom: 1px solid #f9fafb; transition: background 0.15s, border-left-color 0.15s; border-left: 3px solid transparent; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: #FDFAF6; border-left-color: #2D241C; }
tbody td { padding: 1.25rem 1.5rem; }
.text-center { text-align: center; }
.text-right  { text-align: right; }
.td-bold  { font-weight: 700; color: #111; }
.td-semi  { font-weight: 600; color: #374151; }
.td-muted { color: #4b5563; }
.status-chip-sm { display: inline-flex; align-items: center; gap: 0.375rem; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.3rem 0.7rem; border-radius: 9999px; white-space: nowrap; }
.chip-dot-sm { width: 0.375rem; height: 0.375rem; border-radius: 50%; flex-shrink: 0; }
.link-map { display: flex; align-items: center; gap: 0.5rem; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #2D241C; text-decoration: none; transition: color 0.2s; }
.link-map:hover { color: #c2410c; }
.link-arrow { color: #9ca3af; display: inline-flex; padding: 0.25rem; transition: color 0.15s; text-decoration: none; }
.link-arrow:hover { color: #111; }

/* ── History ── */
.history-section { background: #fff; border-radius: 1.25rem; box-shadow: 0 2px 12px rgba(0,0,0,0.05); border: 1px solid #f0ece6; overflow: hidden; }
.history-list { display: flex; flex-direction: column; }

.history-col-hdr {
  display: grid;
  grid-template-columns: 90px 1fr 1fr auto 150px 36px;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1.75rem;
  background: #FDFCFB;
  border-bottom: 1px solid #f3f4f6;
}
.history-col-hdr > span { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #9ca3af; }

.history-row {
  display: grid;
  grid-template-columns: 90px 1fr 1fr auto 150px 36px;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.75rem;
  border-bottom: 1px solid #f9fafb;
  border-left: 3px solid transparent;
  transition: background 0.15s;
}
.history-row:hover { background: #FDFAF6; }
.history-row--last { border-bottom: none; }

.h-num    { font-size: 0.875rem; font-weight: 700; color: #111; display: flex; align-items: center; gap: 0.375rem; flex-wrap: wrap; }
.h-store  { font-size: 0.8125rem; font-weight: 600; color: #374151; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.h-client { font-size: 0.8125rem; font-weight: 500; color: #6b7280; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.h-date   { font-size: 0.75rem; font-weight: 600; color: #9ca3af; }

.badge-exchange { display: inline-block; background: #7C3AED; color: #fff; font-size: 0.5rem; font-weight: 800; padding: 2px 6px; border-radius: 99px; letter-spacing: 0.05em; }

/* ── Assign button ── */
.btn-assign { background: #2D241C; color: #EACFA8; border: none; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.4rem 0.875rem; border-radius: 0.375rem; cursor: pointer; transition: all 0.15s; white-space: nowrap; box-shadow: 0 1px 4px rgba(45,36,28,0.25); }
.btn-assign:hover { background: #111; color: #fff; }

/* ── Assign modal ── */
.assign-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); backdrop-filter: blur(3px); display: flex; align-items: center; justify-content: center; z-index: 100; }
.assign-panel { background: #fff; border-radius: 1.25rem; width: 100%; max-width: 420px; box-shadow: 0 20px 60px rgba(0,0,0,0.15); overflow: hidden; }
.assign-panel-header { display: flex; align-items: center; justify-content: space-between; padding: 1.25rem 1.5rem; border-bottom: 1px solid #f3f4f6; }
.assign-panel-title { font-size: 0.875rem; font-weight: 800; color: #111; }
.assign-close { background: #f3f4f6; border: none; border-radius: 0.5rem; padding: 0.375rem; cursor: pointer; color: #6b7280; display: flex; align-items: center; justify-content: center; transition: background 0.15s; }
.assign-close:hover { background: #e5e7eb; }
.assign-list { padding: 0.75rem; display: flex; flex-direction: column; gap: 0.375rem; max-height: 280px; overflow-y: auto; }
.assign-empty { padding: 1.5rem; text-align: center; color: #9ca3af; font-size: 0.875rem; font-weight: 600; }
.assign-courier-btn { display: flex; align-items: center; gap: 0.75rem; width: 100%; padding: 0.75rem 1rem; border-radius: 0.75rem; border: 1.5px solid transparent; background: #f9fafb; cursor: pointer; text-align: left; transition: all 0.15s; }
.assign-courier-btn:hover:not(:disabled) { background: #FDFAF6; border-color: #e5e7eb; }
.assign-courier-btn--selected { background: #FBF8F4; border-color: #2D241C; }
.assign-courier-btn--disabled { cursor: not-allowed; opacity: 0.75; }
.assign-av-wrap { position: relative; flex-shrink: 0; }
.assign-av-img { width: 2rem; height: 2rem; border-radius: 50%; object-fit: cover; border: 1px solid #e5e7eb; display: block; }
.assign-av-initials { width: 2rem; height: 2rem; border-radius: 50%; background: #2D241C; color: #EACFA8; font-size: 0.5625rem; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.assign-status-dot { position: absolute; bottom: -1px; right: -1px; width: 0.5rem; height: 0.5rem; border-radius: 50%; border: 1.5px solid #fff; }
.assign-status-dot--disponivel { background: #21895B; }
.assign-status-dot--ocupado    { background: #B02828; }
.assign-status-dot--offline    { background: #9ca3af; }
.assign-courier-info { display: flex; flex-direction: column; gap: 0.125rem; flex: 1; }
.assign-courier-name { font-size: 0.875rem; font-weight: 700; }
.assign-courier-status { font-size: 0.5rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; }
.assign-courier-status--disponivel { color: #21895B; }
.assign-courier-status--ocupado    { color: #B02828; }
.assign-courier-status--offline    { color: #9ca3af; }
.assign-check { color: #2D241C; flex-shrink: 0; }
.assign-actions { display: flex; gap: 0.75rem; justify-content: flex-end; padding: 1rem 1.5rem; border-top: 1px solid #f3f4f6; }
.btn-assign-cancel  { padding: 0.625rem 1.25rem; border: 1px solid #e5e7eb; border-radius: 0.75rem; font-size: 0.75rem; font-weight: 700; color: #6b7280; background: #fff; cursor: pointer; font-family: inherit; transition: background 0.15s; }
.btn-assign-cancel:hover  { background: #f9fafb; }
.btn-assign-confirm { padding: 0.625rem 1.5rem; background: #2D241C; color: #fff; border: none; border-radius: 0.75rem; font-size: 0.75rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: background 0.15s; }
.btn-assign-confirm:hover:not(:disabled) { background: #111; }
.btn-assign-confirm:disabled { opacity: 0.45; cursor: not-allowed; }

/* ── Courier cell ── */
.courier-cell { display: flex; align-items: center; gap: 0.625rem; }
.courier-av-img { width: 1.75rem; height: 1.75rem; border-radius: 50%; object-fit: cover; border: 1px solid #e5e7eb; flex-shrink: 0; }
.courier-av-initials { width: 1.75rem; height: 1.75rem; border-radius: 50%; background: #2D241C; color: #EACFA8; font-size: 0.5rem; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0; letter-spacing: 0.05em; }
</style>
