<template>
  <div class="dashboard">

    <!-- Header -->
    <header class="page-header">
      <h1 class="page-title">Visão Geral</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <!-- KPI Cards -->
    <section class="kpi-grid">

      <!-- 1. Total Encomendas -->
      <div class="kpi-card kpi-card--g1">
        <h3 class="kpi-label kpi-label--light">Total Encomendas</h3>
        <p class="kpi-value kpi-value--light">1.248</p>
        <div class="kpi-watermark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
        </div>
      </div>

      <!-- 2. Pendentes Validação -->
      <div class="kpi-card kpi-card--g2">
        <h3 class="kpi-label kpi-label--light">Pendentes Validação</h3>
        <div class="kpi-row">
          <p class="kpi-value kpi-value--light">24</p>
          <span class="badge badge--warning">ATENÇÃO!</span>
        </div>
        <div class="kpi-watermark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
      </div>

      <!-- 3. Em Curso -->
      <div class="kpi-card kpi-card--g3">
        <h3 class="kpi-label kpi-label--dark">Em Curso</h3>
        <p class="kpi-value kpi-value--dark">82</p>
        <div class="kpi-watermark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="1" y="3" width="15" height="13" rx="1" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
        </div>
      </div>

      <!-- 4. Concluídas -->
      <div class="kpi-card kpi-card--g4">
        <h3 class="kpi-label kpi-label--dark">Concluídas</h3>
        <p class="kpi-value kpi-value--dark">1.142</p>
        <div class="kpi-watermark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
      </div>

      <!-- 5. Estafetas -->
      <div class="kpi-card kpi-card--g5">
        <h3 class="kpi-label kpi-label--light">Estafetas <span class="kpi-label-sub kpi-label-sub--light">(D/O/Off)</span></h3>
        <p class="kpi-value kpi-value--light">45 <span class="kpi-value-sub kpi-value-sub--light">/ 12 / 8</span></p>
        <div class="kpi-watermark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        </div>
      </div>

      <!-- 6. SLA Médio -->
      <div class="kpi-card kpi-card--g6">
        <h3 class="kpi-label kpi-label--dark">SLA Médio</h3>
        <p class="kpi-value kpi-value--dark">14 <span class="kpi-value-unit kpi-value-unit--dark">min</span></p>
        <div class="kpi-watermark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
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
              <span class="donut-pct">84%</span>
            </div>
          </div>
          <div class="donut-legend">
            <div class="legend-item">
              <div class="legend-dot" style="background:#2D241C"></div>
              <span class="legend-label">Concluído</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background:#EACFA8"></div>
              <span class="legend-label legend-label--muted">Em Curso</span>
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

    <!-- Map Section -->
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
            <div class="legend-item">
              <div class="legend-dot" style="background:#EBE5DB;border:1.5px solid #1C1510"></div>
              <span class="legend-text">Estafeta Disponível</span>
            </div>
            <div class="legend-item">
              <div class="legend-dot" style="background:#1C1510"></div>
              <span class="legend-text">Em Entrega</span>
            </div>
            <div class="legend-item">
              <div class="legend-sq"></div>
              <span class="legend-text">Loja Parceira</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Recent Orders -->
    <section class="table-section">
      <div class="table-header">
        <h2 class="table-title">Pedidos Recentes</h2>
        <div class="table-actions">
          <div class="search-box">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
            <input type="text" placeholder="Filtrar pedidos..." />
          </div>
          <router-link to="/encomendas" class="link-action">Ver Histórico</router-link>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID Pedido</th>
              <th>Cliente</th>
              <th>Loja</th>
              <th class="text-center">Prioridade</th>
              <th>Estado</th>
              <th class="text-right">Valor</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="td-bold">#GE-98421</td>
              <td class="td-semi">Ricardo Oliveira</td>
              <td class="td-muted">Decathlon</td>
              <td class="text-center"><span class="priority-badge" style="background:#111">Ultra</span></td>
              <td><div class="status-row"><div class="status-dot-sm" style="background:#f97316"></div><span>Em Trânsito</span></div></td>
              <td class="text-right td-bold">42,50 €</td>
            </tr>
            <tr>
              <td class="td-bold">#GE-98420</td>
              <td class="td-semi">Sofia Almeida</td>
              <td class="td-muted">JD Sports</td>
              <td class="text-center"><span class="priority-badge" style="background:#555">Express</span></td>
              <td><div class="status-row"><div class="status-dot-sm" style="background:#d1d5db"></div><span class="td-faint">Pendente</span></div></td>
              <td class="text-right td-bold">128,00 €</td>
            </tr>
            <tr>
              <td class="td-bold">#GE-98419</td>
              <td class="td-semi">Carlos Mendes</td>
              <td class="td-muted">Sports Direct</td>
              <td class="text-center"><span class="priority-badge" style="background:#999">Standard</span></td>
              <td><div class="status-row"><svg width="16" height="16" fill="none" stroke="#22c55e" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span class="td-green">Concluído</span></div></td>
              <td class="text-right td-bold">15,90 €</td>
            </tr>
            <tr>
              <td class="td-bold">#GE-98418</td>
              <td class="td-semi">Marta Santos</td>
              <td class="td-muted">Decathlon</td>
              <td class="text-center"><span class="priority-badge" style="background:#5B4938">Flash</span></td>
              <td><div class="status-row"><div class="status-dot-sm" style="background:#f97316"></div><span>Recolha em Loja</span></div></td>
              <td class="text-right td-bold">67,20 €</td>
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
  Chart as ChartJS, Title, Tooltip, Legend,
  BarElement, CategoryScale, LinearScale, ArcElement
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)

let dashMap = null

onMounted(() => {
  dashMap = window.L.map('map-dashboard', { zoomControl: true, dragging: true, scrollWheelZoom: true })
    .setView([38.726, -9.145], 11)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(dashMap)

  const couriers = [
    { lat: 38.7180, lng: -9.1850, active: true },
    { lat: 38.7580, lng: -9.1050, active: true },
    { lat: 38.7420, lng: -9.1500, active: true },
    { lat: 38.7526, lng: -9.1900, active: false },
    { lat: 38.7216, lng: -9.1363, active: false },
    { lat: 38.7657, lng: -9.0920, active: false },
  ]

  const stores = [
    { lat: 38.7349, lng: -9.1817, name: 'Decathlon' },
    { lat: 38.7639, lng: -9.0955, name: 'JD Sports' },
    { lat: 38.7380, lng: -9.1452, name: 'Sports Direct' },
  ]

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
      .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:6px;padding:3px 8px;font-size:9px;font-weight:700;letter-spacing:1px;">${s.name}</div>`,
        { permanent: false, direction: 'top', offset: [0, -18], className: 'leaflet-tooltip-clean' })
  })

  couriers.forEach(c => {
    const bg     = c.active ? '#1C1510' : '#EBE5DB'
    const stroke = c.active ? '#EACFA8' : '#1C1510'
    const border = c.active ? '#fff'    : '#1C1510'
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
})

onUnmounted(() => { if (dashMap) { dashMap.remove(); dashMap = null } })

const priorities = [
  { label: 'Económica', count: 20,  pct: '15%' },
  { label: 'Standard',  count: 30,  pct: '20%' },
  { label: 'Express',   count: 100, pct: '65%' },
  { label: 'Flash',     count: 125, pct: '80%' },
  { label: 'Ultra',     count: 150, pct: '95%' },
]

const volumeChartData = {
  labels: ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB', 'DOM'],
  datasets: [{ label: 'Volume', backgroundColor: ['#E6E6E6','#D1D1D1','#BCBCBC','#A8A8A8','#666','#2F271E','#3D352D'], borderRadius: 4, borderSkipped: false, data: [35,60,55,100,85,120,95] }]
}
const volumeChartOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: '#2D241C', padding: 10, cornerRadius: 6, displayColors: false } },
  scales: { x: { grid: { display: false }, ticks: { font: { size: 9, weight: 'bold' }, color: '#A0A0A0' } }, y: { display: false } }
}
const statusChartData = {
  labels: ['Concluído', 'Em Curso'],
  datasets: [{ backgroundColor: ['#2D241C', '#EACFA8'], borderWidth: 0, data: [84, 16], cutout: '75%' }]
}
const statusChartOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.raw}%` } } }
}
</script>

<style scoped>
.dashboard { display: flex; flex-direction: column; gap: 2rem; padding-bottom: 2.5rem; }

/* Header */
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }

/* KPI Grid */
.kpi-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 1rem; }
.kpi-card {
  border-radius: 0.75rem;
  padding: 1.25rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
  border: none;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  min-height: 100px;
}
.kpi-card--g1 { background: linear-gradient(135deg, #2D241C, #4A3828); }
.kpi-card--g2 { background: linear-gradient(135deg, #7C3D1A, #A0521F); }
.kpi-card--g3 { background: linear-gradient(135deg, #EACFA8, #D4B88A); }
.kpi-card--g4 { background: linear-gradient(135deg, #EAE4D7, #D9D0C0); }
.kpi-card--g5 { background: linear-gradient(135deg, #9B8878, #7A6A5C); }
.kpi-card--g6 { background: linear-gradient(135deg, #F0EBE3, #E2D9CE); }

/* Watermark icon */
.kpi-watermark {
  position: absolute;
  bottom: -8px;
  right: -8px;
  width: 68px;
  height: 68px;
  opacity: 0.1;
  pointer-events: none;
}
.kpi-watermark svg { width: 100%; height: 100%; }

/* Text variants */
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
.kpi-value-unit { font-size: 0.875rem; font-weight: 500; }
.kpi-value-unit--dark { color: rgba(45,36,28,0.55); }

.kpi-row { display: flex; align-items: center; gap: 0.75rem; }
.badge { display: inline-block; font-size: 0.5625rem; font-weight: 700; padding: 0.25rem 0.5rem; border-radius: 0.25rem; letter-spacing: 0.06em; text-transform: uppercase; }
.badge--warning { background: rgba(255,255,255,0.2); color: #fff; }

/* Charts */
.charts-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.chart-card { background: #fff; padding: 1.5rem; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; flex-direction: column; }
.chart-title { font-size: 0.6875rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #374151; margin-bottom: 1.5rem; }
.chart-area { flex: 1; min-height: 160px; position: relative; }
.chart-donut-wrapper { flex: 1; display: flex; align-items: center; justify-content: center; gap: 1.5rem; }
.donut-container { width: 8rem; height: 8rem; position: relative; }
.donut-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }
.donut-pct { font-size: 1.25rem; font-weight: 700; color: #2D241C; }
.donut-legend { display: flex; flex-direction: column; gap: 0.75rem; }
.legend-item { display: flex; align-items: center; gap: 0.5rem; }
.legend-dot { width: 0.625rem; height: 0.625rem; border-radius: 50%; flex-shrink: 0; }
.legend-label { font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #2D241C; }
.legend-label--muted { color: #9C7F59; }

/* Priority Bars */
.priority-list { display: flex; flex-direction: column; gap: 0.875rem; flex: 1; justify-content: center; }
.priority-item {}
.priority-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 0.25rem; }
.priority-name { font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #2D241C; }
.priority-count { font-size: 0.625rem; font-weight: 700; color: #4b5563; }
.priority-bar-bg { width: 100%; background: #f3f4f6; height: 0.375rem; border-radius: 9999px; }
.priority-bar-fill { background: #2D241C; height: 0.375rem; border-radius: 9999px; }

/* Map */
.map-section { background: #fff; padding: 1.5rem; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; flex-direction: column; position: relative; overflow: hidden; height: 360px; }
.map-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; position: relative; z-index: 10; }
.map-title { font-size: 1.25rem; font-weight: 700; color: #111; }
.map-status { display: flex; align-items: center; gap: 0.375rem; margin-top: 0.25rem; }
.status-dot { width: 0.5rem; height: 0.5rem; border-radius: 50%; background: #22c55e; }
.status-text { font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #9ca3af; }
.btn-fullscreen { background: #EFE9DE; color: #987E5E; font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.625rem 1rem; border-radius: 0.375rem; transition: background 0.2s; text-decoration: none; }
.btn-fullscreen:hover { background: #E3D9C8; }
.map-container { position: absolute; bottom: 0; left: 0; width: 100%; height: 300px; border-radius: 0 0 0.75rem 0.75rem; overflow: hidden; }
.map-el { width: 100%; height: 100%; }
.map-legend { position: absolute; bottom: 1.5rem; left: 1.5rem; background: #fff; padding: 1rem; border-radius: 0.75rem; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 1px solid #f3f4f6; z-index: 1000; }
.legend-title { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #111; margin-bottom: 0.75rem; }
.legend-list { display: flex; flex-direction: column; gap: 0.5rem; }
.legend-text { font-size: 0.5625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #4b5563; }
.legend-sq { width: 0.75rem; height: 0.75rem; border-radius: 0.125rem; background: #DFDCD4; border: 1px solid #1C1510; flex-shrink: 0; }

/* Table */
.table-section { background: #fff; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; overflow: hidden; }
.table-header { padding: 1.5rem; border-bottom: 1px solid #f3f4f6; display: flex; align-items: center; justify-content: space-between; }
.table-title { font-size: 1.25rem; font-weight: 700; color: #111; }
.table-actions { display: flex; align-items: center; gap: 1.5rem; }
.search-box { display: flex; align-items: center; gap: 0.5rem; color: #9ca3af; border-bottom: 1px solid #e5e7eb; padding-bottom: 0.25rem; }
.search-box input { font-size: 0.75rem; border: none; outline: none; background: transparent; color: #374151; }
.search-box input::placeholder { color: #9ca3af; }
.link-action { font-size: 0.625rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #2D241C; text-decoration: none; }
.link-action:hover { text-decoration: underline; }
.table-wrap { overflow-x: auto; }
table { width: 100%; font-size: 0.875rem; text-align: left; }
thead { background: #FDFCFB; border-bottom: 1px solid #f3f4f6; }
thead th { padding: 1rem 1.5rem; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #6b7280; }
.text-center { text-align: center; }
.text-right { text-align: right; }
tbody tr { border-bottom: 1px solid #f9fafb; transition: background 0.15s, border-left-color 0.15s; border-left: 3px solid transparent; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: #FDFAF6; border-left-color: #2D241C; }
tbody td { padding: 1.25rem 1.5rem; }
.td-bold  { font-weight: 700; color: #111; }
.td-semi  { font-weight: 600; color: #374151; }
.td-muted { color: #4b5563; }
.td-faint { color: #9ca3af; }
.td-green { color: #16a34a; font-weight: 500; }
.priority-badge { display: inline-block; color: #fff; font-size: 0.5625rem; font-weight: 700; padding: 0.25rem 0.625rem; border-radius: 9999px; text-transform: uppercase; letter-spacing: 0.1em; }
.status-row { display: flex; align-items: center; gap: 0.5rem; font-weight: 500; color: #374151; font-size: 0.875rem; }
.status-dot-sm { width: 0.5rem; height: 0.5rem; border-radius: 50%; flex-shrink: 0; }
</style>
