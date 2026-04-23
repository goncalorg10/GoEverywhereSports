<template>
  <div class="encomendas flex flex-col gap-10 pb-10">
    <!-- Header -->
    <header class="flex items-center justify-between">
      <h1 class="text-[32px] font-extrabold text-[#111111] tracking-tight">Encomendas</h1>
      <div class="flex items-center">
        <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="h-10 w-auto object-contain" />
      </div>
    </header>

    <!-- Secção 1: Encomendas Pendentes de Validação -->
    <section>
      <h2 class="text-xl font-bold text-[#111] mb-5">Encomendas Pendentes de Validação</h2>
      
      <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col xl:flex-row gap-6 items-stretch">
        <!-- Dados da Encomenda -->
        <div class="flex-1 flex flex-col gap-8 justify-between">
          
          <!-- Top row (ID & Stats) -->
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-4">
              <span class="text-[10px] font-extrabold text-gray-900 uppercase tracking-widest">ID: #GE-98821</span>
              <span class="bg-[#111] text-white text-[9px] font-bold px-3 py-1 rounded-md uppercase tracking-widest shadow-sm">Ultra</span>
            </div>
            
            <div class="flex items-center gap-12">
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Distância</span>
                <span class="text-sm font-bold text-[#111]">{{ pendingDistanceKm ?? '...' }} km</span>
              </div>
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Tempo</span>
                <span class="text-sm font-bold text-[#111]">{{ pendingEta ?? '...' }}</span>
              </div>
            </div>
            
            <div class="text-right">
              <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Data/Hora</span>
              <span class="text-sm font-bold text-[#111]">Hoje, 14:12</span>
            </div>
          </div>

          <!-- Bottom row (Addresses & Client) -->
          <div class="grid grid-cols-2 gap-8">
            <div class="flex flex-col gap-6">
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Loja de Recolha</span>
                <span class="text-sm font-bold text-[#111]">Decathlon</span>
              </div>
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Cliente</span>
                <span class="text-sm font-bold text-[#111]">Ricardo Silva</span>
                <span class="text-xs text-gray-400 block mt-0.5 font-medium">ricardo.s@email.com</span>
              </div>
            </div>
            <div class="flex flex-col gap-6">
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Endereço de Partida</span>
                <span class="text-sm font-medium text-gray-800">Av. da Liberdade 45, Lisboa</span>
              </div>
              <div>
                <span class="text-[9px] font-extrabold text-gray-500 uppercase tracking-widest block mb-1">Endereço de Chegada</span>
                <span class="text-sm font-medium text-gray-800">Rua das Flores 123, Lisboa</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Mapa Leaflet -->
        <div id="map-encomenda" class="w-full xl:w-[320px] h-[180px] rounded-xl border border-gray-100 overflow-hidden flex-shrink-0 z-0"></div>

        <!-- Botões de Ação -->
        <div class="flex flex-row xl:flex-col gap-3 justify-center xl:border-l xl:border-gray-100 xl:pl-6 flex-shrink-0">
          <button class="bg-[#2D241C] hover:bg-[#111] text-white text-[10px] font-extrabold uppercase tracking-widest px-8 py-3.5 rounded-lg transition-colors shadow-md w-full">
            Aceitar
          </button>
          <button class="bg-white border border-[#2D241C] hover:bg-gray-50 text-[#2D241C] text-[10px] font-extrabold uppercase tracking-widest px-8 py-3.5 rounded-lg transition-colors w-full">
            Rejeitar
          </button>
        </div>
      </div>
    </section>

    <!-- Secção 2: Entregas em Curso -->
    <section class="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
      <div class="p-6 border-b border-gray-100 flex items-center justify-between">
        <h2 class="text-xl font-bold text-[#111]">Entregas em Curso</h2>
        <router-link to="/monitorizacao" class="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-[#2D241C] hover:text-orange-700 transition-colors">
          <span>Ver Mapa</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
        </router-link>
      </div>
      
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-[9px] text-gray-400 uppercase font-extrabold tracking-widest bg-[#FDFCFB] border-b border-gray-100">
            <tr>
              <th scope="col" class="px-6 py-4 text-center">ID do Pedido</th>
              <th scope="col" class="px-6 py-4">Cliente</th>
              <th scope="col" class="px-6 py-4">Loja</th>
              <th scope="col" class="px-6 py-4 text-center">Prioridade</th>
              <th scope="col" class="px-6 py-4">Estado</th>
              <th scope="col" class="px-6 py-4">Valor</th>
              <th scope="col" class="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(d, i) in deliveries" :key="d.id"
                :class="['hover:bg-gray-50/50 transition-colors', i < deliveries.length - 1 ? 'border-b border-gray-50' : '']">
              <td class="px-6 py-5 font-bold text-[#111] text-center">#{{ d.id }}</td>
              <td class="px-6 py-5 font-semibold text-gray-700">{{ d.client.name }}</td>
              <td class="px-6 py-5 text-gray-600">{{ d.store.name.split(' ')[0] }}</td>
              <td class="px-6 py-5 text-center">
                <span :style="{ background: priorityBg[d.priority] }" class="text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">{{ d.priority }}</span>
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2">
                  <div :class="['w-1.5 h-1.5 rounded-full', d.status === 'Em Trânsito' ? 'bg-blue-600' : 'bg-orange-600']"></div>
                  <span :class="['font-extrabold text-[10px] uppercase tracking-widest', d.status === 'Em Trânsito' ? 'text-blue-600' : 'text-orange-600']">{{ d.status }}</span>
                </div>
              </td>
              <td class="px-6 py-5 font-bold text-[#111]">{{ d.value }}</td>
              <td class="px-6 py-5 text-right w-10">
                <router-link :to="`/encomendas/${d.id}`" class="text-gray-400 hover:text-[#111] inline-block p-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Secção 3: Histórico de Entregas -->
    <section class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-[#111]">Histórico de Entregas</h2>
        <router-link to="/encomendas?status=history" class="text-[10px] font-extrabold uppercase tracking-widest text-[#2D241C] hover:underline">
          Ver Tudo
        </router-link>
      </div>

      <div class="flex flex-col gap-0 border border-gray-100 rounded-lg overflow-hidden">
        <!-- Item 1 -->
        <div class="flex items-center justify-between p-5 border-b border-gray-100 hover:bg-gray-50 transition-colors">
          <div class="flex items-center gap-8 w-1/2">
            <span class="font-bold text-[#111]">#GE-93325</span>
            <div>
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-0.5">Loja</span>
              <span class="text-sm font-medium text-gray-700">JD Sports</span>
            </div>
          </div>
          <div class="flex items-center justify-end gap-10 w-1/2">
            <div class="text-right">
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-0.5">Finalizado em</span>
              <span class="text-sm font-medium text-gray-700">Hoje, 14:45</span>
            </div>
            <span class="bg-[#E4F4EC] text-[#21895B] text-[9px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest">Concluído</span>
            <router-link to="/encomendas/GE-93325" class="text-gray-400 hover:text-[#111] p-1 ml-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </router-link>
          </div>
        </div>

        <!-- Item 2 -->
        <div class="flex items-center justify-between p-5 hover:bg-gray-50 transition-colors">
          <div class="flex items-center gap-8 w-1/2">
            <span class="font-bold text-[#111]">#GE-93444</span>
            <div>
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-0.5">Loja</span>
              <span class="text-sm font-medium text-gray-700">Decathlon</span>
            </div>
          </div>
          <div class="flex items-center justify-end gap-10 w-1/2">
            <div class="text-right">
              <span class="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block mb-0.5">Finalizado em</span>
              <span class="text-sm font-medium text-gray-700">Hoje, 13:20</span>
            </div>
            <span class="bg-[#E4F4EC] text-[#21895B] text-[9px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest">Concluído</span>
            <router-link to="/encomendas/GE-93444" class="text-gray-400 hover:text-[#111] p-1 ml-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </router-link>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { deliveries, priorityBg } from '../data/deliveries.js'

let map = null

const storeLatLng = [38.7349, -9.1817]
const homeLatLng  = [38.6978, -9.2057]

const pendingDistanceKm = ref(null)
const pendingEta        = ref(null)

onMounted(async () => {
  map = window.L.map('map-encomenda', { zoomControl: false, dragging: false, scrollWheelZoom: false })
    .setView([38.717, -9.195], 12)

  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
    attribution: '© CartoDB'
  }).addTo(map)

  const storeIcon = window.L.divIcon({
    className: '',
    html: `<div style="width:30px;height:30px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.25);border:2px solid #1C1510;">
             <svg width="13" height="13" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
               <path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/>
             </svg>
           </div>`,
    iconSize: [30, 30], iconAnchor: [15, 15]
  })

  const homeIcon = window.L.divIcon({
    className: '',
    html: `<div style="width:30px;height:30px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.25);border:2px solid #1C1510;">
             <svg width="13" height="13" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
             </svg>
           </div>`,
    iconSize: [30, 30], iconAnchor: [15, 15]
  })

  window.L.marker(storeLatLng, { icon: storeIcon }).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:6px;padding:3px 8px;font-size:9px;font-weight:700;letter-spacing:1px;">Decathlon</div>`,
      { permanent: true, direction: 'top', offset: [0, -18], className: 'leaflet-tooltip-clean' })

  window.L.marker(homeLatLng, { icon: homeIcon }).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:6px;padding:3px 8px;font-size:9px;font-weight:700;letter-spacing:1px;">Destino</div>`,
      { permanent: true, direction: 'top', offset: [0, -18], className: 'leaflet-tooltip-clean' })

  try {
    const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${storeLatLng[1]},${storeLatLng[0]};${homeLatLng[1]},${homeLatLng[0]}?overview=full&geometries=geojson`)
    const data = await res.json()
    const route = data.routes[0]
    const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng])
    window.L.polyline(coords, { color: '#1C1510', weight: 3, opacity: 0.8 }).addTo(map)
    pendingDistanceKm.value = parseFloat((route.distance / 1000).toFixed(1))
    pendingEta.value = `${Math.ceil(route.duration / 60)} min`
  } catch {
    window.L.polyline([storeLatLng, homeLatLng], { color: '#1C1510', weight: 3, dashArray: '6 6', opacity: 0.8 }).addTo(map)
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
