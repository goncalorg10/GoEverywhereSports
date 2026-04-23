<template>
  <div class="absolute inset-0 z-0 overflow-hidden font-sans">

    <!-- Mapa Leaflet -->
    <div id="map-monitorizacao" class="absolute inset-0 w-full h-full z-0"></div>

    <!-- Top Floating Actions -->
    <div class="absolute top-6 left-6 z-40 flex flex-wrap gap-4">
      <div class="bg-white/95 backdrop-blur-md rounded-xl shadow-lg flex items-center px-4 py-2.5 w-80 border border-gray-100">
        <svg class="w-4 h-4 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
        <input type="text" placeholder="Procurar estafeta..." class="bg-transparent border-none outline-none text-sm font-medium w-full text-gray-700 placeholder-gray-400">
      </div>

      <div class="bg-white/95 backdrop-blur-md rounded-xl shadow-lg p-1 flex items-center border border-gray-100">
        <button
          v-for="f in ['Todos', 'Em Trânsito', 'Em Recolha']" :key="f"
          @click="activeFilter = f"
          :class="['text-[11px] font-extrabold uppercase tracking-widest px-5 py-2.5 rounded-lg transition-colors',
            activeFilter === f ? 'bg-[#2D241C] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100/50']">
          {{ f }}
        </button>
      </div>
    </div>

    <!-- Card de Detalhe de Estafeta -->
    <Transition name="panel-pop">
      <div v-if="selected" :key="selected.id"
           class="absolute top-28 left-6 z-40 w-[340px] bg-[#2D241C] border border-[#3D352D] rounded-3xl p-7 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        <div class="flex justify-between items-start mb-3">
          <div>
            <span class="text-[9px] font-extrabold text-[#EACFA8] uppercase tracking-widest block mb-1">#{{ selected.id }}</span>
            <h2 class="text-white font-black text-xl tracking-wide">{{ selected.courier.name }}</h2>
          </div>
          <div class="w-12 h-12 bg-[#3D352D] rounded-full border-2 border-[#EACFA8] flex items-center justify-center text-[#EACFA8] font-black text-sm shadow-lg">
            {{ selected.courier.initials }}
          </div>
        </div>

        <div class="mb-6">
          <span :class="['inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full',
            selected.status === 'Em Trânsito' ? 'bg-blue-900/40 text-blue-300' : 'bg-orange-900/40 text-orange-300']">
            <div class="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></div>
            {{ selected.status }}
          </span>
        </div>

        <div class="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
          <div>
            <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-1">Distância Total</span>
            <span class="text-white font-bold text-sm">{{ deliveryStats[selected.id]?.distanceKm ?? '...' }} km</span>
          </div>
          <div>
            <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-1">Restante</span>
            <span class="text-white font-bold text-sm">{{ deliveryStats[selected.id]?.remaining ?? '...' }} km</span>
          </div>
          <div>
            <span class="text-[9px] font-extrabold text-[#EACFA8] uppercase tracking-widest block mb-1">ETA Estimado</span>
            <span class="text-white font-bold text-sm">{{ deliveryStats[selected.id]?.eta ?? '...' }}</span>
          </div>
          <div>
            <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-1">Loja</span>
            <span class="text-white font-bold text-sm truncate block">{{ selected.store.name.split(' ')[0] }}</span>
          </div>
        </div>

        <div class="flex gap-3">
          <button class="flex-1 bg-[#EBE5DB] hover:bg-white text-[#2D241C] text-[10px] font-extrabold uppercase tracking-widest py-3 rounded-xl shadow-lg border border-[#F5F3EF] flex items-center justify-center gap-2 transition-colors">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
            Contactar
          </button>
          <router-link :to="`/encomendas/${selected.id}`"
            class="flex-1 bg-[#3D352D] hover:bg-[#4D453D] text-white text-[10px] font-extrabold uppercase tracking-widest py-3 rounded-xl flex items-center justify-center gap-2 transition-colors border border-[#4D453D]">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            Detalhes
          </router-link>
        </div>
      </div>
    </Transition>

    <!-- Map Controls -->
    <div class="absolute bottom-10 right-10 z-40 flex flex-col gap-3">
      <div class="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg flex flex-col overflow-hidden border border-gray-100">
        <button @click="map && map.zoomIn()" class="p-3.5 text-gray-800 hover:bg-gray-50 border-b border-gray-100 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"/></svg>
        </button>
        <button @click="map && map.zoomOut()" class="p-3.5 text-gray-800 hover:bg-gray-50 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M20 12H4"/></svg>
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, reactive, watch } from 'vue'
import { deliveries, availableCouriers } from '../data/deliveries.js'

let map = null
const selected       = ref(deliveries[0])
const activeFilter   = ref('Todos')
const deliveryLayers = {}
const deliveryStats  = reactive({}) // { id: { distanceKm, remaining, eta } } — valores reais do OSRM

async function fetchRoute(from, to) {
  try {
    const res  = await fetch(`https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`)
    const data = await res.json()
    const route = data.routes[0]
    return {
      coords:   route.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distance: route.distance, // metros
      duration: route.duration, // segundos
    }
  } catch {
    return { coords: [[from.lat, from.lng], [to.lat, to.lng]], distance: 0, duration: 0 }
  }
}

watch(activeFilter, (newFilter) => {
  if (!map) return
  for (const d of deliveries) {
    const layers  = deliveryLayers[d.id] || []
    const visible = newFilter === 'Todos' || d.status === newFilter
    layers.forEach(layer => {
      try { visible ? map.addLayer(layer) : map.removeLayer(layer) } catch {}
    })
  }
  // Se o selecionado ficou invisível, seleciona o primeiro visível
  if (newFilter !== 'Todos' && selected.value?.status !== newFilter) {
    selected.value = deliveries.find(d => d.status === newFilter) ?? selected.value
  }
})

onMounted(async () => {
  map = window.L.map('map-monitorizacao', { zoomControl: false }).setView([38.726, -9.145], 12)

  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
    attribution: '© CartoDB'
  }).addTo(map)

  // Estafetas disponíveis (não rastreados pelo filtro)
  availableCouriers.forEach(c => {
    window.L.marker([c.lat, c.lng], { icon: window.L.divIcon({
      className: '',
      html: `<div style="width:38px;height:38px;background:#EBE5DB;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:3px solid #1C1510;">
               <svg width="15" height="15" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24">
                 <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
                 <path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/>
               </svg>
             </div>`,
      iconSize: [38, 38], iconAnchor: [19, 19]
    })}).addTo(map)
      .bindTooltip(`<div style="background:#EBE5DB;color:#1C1510;border-radius:10px;padding:6px 11px;font-size:10px;font-weight:700;white-space:nowrap;border:1px solid #1C1510;">${c.name} · <span style="color:#9C7F59;">Disponível</span></div>`,
        { permanent: true, direction: 'top', offset: [0, -22], className: 'leaflet-tooltip-clean' })
  })

  // Entregas em curso
  for (const d of deliveries) {
    deliveryLayers[d.id] = []

    const selectDelivery = () => { selected.value = d }

    // Marcador estafeta
    const courierMarker = window.L.marker([d.courier.lat, d.courier.lng], { icon: window.L.divIcon({
      className: '',
      html: `<div style="width:44px;height:44px;background:#1C1510;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.4);border:3px solid #fff;cursor:pointer;">
               <svg width="18" height="18" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24">
                 <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
                 <path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/>
               </svg>
             </div>`,
      iconSize: [44, 44], iconAnchor: [22, 22]
    })}).addTo(map)
      .on('click', selectDelivery)
      .bindTooltip(
        `<div style="background:#1C1510;color:#fff;border-radius:10px;padding:8px 14px;font-size:11px;font-weight:700;display:flex;align-items:center;gap:8px;white-space:nowrap;border:1px solid #3D352D;cursor:pointer;">
           <span>${d.courier.name}</span>
           <span style="color:#EACFA8;">${d.status} · ${d.courier.eta}</span>
         </div>`,
        { permanent: true, direction: 'top', offset: [0, -26], className: 'leaflet-tooltip-clean' }
      )

    // Tooltip também clicável
    requestAnimationFrame(() => {
      const el = courierMarker.getTooltip()?.getElement()
      if (el) el.addEventListener('click', selectDelivery)
    })

    deliveryLayers[d.id].push(courierMarker)

    // Marcador loja
    const storeMarker = window.L.marker([d.store.lat, d.store.lng], { icon: window.L.divIcon({
      className: '',
      html: `<div style="width:34px;height:34px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2px solid #1C1510;">
               <svg width="14" height="14" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24">
                 <path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                 <path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/>
               </svg>
             </div>`,
      iconSize: [34, 34], iconAnchor: [17, 17]
    })}).addTo(map)
      .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;letter-spacing:1px;">${d.store.name}</div>`,
        { permanent: true, direction: 'bottom', offset: [0, 10], className: 'leaflet-tooltip-clean' })
    deliveryLayers[d.id].push(storeMarker)

    // Marcador destino
    const destMarker = window.L.marker([d.dest.lat, d.dest.lng], { icon: window.L.divIcon({
      className: '',
      html: `<div style="width:32px;height:32px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2px solid #1C1510;">
               <svg width="13" height="13" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24">
                 <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
               </svg>
             </div>`,
      iconSize: [32, 32], iconAnchor: [16, 16]
    })}).addTo(map)
    deliveryLayers[d.id].push(destMarker)

    // Rotas OSRM — cores baseadas no estado
    let r1, r2, color1, opacity1, color2, opacity2

    if (d.status === 'Em Trânsito') {
      // r1: loja → estafeta (percurso já feito, beige)
      // r2: estafeta → destino (ainda falta, castanho)
      ;[r1, r2] = await Promise.all([
        fetchRoute(d.store,   d.courier),
        fetchRoute(d.courier, d.dest),
      ])
      color1 = '#9C7F59'; opacity1 = 0.45
      color2 = '#1C1510'; opacity2 = 0.9
      deliveryStats[d.id] = {
        distanceKm: parseFloat(((r1.distance + r2.distance) / 1000).toFixed(1)),
        remaining:  parseFloat((r2.distance / 1000).toFixed(1)),
        eta:        `${Math.ceil(r2.duration / 60)} min`,
      }
    } else {
      // r1: estafeta → loja (ainda falta, castanho)
      // r2: loja → destino (planeado, beige)
      ;[r1, r2] = await Promise.all([
        fetchRoute(d.courier, d.store),
        fetchRoute(d.store,   d.dest),
      ])
      color1 = '#1C1510'; opacity1 = 0.9
      color2 = '#9C7F59'; opacity2 = 0.45
      deliveryStats[d.id] = {
        distanceKm: parseFloat(((r1.distance + r2.distance) / 1000).toFixed(1)),
        remaining:  parseFloat(((r1.distance + r2.distance) / 1000).toFixed(1)),
        eta:        `${Math.ceil((r1.duration + r2.duration) / 60)} min`,
      }
    }

    const poly1 = window.L.polyline(r1.coords, { color: color1, weight: 3, opacity: opacity1 }).addTo(map)
    const poly2 = window.L.polyline(r2.coords, { color: color2, weight: 3, opacity: opacity2 }).addTo(map)
    deliveryLayers[d.id].push(poly1, poly2)
  }
})

onUnmounted(() => {
  if (map) { map.remove(); map = null }
})
</script>

<style>
.leaflet-tooltip-clean {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  padding: 0 !important;
}
.leaflet-tooltip-clean::before { display: none !important; }

/* Animação do painel lateral ao trocar estafeta */
.panel-pop-enter-active { transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1); }
.panel-pop-leave-active { transition: all 0.14s ease; }
.panel-pop-enter-from   { opacity: 0; transform: translateY(14px) scale(0.96); }
.panel-pop-leave-to     { opacity: 0; transform: translateY(-6px) scale(0.97); }
</style>
