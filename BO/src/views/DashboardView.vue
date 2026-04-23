<template>
  <div class="dashboard flex flex-col gap-8 pb-10">
    <!-- Header -->
    <header class="flex items-center justify-between">
      <h1 class="text-[32px] font-extrabold text-[#111111] tracking-tight">Visão Geral</h1>
      <div class="flex items-center">
        <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="h-10 w-auto object-contain" />
      </div>
    </header>

    <!-- Secção 1: KPI Cards -->
    <section class="grid grid-cols-6 gap-4">
      <!-- Card 1 -->
      <div class="col-span-1 bg-[#F4DEC5] rounded-xl p-5 shadow-sm flex flex-col justify-between border border-[#EACFA8]">
        <h3 class="text-[10px] font-bold text-gray-800 uppercase tracking-wider mb-2">Total Encomendas</h3>
        <p class="text-3xl font-bold text-[#222]">1.248</p>
      </div>
      <!-- Card 2 -->
      <div class="col-span-1 bg-white rounded-xl p-5 shadow-sm flex flex-col justify-between border border-gray-100">
        <h3 class="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Pendentes Validação</h3>
        <div class="flex items-center gap-3">
          <p class="text-3xl font-bold text-[#222]">24</p>
          <span class="bg-orange-100 text-orange-800 text-[9px] font-bold px-2 py-1 rounded tracking-wider">ATENÇÃO!</span>
        </div>
      </div>
      <!-- Card 3 -->
      <div class="col-span-1 bg-white rounded-xl p-5 shadow-sm flex flex-col justify-between border border-gray-100">
        <h3 class="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Em Curso</h3>
        <p class="text-3xl font-bold text-[#222]">82</p>
      </div>
      <!-- Card 4 -->
      <div class="col-span-1 bg-white rounded-xl p-5 shadow-sm flex flex-col justify-between border border-gray-100">
        <h3 class="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Concluídas</h3>
        <p class="text-3xl font-bold text-[#222]">1.142</p>
      </div>
      <!-- Card 5 -->
      <div class="col-span-1 bg-white rounded-xl p-5 shadow-sm flex flex-col justify-between border border-gray-100">
        <h3 class="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Estafetas <span class="capitalize text-[9px] text-gray-400 font-medium">(D/O/Off)</span></h3>
        <p class="text-3xl font-bold text-[#222]">
          45 <span class="text-base font-medium text-gray-400">/ 12 / 8</span>
        </p>
      </div>
      <!-- Card 6 -->
      <div class="col-span-1 bg-white rounded-xl p-5 shadow-sm flex flex-col justify-between border border-gray-100">
        <h3 class="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">SLA Médio</h3>
        <p class="text-3xl font-bold text-[#222]">14 <span class="text-sm font-medium text-gray-500">min</span></p>
      </div>
    </section>

    <!-- Secção 2: Gráficos -->
    <section class="grid grid-cols-3 gap-6">
      
      <!-- Gráfico Volume -->
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
        <h3 class="text-[11px] font-extrabold text-gray-800 uppercase tracking-widest mb-6">Volume de Pedidos (7 dias)</h3>
        <div class="flex-1 min-h-[160px] relative">
          <Bar :data="volumeChartData" :options="volumeChartOptions" />
        </div>
      </div>

      <!-- Gráfico Estado -->
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
        <h3 class="text-[11px] font-extrabold text-gray-800 uppercase tracking-widest mb-6">Estado dos Pedidos</h3>
        <div class="flex-1 flex items-center justify-center gap-6">
          <div class="w-32 h-32 relative">
            <Doughnut :data="statusChartData" :options="statusChartOptions" />
            <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span class="text-xl font-bold text-[#2D241C]">84%</span>
            </div>
          </div>
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-2">
              <div class="w-2.5 h-2.5 rounded-full bg-[#2D241C]"></div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-[#2D241C]">Concluído</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-2.5 h-2.5 rounded-full bg-[#EACFA8]"></div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-[#9C7F59]">Em Curso</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Gráfico Pedidos por Prioridade (Barras) -->
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
        <h3 class="text-[11px] font-extrabold text-gray-800 uppercase tracking-widest mb-5">Pedidos por Prioridade</h3>
        <div class="flex flex-col gap-3.5 flex-1 justify-center">
          <!-- Item Económica -->
          <div>
            <div class="flex justify-between items-end mb-1">
              <span class="text-[10px] font-bold uppercase text-[#2D241C] tracking-wide">Económica</span>
              <span class="text-[10px] font-bold text-gray-600">20</span>
            </div>
            <div class="w-full bg-gray-100 h-1.5 rounded-full">
              <div class="bg-[#2D241C] h-1.5 rounded-full" style="width: 15%"></div>
            </div>
          </div>
          <!-- Item Standard -->
          <div>
            <div class="flex justify-between items-end mb-1">
              <span class="text-[10px] font-bold uppercase text-[#2D241C] tracking-wide">Standard</span>
              <span class="text-[10px] font-bold text-gray-600">30</span>
            </div>
            <div class="w-full bg-gray-100 h-1.5 rounded-full">
              <div class="bg-[#2D241C] h-1.5 rounded-full" style="width: 20%"></div>
            </div>
          </div>
          <!-- Item Express -->
          <div>
            <div class="flex justify-between items-end mb-1">
              <span class="text-[10px] font-bold uppercase text-[#2D241C] tracking-wide">Express</span>
              <span class="text-[10px] font-bold text-gray-600">100</span>
            </div>
            <div class="w-full bg-gray-100 h-1.5 rounded-full">
              <div class="bg-[#2D241C] h-1.5 rounded-full" style="width: 65%"></div>
            </div>
          </div>
          <!-- Item Flash -->
          <div>
            <div class="flex justify-between items-end mb-1">
              <span class="text-[10px] font-bold uppercase text-[#2D241C] tracking-wide">Flash</span>
              <span class="text-[10px] font-bold text-gray-600">125</span>
            </div>
            <div class="w-full bg-gray-100 h-1.5 rounded-full">
              <div class="bg-[#2D241C] h-1.5 rounded-full" style="width: 80%"></div>
            </div>
          </div>
          <!-- Item Ultra -->
          <div>
            <div class="flex justify-between items-end mb-1">
              <span class="text-[10px] font-bold uppercase text-[#2D241C] tracking-wide">Ultra</span>
              <span class="text-[10px] font-bold text-gray-600">150</span>
            </div>
            <div class="w-full bg-gray-100 h-1.5 rounded-full">
              <div class="bg-[#2D241C] h-1.5 rounded-full" style="width: 95%"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Secção 3: Mapa -->
    <section class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col relative overflow-hidden h-[360px]">
      <div class="flex items-center justify-between mb-4 z-10">
        <div>
          <h2 class="text-xl font-bold text-[#111]">Monitorização em Tempo Real</h2>
          <div class="flex items-center gap-1.5 mt-1">
            <div class="w-2 h-2 rounded-full bg-green-500"></div>
            <span class="text-[10px] font-bold uppercase tracking-widest text-gray-400">65 Estafetas Ativos — 12 Lojas Parceiras</span>
          </div>
        </div>
        <router-link to="/monitorizacao" class="bg-[#EFE9DE] hover:bg-[#E3D9C8] transition-colors text-[#987E5E] text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 rounded-md">
          Ver em Ecrã Inteiro
        </router-link>
      </div>

      <!-- Mapa Leaflet -->
      <div class="absolute bottom-0 left-0 w-full h-[300px] rounded-b-xl overflow-hidden">
        <div id="map-dashboard" class="w-full h-full z-0"></div>

        <!-- Legenda Operacional -->
        <div class="absolute bottom-6 left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 z-10">
          <h4 class="text-[9px] font-extrabold uppercase tracking-widest text-[#111] mb-3">Legenda Operacional</h4>
          <div class="flex flex-col gap-2">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-[#EACFA8]"></div>
              <span class="text-[9px] font-bold uppercase tracking-widest text-gray-600">Estafeta Disponível</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-[#2D241C]"></div>
              <span class="text-[9px] font-bold uppercase tracking-widest text-gray-600">Em Entrega</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded bg-[#DFDCD4] border border-[#1C1510]"></div>
              <span class="text-[9px] font-bold uppercase tracking-widest text-gray-600">Loja Parceira</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Secção 4: Pedidos Recentes -->
    <section class="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
      <div class="p-6 border-b border-gray-100 flex items-center justify-between">
        <h2 class="text-xl font-bold text-[#111]">Pedidos Recentes</h2>
        <div class="flex items-center gap-6">
          <div class="flex items-center gap-2 text-gray-400 border-b border-gray-200 pb-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
            <input type="text" placeholder="Filtrar pedidos..." class="text-xs focus:outline-none placeholder-gray-400 bg-transparent" />
          </div>
          <router-link to="/encomendas" class="text-[10px] font-bold uppercase tracking-widest text-[#2D241C] hover:underline">Ver Histórico</router-link>
        </div>
      </div>
      
      <!-- Tabela -->
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-[9px] text-gray-500 uppercase font-extrabold tracking-widest bg-[#FDFCFB] border-b border-gray-100">
            <tr>
              <th scope="col" class="px-6 py-4">ID Pedido</th>
              <th scope="col" class="px-6 py-4">Cliente</th>
              <th scope="col" class="px-6 py-4">Loja</th>
              <th scope="col" class="px-6 py-4 text-center">Prioridade</th>
              <th scope="col" class="px-6 py-4">Estado</th>
              <th scope="col" class="px-6 py-4 text-right">Valor</th>
            </tr>
          </thead>
          <tbody>
            <!-- Row 1 -->
            <tr class="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              <td class="px-6 py-5 font-bold text-[#111]">#GE-98421</td>
              <td class="px-6 py-5 font-semibold text-gray-700">Ricardo Oliveira</td>
              <td class="px-6 py-5 text-gray-600">Decathlon</td>
              <td class="px-6 py-5 text-center">
                <span class="bg-[#111] text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest shadow-sm">Ultra</span>
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2">
                  <div class="w-2 h-2 rounded-full bg-orange-500"></div>
                  <span class="font-medium text-gray-800 text-sm">Em Trânsito</span>
                </div>
              </td>
              <td class="px-6 py-5 text-right font-bold text-[#111]">42,50 €</td>
            </tr>
            <!-- Row 2 -->
            <tr class="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              <td class="px-6 py-5 font-bold text-[#111]">#GE-98420</td>
              <td class="px-6 py-5 font-semibold text-gray-700">Sofia Almeida</td>
              <td class="px-6 py-5 text-gray-600">JD Sports</td>
              <td class="px-6 py-5 text-center">
                <span class="bg-[#555] text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest shadow-sm">Express</span>
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2">
                  <div class="w-2 h-2 rounded-full bg-gray-300"></div>
                  <span class="font-medium text-gray-400 text-sm">Pendente</span>
                </div>
              </td>
              <td class="px-6 py-5 text-right font-bold text-[#111]">128,00 €</td>
            </tr>
            <!-- Row 3 -->
            <tr class="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              <td class="px-6 py-5 font-bold text-[#111]">#GE-98419</td>
              <td class="px-6 py-5 font-semibold text-gray-700">Carlos Mendes</td>
              <td class="px-6 py-5 text-gray-600">Sports Direct</td>
              <td class="px-6 py-5 text-center">
                <span class="bg-[#999] text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest shadow-sm">Standard</span>
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                  <span class="font-medium text-green-600 text-sm">Concluído</span>
                </div>
              </td>
              <td class="px-6 py-5 text-right font-bold text-[#111]">15,90 €</td>
            </tr>
            <!-- Row 4 -->
            <tr class="hover:bg-gray-50/50 transition-colors">
              <td class="px-6 py-5 font-bold text-[#111]">#GE-98418</td>
              <td class="px-6 py-5 font-semibold text-gray-700">Marta Santos</td>
              <td class="px-6 py-5 text-gray-600">Decathlon</td>
              <td class="px-6 py-5 text-center">
                <span class="bg-[#5B4938] text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest shadow-sm">Flash</span>
              </td>
              <td class="px-6 py-5">
                <div class="flex items-center gap-2">
                  <div class="w-2 h-2 rounded-full bg-orange-500"></div>
                  <span class="font-medium text-gray-800 text-sm">Recolha em Loja</span>
                </div>
              </td>
              <td class="px-6 py-5 text-right font-bold text-[#111]">67,20 €</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { Bar, Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)

let dashMap = null

async function fetchRoute(fromLat, fromLng, toLat, toLng) {
  try {
    const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${fromLng},${fromLat};${toLng},${toLat}?overview=full&geometries=geojson`)
    const data = await res.json()
    return data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng])
  } catch { return [[fromLat, fromLng], [toLat, toLng]] }
}

onMounted(async () => {
  dashMap = window.L.map('map-dashboard', { zoomControl: false, dragging: false, scrollWheelZoom: false })
    .setView([38.726, -9.145], 11)

  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
    attribution: '© CartoDB'
  }).addTo(dashMap)

  const couriers = [
    { lat: 38.7180, lng: -9.1850, delivering: true,  dest: { lat: 38.6978, lng: -9.2057 } },
    { lat: 38.7580, lng: -9.1050, delivering: true,  dest: { lat: 38.7138, lng: -9.1292 } },
    { lat: 38.7420, lng: -9.1500, delivering: true,  dest: { lat: 38.7099, lng: -9.1413 } },
    { lat: 38.7526, lng: -9.1900, delivering: false },
    { lat: 38.7216, lng: -9.1363, delivering: false },
    { lat: 38.7657, lng: -9.0920, delivering: false },
  ]

  const stores = [
    { lat: 38.7349, lng: -9.1817, name: 'Decathlon Colombo' },
    { lat: 38.7639, lng: -9.0955, name: 'JD Sports' },
    { lat: 38.7380, lng: -9.1452, name: 'Sports Direct' },
  ]

  couriers.forEach(c => {
    const bg     = c.delivering ? '#1C1510' : '#EBE5DB'
    const stroke = c.delivering ? '#EACFA8' : '#1C1510'
    const border = c.delivering ? '#fff'    : '#1C1510'
    window.L.marker([c.lat, c.lng], { icon: window.L.divIcon({
      className: '',
      html: `<div style="width:32px;height:32px;background:${bg};border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(0,0,0,0.3);border:2px solid ${border};">
               <svg width="13" height="13" fill="none" stroke="${stroke}" stroke-width="2" viewBox="0 0 24 24">
                 <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
                 <path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/>
               </svg>
             </div>`,
      iconSize: [32, 32], iconAnchor: [16, 16]
    })}).addTo(dashMap)
  })

  stores.forEach(s => {
    window.L.marker([s.lat, s.lng], { icon: window.L.divIcon({
      className: '',
      html: `<div style="width:28px;height:28px;background:#fff;border-radius:6px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.2);border:2px solid #1C1510;">
               <svg width="12" height="12" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24">
                 <path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                 <path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/>
               </svg>
             </div>`,
      iconSize: [28, 28], iconAnchor: [14, 14]
    })}).addTo(dashMap)
  })

  // Rotas OSRM para estafetas em entrega
  for (const c of couriers.filter(c => c.delivering)) {
    const coords = await fetchRoute(c.lat, c.lng, c.dest.lat, c.dest.lng)
    window.L.polyline(coords, { color: '#1C1510', weight: 3, opacity: 0.7 }).addTo(dashMap)
  }
})

onUnmounted(() => {
  if (dashMap) { dashMap.remove(); dashMap = null }
})

// Dados Gráfico de Barras - Volume de Pedidos
const volumeChartData = {
  labels: ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM'],
  datasets: [
    {
      label: 'Volume de Pedidos',
      backgroundColor: ['#E6E6E6', '#D1D1D1', '#BCBCBC', '#A8A8A8', '#666666', '#2F271E', '#3D352D'],
      borderRadius: 4,
      borderSkipped: false,
      data: [35, 60, 55, 100, 85, 120, 95]
    }
  ]
}

const volumeChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#2D241C',
      padding: 10,
      cornerRadius: 6,
      displayColors: false,
    }
  },
  scales: {
    x: {
      grid: { display: false, drawBorder: false },
      ticks: {
        font: { size: 9, weight: 'bold' },
        color: '#A0A0A0'
      }
    },
    y: {
      display: false,
      grid: { display: false }
    }
  }
}

// Dados Gráfico Doughnut - Estado dos Pedidos
const statusChartData = {
  labels: ['Concluído', 'Em Curso'],
  datasets: [
    {
      backgroundColor: ['#2D241C', '#EACFA8'],
      borderWidth: 0,
      data: [84, 16],
      cutout: '75%'
    }
  ]
}

const statusChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (context) => ` ${context.label}: ${context.raw}%`
      }
    }
  }
}
</script>

<style scoped>
/* Scoped styles caso precise ajustar pequenos alinhamentos que o Tailwind não cobra nativamente */
</style>
