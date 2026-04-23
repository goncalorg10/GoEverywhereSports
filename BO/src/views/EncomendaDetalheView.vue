<template>
  <div class="detalhe flex flex-col gap-8 pb-10">
    <!-- Header -->
    <header class="flex items-center justify-between">
      <h1 class="text-[32px] font-extrabold text-[#111111] tracking-tight">Encomendas</h1>
      <div class="flex items-center">
        <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="h-10 w-auto object-contain" />
      </div>
    </header>

    <!-- Not found -->
    <div v-if="!delivery" class="flex flex-col items-center justify-center py-20 text-gray-400">
      <p class="text-lg font-bold">Encomenda não encontrada.</p>
      <router-link to="/encomendas" class="mt-4 text-sm text-[#2D241C] font-bold hover:underline">← Voltar</router-link>
    </div>

    <!-- Content Block -->
    <div v-else class="flex flex-col gap-6">

      <!-- Top Section: Map & Stepper -->
      <section class="bg-[#D8D0C5] rounded-2xl overflow-hidden shadow-sm flex flex-col">
        <!-- Card Header -->
        <div class="px-8 py-5 flex items-center justify-between">
          <h2 class="text-xl font-bold uppercase tracking-widest text-[#2D241C]">Encomenda #{{ delivery.id }}</h2>
          <div class="bg-[#2D241C] text-white px-5 py-2.5 rounded-full flex items-center gap-2 shadow-md">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span class="text-[9px] font-extrabold uppercase tracking-widest leading-none">Chegada Estimada <br><span class="text-sm">{{ realEta ?? delivery.courier.eta }}</span></span>
          </div>
        </div>

        <!-- Mapa Leaflet -->
        <div class="h-[340px] relative overflow-hidden">
          <div id="map-detalhe" class="w-full h-full z-0"></div>

          <!-- Overlay Stats Box -->
          <div class="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-6 py-5 rounded-2xl shadow-lg z-40 w-64 border border-white">
            <div class="flex flex-col gap-4">
              <div class="flex justify-between items-center border-b border-gray-100 pb-3">
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest">Distância</span>
                <span class="text-sm font-black text-[#111]">{{ realDistanceKm ?? delivery.distanceKm }} km</span>
              </div>
              <div class="flex justify-between items-center border-b border-gray-100 pb-3">
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest">Tempo Estimado</span>
                <span class="text-sm font-black text-[#111]">{{ realEta ?? delivery.courier.eta }}</span>
              </div>
              <div class="flex items-center gap-2 pt-1">
                <div class="w-2.5 h-2.5 rounded-full bg-[#2D241C] animate-pulse"></div>
                <span class="text-[10px] font-extrabold text-[#2D241C] uppercase tracking-widest">Estado: {{ delivery.status }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Stepper Area -->
        <div class="bg-white px-10 py-8 border-b border-gray-100/50">
          <div class="flex items-center justify-between w-full max-w-4xl mx-auto relative">
            <!-- Linha Base Background -->
            <div class="absolute top-5 left-0 w-full h-[3px] bg-gray-200 z-0"></div>
            <!-- Linha Progress -->
            <div class="absolute top-5 left-0 h-[3px] bg-[#2D241C] z-0 transition-all duration-1000"
                 :style="{ width: `${((delivery.step - 1) / 3) * 100}%` }"></div>

            <!-- Step 1: Pedido Confirmado -->
            <div class="flex flex-col items-center gap-3 z-10">
              <div :class="['w-10 h-10 rounded-full flex items-center justify-center shadow-md',
                delivery.step > 1 ? 'bg-[#2D241C] text-white' :
                delivery.step === 1 ? 'bg-[#2D241C] text-[#EACFA8] ring-4 ring-[#EACFA8] shadow-xl' : 'bg-gray-200 text-gray-400']">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
              </div>
              <span class="text-[9px] font-extrabold uppercase tracking-widest text-center w-24 leading-tight"
                    :class="delivery.step >= 1 ? 'text-gray-800' : 'text-gray-400'">Pedido Confirmado</span>
            </div>

            <!-- Step 2: Recolha Na Loja -->
            <div class="flex flex-col items-center gap-3 z-10">
              <div :class="['w-10 h-10 rounded-full flex items-center justify-center shadow-md',
                delivery.step > 2 ? 'bg-[#2D241C] text-white' :
                delivery.step === 2 ? 'bg-[#2D241C] text-[#EACFA8] ring-4 ring-[#EACFA8] shadow-xl' : 'bg-gray-200 text-gray-400']">
                <svg v-if="delivery.step > 2" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/></svg>
              </div>
              <span class="text-[9px] font-extrabold uppercase tracking-widest text-center w-24 leading-tight"
                    :class="delivery.step >= 2 ? 'text-gray-800' : 'text-gray-400'">Recolha Na Loja</span>
            </div>

            <!-- Step 3: A Caminho -->
            <div class="flex flex-col items-center gap-3 z-10">
              <div :class="['w-10 h-10 rounded-full flex items-center justify-center',
                delivery.step > 3 ? 'bg-[#2D241C] text-white shadow-md' :
                delivery.step === 3 ? 'bg-[#2D241C] text-[#EACFA8] ring-4 ring-[#EACFA8] shadow-xl' : 'bg-gray-200 text-gray-400']">
                <svg v-if="delivery.step > 3" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/></svg>
              </div>
              <span class="text-[9px] font-extrabold uppercase tracking-widest text-center w-24 leading-tight"
                    :class="delivery.step >= 3 ? 'text-[#111]' : 'text-gray-400'">A Caminho</span>
            </div>

            <!-- Step 4: Entregue -->
            <div class="flex flex-col items-center gap-3 z-10">
              <div :class="['w-10 h-10 rounded-full flex items-center justify-center',
                delivery.step === 4 ? 'bg-[#2D241C] text-white shadow-md' : 'bg-gray-200 text-gray-400']">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              </div>
              <span class="text-[9px] font-extrabold uppercase tracking-widest text-center w-24 leading-tight"
                    :class="delivery.step === 4 ? 'text-gray-800' : 'text-gray-400'">Entregue</span>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="px-8 py-5 flex items-center justify-between">
          <div>
            <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-0.5">Prioridade</span>
            <span class="text-sm font-black text-[#111]">{{ delivery.priority }}</span>
          </div>

          <div class="flex items-center gap-3">
             <div class="w-10 h-10 rounded-full bg-[#2D241C] overflow-hidden border-2 border-white shadow-sm flex items-center justify-center text-[#EACFA8] font-black text-sm">
               {{ delivery.courier.initials }}
             </div>
             <div class="flex flex-col">
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-0.5">Estafeta</span>
                <span class="text-sm font-black text-[#111]">{{ delivery.courier.name.split(' ')[0] }} · {{ delivery.courier.rating }} <span class="text-[#2D241C] text-xs">★</span></span>
             </div>
          </div>

          <div :class="['px-3.5 py-1.5 rounded-full flex items-center gap-2 border',
            delivery.status === 'Em Trânsito' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-[#EBE5DB] text-[#2D241C] border-[#DFD8CC]']">
            <div class="w-2 h-2 rounded-full bg-current"></div>
            <span class="text-[9px] font-extrabold uppercase tracking-widest">{{ delivery.status }}</span>
          </div>
        </div>
      </section>

      <!-- Bottom Columns -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        <!-- Left Column -->
        <div class="col-span-1 lg:col-span-5 flex flex-col gap-6">
          <!-- Detalhes Cliente -->
          <div class="bg-[#DFD8CE] p-6 rounded-2xl flex flex-col justify-between">
            <h3 class="text-[10px] font-extrabold text-gray-800 uppercase tracking-widest mb-4">Detalhes do Cliente</h3>
            <div class="mb-4">
               <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-0.5">Nome</span>
               <span class="text-sm font-black text-[#111]">{{ delivery.client.name }}</span>
            </div>
            <div>
               <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-0.5">Contacto</span>
               <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                 <span class="text-sm font-black text-[#111]">{{ delivery.client.phone }}</span>
                 <span class="text-gray-400 hidden sm:block">•</span>
                 <span class="text-sm font-bold text-gray-700">{{ delivery.client.email }}</span>
               </div>
            </div>
          </div>

          <!-- Pontos Críticos -->
          <div class="bg-[#DFD8CE] p-6 rounded-2xl flex flex-col justify-between">
            <h3 class="text-[10px] font-extrabold text-gray-800 uppercase tracking-widest mb-5">Pontos Críticos</h3>
            <div class="relative flex flex-col gap-6">
              <div class="absolute top-[20px] left-[15px] w-0.5 h-[calc(100%-40px)] bg-gray-400 opacity-30"></div>

              <div class="flex items-start gap-4 relative z-10">
                <div class="w-8 h-8 rounded-full bg-[#D1E6D3] text-[#21895B] flex items-center justify-center flex-shrink-0 border border-white mt-0.5">
                  <div class="w-2.5 h-2.5 bg-[#21895B] rounded-full"></div>
                </div>
                <div>
                   <span class="text-xs font-black text-[#111]">Recolha: {{ delivery.store.name }}</span>
                   <p class="text-[11px] font-medium text-gray-600 mt-1">{{ delivery.store.address }}</p>
                </div>
              </div>

              <div class="flex items-start gap-4 relative z-10">
                <div class="w-8 h-8 rounded-full bg-[#EBD0D0] text-[#B02828] flex items-center justify-center flex-shrink-0 border border-white mt-0.5">
                  <div class="w-2.5 h-2.5 bg-[#B02828] rounded-full"></div>
                </div>
                <div>
                   <span class="text-xs font-black text-[#111]">Entrega</span>
                   <p class="text-[11px] font-medium text-gray-600 mt-1">{{ delivery.dest.address }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Resumo -->
        <div class="col-span-1 lg:col-span-7">
          <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full">
            <h2 class="text-xl font-bold text-[#111] mb-6">Resumo do pedido</h2>

            <div class="flex items-center gap-5 border-b border-gray-100 pb-6 mb-6">
              <div class="w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
                 <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 12l-4-4-6 6-3-3-4 4"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 17h18a1 1 0 001-1v-1H2v1a1 1 0 001 1z"/></svg>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-black text-[#111] mb-1">Artigo desportivo</h3>
                <span class="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest block mb-2">Loja: {{ delivery.store.name }}</span>
                <span class="text-lg font-black text-[#111]">{{ delivery.subtotal }}</span>
              </div>
            </div>

            <div class="flex flex-col gap-4 mb-6 pb-6 border-b border-gray-100">
              <div class="flex justify-between items-center">
                <span class="text-sm font-medium text-gray-600">Subtotal produto</span>
                <span class="text-sm font-black text-[#111]">{{ delivery.subtotal }}</span>
              </div>

              <div class="mt-2">
                <span class="text-[9px] font-extrabold text-gray-800 uppercase tracking-widest block mb-3">Detalhes da Entrega ({{ delivery.priority }})</span>
                <div class="flex flex-col gap-2">
                  <div class="flex justify-between items-center">
                    <span class="text-xs font-medium text-gray-500">Distância:</span>
                    <span class="text-xs font-bold text-[#111]">{{ realDistanceKm ?? delivery.distanceKm }} km</span>
                  </div>
                  <div class="flex justify-between items-center">
                    <span class="text-xs font-medium text-gray-500">Custo de entrega:</span>
                    <span class="text-xs font-bold text-[#111]">{{ delivery.deliveryCost }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-auto flex flex-col gap-5">
              <div class="flex justify-between items-center mt-2">
                <span class="text-xs font-extrabold text-[#111] uppercase tracking-widest">Total Entrega</span>
                <span class="text-sm font-black text-[#111]">{{ delivery.deliveryCost }}</span>
              </div>
              <div class="flex justify-between items-end border-t border-gray-100 pt-5">
                <span class="text-xl font-black text-[#111]">TOTAL</span>
                <span class="text-4xl font-extrabold tracking-tighter text-[#111]">{{ delivery.total }}</span>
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

async function fetchRoute(from, to) {
  try {
    const res   = await fetch(`https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson`)
    const data  = await res.json()
    const r     = data.routes[0]
    return {
      coords:   r.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distance: r.distance,
      duration: r.duration,
    }
  } catch { return { coords: [from, to], distance: 0, duration: 0 } }
}

onMounted(async () => {
  if (!delivery.value) return

  const d = delivery.value
  const storeLatLng   = [d.store.lat,   d.store.lng]
  const courierLatLng = [d.courier.lat, d.courier.lng]
  const homeLatLng    = [d.dest.lat,    d.dest.lng]

  const centerLat = (storeLatLng[0] + homeLatLng[0]) / 2
  const centerLng = (storeLatLng[1] + homeLatLng[1]) / 2

  map = window.L.map('map-detalhe', { zoomControl: false }).setView([centerLat, centerLng], 13)

  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
    attribution: '© CartoDB'
  }).addTo(map)

  // Loja
  window.L.marker(storeLatLng, { icon: window.L.divIcon({
    className: '',
    html: `<div style="width:36px;height:36px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.25);border:3px solid #1C1510;">
             <svg width="16" height="16" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
               <path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/>
             </svg>
           </div>`,
    iconSize: [36, 36], iconAnchor: [18, 18]
  })}).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;letter-spacing:1px;">${d.store.name}</div>`,
      { permanent: true, direction: 'bottom', offset: [0, 10], className: 'leaflet-tooltip-clean' })

  // Estafeta
  window.L.marker(courierLatLng, { icon: window.L.divIcon({
    className: '',
    html: `<div style="width:44px;height:44px;background:#1C1510;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.4);border:3px solid #fff;">
             <svg width="18" height="18" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24">
               <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
               <path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/>
             </svg>
           </div>`,
    iconSize: [44, 44], iconAnchor: [22, 22]
  })}).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;letter-spacing:1px;">${d.courier.name} · ${d.status}</div>`,
      { permanent: true, direction: 'top', offset: [0, -26], className: 'leaflet-tooltip-clean' })

  // Destino
  window.L.marker(homeLatLng, { icon: window.L.divIcon({
    className: '',
    html: `<div style="width:36px;height:36px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.25);border:3px solid #1C1510;">
             <svg width="16" height="16" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
             </svg>
           </div>`,
    iconSize: [36, 36], iconAnchor: [18, 18]
  })}).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;letter-spacing:1px;">Destino</div>`,
      { permanent: true, direction: 'bottom', offset: [0, 10], className: 'leaflet-tooltip-clean' })

  let r1, r2

  if (d.status === 'Em Trânsito') {
    // loja → estafeta (feito, beige) + estafeta → destino (falta, castanho)
    ;[r1, r2] = await Promise.all([
      fetchRoute(storeLatLng, courierLatLng),
      fetchRoute(courierLatLng, homeLatLng),
    ])
    window.L.polyline(r1.coords, { color: '#9C7F59', weight: 4, opacity: 0.6 }).addTo(map)
    window.L.polyline(r2.coords, { color: '#1C1510', weight: 4, opacity: 0.9 }).addTo(map)
    realDistanceKm.value = parseFloat(((r1.distance + r2.distance) / 1000).toFixed(1))
    realEta.value        = `${Math.ceil(r2.duration / 60)} min`
  } else {
    // Em Recolha: estafeta → loja (falta, castanho) + loja → destino (planeado, beige)
    ;[r1, r2] = await Promise.all([
      fetchRoute(courierLatLng, storeLatLng),
      fetchRoute(storeLatLng, homeLatLng),
    ])
    window.L.polyline(r1.coords, { color: '#1C1510', weight: 4, opacity: 0.9 }).addTo(map)
    window.L.polyline(r2.coords, { color: '#9C7F59', weight: 4, opacity: 0.6 }).addTo(map)
    realDistanceKm.value = parseFloat(((r1.distance + r2.distance) / 1000).toFixed(1))
    realEta.value        = `${Math.ceil((r1.duration + r2.duration) / 60)} min`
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
</style>
