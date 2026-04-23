<template>
  <div class="estafetas">

    <!-- Header -->
    <header class="page-header">
      <h1 class="page-title">Estafetas</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <!-- Layout -->
    <div class="content-grid">

      <!-- Coluna Esquerda: Tabela -->
      <div class="col-table">
        <div class="col-divider"></div>

        <!-- Tabs & Action -->
        <div class="tabs-row">
          <div class="tabs">
            <button class="tab tab--active">Todos</button>
            <button class="tab">Disponíveis</button>
            <button class="tab">Ocupados</button>
            <button class="tab">Offline</button>
          </div>
          <button class="btn-add">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
            Adicionar Novo Estafeta
          </button>
        </div>

        <!-- Table -->
        <div class="table-card">
          <table>
            <thead>
              <tr>
                <th class="text-center">Avatar</th>
                <th>Nome</th>
                <th>Veículo</th>
                <th class="text-center">Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in couriers" :key="c.id"
                  :class="{ 'tr--selected': selected.id === c.id }"
                  @click="selected = c">
                <td class="td-avatar">
                  <img :src="c.avatar" :alt="c.name" class="avatar" :style="{ opacity: c.status === 'Offline' ? 0.55 : 1 }" />
                </td>
                <td>
                  <div class="name-cell">
                    <span class="name-main" :style="{ color: c.status === 'Offline' ? '#888' : c.status === 'Ocupado' ? '#666' : '#111' }">{{ c.name }}</span>
                    <span class="name-id">ID: {{ c.id }}</span>
                  </div>
                </td>
                <td>
                  <div class="vehicle-cell" :class="c.status !== 'Disponível' ? 'vehicle-cell--dim' : ''">
                    <span v-html="c.vehicleIcon"></span>
                    <span>{{ c.vehicle }}</span>
                  </div>
                </td>
                <td class="text-center">
                  <span class="badge-status" :class="c.statusClass">{{ c.status }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Coluna Direita: Detalhe -->
      <Transition name="panel-slide" mode="out-in">
      <div class="col-detail" :key="selected.id">

        <!-- Header detalhe -->
        <div class="detail-header">
          <div class="detail-user">
            <div class="detail-avatar-wrap">
              <div class="detail-avatar">
                <img :src="selected.avatar" :alt="selected.name" />
              </div>
              <div class="detail-online-dot" :style="{ background: selected.onlineDot }"></div>
            </div>
            <div class="detail-info">
              <h2 class="detail-name">{{ selected.name }}</h2>
              <span class="detail-contact">{{ selected.email }}</span>
              <span class="detail-contact">{{ selected.phone }}</span>
            </div>
          </div>
          <button class="btn-edit">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          </button>
        </div>

        <!-- Métricas -->
        <div class="metrics-grid">
          <div class="metric-card metric-card--accent">
            <span class="metric-label">Total<br>Entregas</span>
            <span class="metric-value">{{ selected.deliveries }}</span>
          </div>
          <div class="metric-card">
            <span class="metric-label metric-label--gray">Avaliação</span>
            <span class="metric-value">{{ selected.rating }} <span class="metric-star">★</span></span>
          </div>
          <div class="metric-card metric-card--accent">
            <span class="metric-label">T. Médio</span>
            <span class="metric-value">{{ selected.avgTime }} <span class="metric-unit">min</span></span>
          </div>
        </div>

        <!-- Histórico de Atividade -->
        <div class="activity-section">
          <h3 class="activity-title">Histórico de Atividade</h3>
          <div class="activity-list">
            <div v-for="act in selected.activity" :key="act.id" class="activity-item">
              <div class="activity-dot"></div>
              <div class="activity-body">
                <div class="activity-row">
                  <h4 class="activity-label">Entrega Concluída - ID {{ act.id }}</h4>
                  <span class="activity-time">{{ act.time }}</span>
                </div>
                <p class="activity-desc">{{ act.product }} • {{ act.address }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Incidentes -->
        <div class="incident-card">
          <h3 class="incident-title">
            <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
            Incidentes Recentes
          </h3>
          <div class="incident-body">
            <div class="incident-row">
              <h4 class="incident-label">{{ selected.incident }}</h4>
              <span class="incident-period">Últimos 30 Dias</span>
            </div>
            <p class="incident-quote">{{ selected.incidentQuote }}</p>
          </div>
        </div>

      </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const bikeIcon = `<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/></svg>`
const vanIcon  = `<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="1.5"/><circle cx="18.5" cy="18.5" r="1.5"/></svg>`
const motoIcon = `<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a4 4 0 100 8 4 4 0 000-8zm0 0H8m4 8v2m-4-6H4m16 0h-4"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 18H3v-3l3-5h10l2 4h1a2 2 0 010 4h-1"/></svg>`

const couriers = [
  {
    id: '#4492', name: 'João Silva',
    email: 'joao.silva@goeverywhere.com', phone: '+351 912 345 678',
    vehicle: 'E-Bike Pro', vehicleIcon: bikeIcon,
    status: 'Disponível', statusClass: 'badge-status--green',
    onlineDot: '#21895B',
    avatar: 'https://i.pravatar.cc/150?u=joaosilva',
    deliveries: '1.240', rating: '4.9', avgTime: '22',
    activity: [
      { id: '#A881', time: 'Hoje, 14:20', product: 'Sapatilhas Sport Elite', address: 'Rua da Liberdade, 120' },
      { id: '#A875', time: 'Hoje, 11:45', product: 'Pack Proteína Gold', address: 'Av. da Boavista, 45' },
    ],
    incident: '1 Atraso Reportado',
    incidentQuote: '"Trânsito condicionado por evento desportivo na zona baixa."',
  },
  {
    id: '#3921', name: 'Ana Oliveira',
    email: 'ana.oliveira@goeverywhere.com', phone: '+351 963 456 789',
    vehicle: 'Van Compact', vehicleIcon: vanIcon,
    status: 'Ocupado', statusClass: 'badge-status--red',
    onlineDot: '#B02828',
    avatar: 'https://i.pravatar.cc/150?u=anaoliveira',
    deliveries: '892', rating: '4.7', avgTime: '28',
    activity: [
      { id: '#A902', time: 'Hoje, 13:10', product: 'Camisola Técnica XL', address: 'Rua Augusta, 34' },
      { id: '#A896', time: 'Hoje, 10:30', product: 'Kit Fitness Pro', address: 'Av. Almirante Reis, 88' },
    ],
    incident: '0 Incidentes',
    incidentQuote: '"Sem ocorrências nos últimos 30 dias."',
  },
  {
    id: '#8812', name: 'Rui Sousa',
    email: 'rui.sousa@goeverywhere.com', phone: '+351 934 789 012',
    vehicle: 'Moto X200', vehicleIcon: motoIcon,
    status: 'Offline', statusClass: 'badge-status--gray',
    onlineDot: '#9ca3af',
    avatar: 'https://i.pravatar.cc/150?u=ruisousa',
    deliveries: '540', rating: '4.5', avgTime: '31',
    activity: [
      { id: '#A850', time: 'Ontem, 18:40', product: 'Garrafas Térmica Set', address: 'Rua do Ouro, 12' },
      { id: '#A841', time: 'Ontem, 16:00', product: 'Bicicleta MTB Lite', address: 'Largo Camões, 5' },
    ],
    incident: '2 Atrasos Reportados',
    incidentQuote: '"Problema mecânico reportado durante entrega noturna."',
  },
]

const selected = ref(couriers[0])
</script>

<style scoped>
.estafetas { display: flex; flex-direction: column; gap: 2rem; padding-bottom: 2.5rem; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }

/* Grid */
.content-grid { display: grid; grid-template-columns: 7fr 5fr; gap: 3rem; align-items: start; }

/* Left Column */
.col-table { display: flex; flex-direction: column; gap: 1.5rem; position: relative; }
.col-divider { position: absolute; top: 0; right: -1.5rem; width: 1px; height: 100%; background: rgba(229,231,235,0.6); }

.tabs-row { display: flex; align-items: center; justify-content: space-between; }
.tabs { display: flex; gap: 1.5rem; }
.tab { font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #9ca3af; padding-bottom: 0.25rem; background: none; border: none; cursor: pointer; transition: color 0.2s; }
.tab:hover { color: #4b5563; }
.tab--active { color: #111; border-bottom: 2px solid #111; }
.btn-add { display: flex; align-items: center; gap: 0.5rem; background: #2D241C; color: #fff; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.75rem 1.5rem; border-radius: 0.75rem; transition: background 0.2s; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
.btn-add:hover { background: #111; }

.table-card { background: #fff; border-radius: 1.5rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; overflow: hidden; }
table { width: 100%; text-align: left; border-collapse: collapse; }
thead { background: #FDFCFB; border-bottom: 1px solid rgba(243,244,246,0.5); }
thead th { padding: 1.25rem 1.5rem; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #1f2937; }
.text-center { text-align: center; }
tbody tr { border-bottom: 1px solid #f9fafb; transition: background 0.15s, border-left-color 0.15s; cursor: pointer; border-left: 3px solid transparent; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: #FDFAF6; border-left-color: #2D241C; }
.tr--selected { background: #FDFCFA; border-left: 3px solid #2D241C !important; }
tbody td { padding: 1.25rem 1.5rem; }
.td-avatar { display: flex; justify-content: center; }
.avatar { width: 2.5rem; height: 2.5rem; border-radius: 50%; border: 1px solid #e5e7eb; object-fit: cover; }
.avatar--dim   { opacity: 0.9; }
.avatar--faint { opacity: 0.6; }
.name-cell { display: flex; flex-direction: column; }
.name-main { font-size: 0.875rem; font-weight: 900; color: #111; }
.name-main--dim   { color: #666; }
.name-main--faint { color: #888; }
.name-id { font-size: 0.5625rem; font-weight: 700; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 0.25rem; }
.vehicle-cell { display: flex; align-items: center; gap: 0.5rem; color: #6b7280; }
.vehicle-cell span { font-size: 0.75rem; font-weight: 700; color: #4b5563; }
.vehicle-cell--dim { color: #9ca3af; }
.vehicle-cell--dim span { color: #6b7280; }
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(33, 137, 91, 0.4); }
  50%       { box-shadow: 0 0 0 6px rgba(33, 137, 91, 0); }
}
@keyframes dot-pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50%       { transform: scale(1.3); opacity: 0.7; }
}
.badge-status { display: inline-block; font-size: 0.5625rem; font-weight: 800; padding: 0.375rem 0.75rem; border-radius: 0.375rem; text-transform: uppercase; letter-spacing: 0.1em; position: relative; }
.badge-status--green {
  background: #E4F4EC;
  color: #21895B;
  animation: pulse-glow 2s ease infinite;
}
.badge-status--green::before {
  content: '';
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #21895B;
  margin-right: 5px;
  vertical-align: middle;
  animation: dot-pulse 2s ease infinite;
}
.badge-status--red   { background: #FAEBEB; color: #B02828; }
.badge-status--gray  { background: #e5e7eb; color: #6b7280; }
.detail-online-dot { animation: dot-pulse 2s ease infinite; }

/* Right Column */
.col-detail { display: flex; flex-direction: column; gap: 2.5rem; }
.detail-header { display: flex; align-items: flex-start; justify-content: space-between; }
.detail-user { display: flex; align-items: center; gap: 1.5rem; }
.detail-avatar-wrap { position: relative; }
.detail-avatar { width: 5rem; height: 5rem; border-radius: 50%; border: 4px solid #F5F3EF; overflow: hidden; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
.detail-avatar img { width: 100%; height: 100%; object-fit: cover; }
.detail-online-dot { position: absolute; bottom: 4px; right: 4px; width: 1.25rem; height: 1.25rem; background: #21895B; border: 4px solid #F5F3EF; border-radius: 50%; }
.detail-info { display: flex; flex-direction: column; }
.detail-name { font-size: 1.5rem; font-weight: 900; color: #111; letter-spacing: -0.02em; margin-bottom: 0.5rem; }
.detail-contact { font-size: 0.75rem; font-weight: 700; color: #6b7280; }
.btn-edit { background: #EAE4D7; color: #7B6149; padding: 0.75rem; border-radius: 0.75rem; transition: background 0.2s; box-shadow: 0 1px 2px rgba(0,0,0,0.05); }
.btn-edit:hover { background: #DED5C5; }

.metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.metric-card { background: #fff; border-radius: 1rem; padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; }
.metric-card--accent { background: #EAE4D7; border-color: #fff; }
.metric-label { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #87786B; margin-bottom: 0.75rem; line-height: 1.4; }
.metric-label--gray { color: #9ca3af; }
.metric-value { font-size: 1.5rem; font-weight: 900; color: #2D241C; }
.metric-star { font-size: 0.75rem; color: #9ca3af; }
.metric-unit { font-size: 0.875rem; font-weight: 700; opacity: 0.7; }

.activity-section {}
.activity-title { font-size: 1.125rem; font-weight: 900; color: #111; margin-bottom: 1.25rem; }
.activity-list { display: flex; flex-direction: column; gap: 2rem; }
.activity-item { display: flex; gap: 1.25rem; position: relative; z-index: 10; }
.activity-dot { margin-top: 4px; flex-shrink: 0; width: 0.625rem; height: 0.625rem; border-radius: 50%; background: #111; }
.activity-body { display: flex; flex-direction: column; width: 100%; }
.activity-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem; }
.activity-label { font-size: 0.75rem; font-weight: 900; color: #111; }
.activity-time  { font-size: 0.5625rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; }
.activity-desc  { font-size: 0.6875rem; font-weight: 700; color: #6b7280; }

.incident-card { background: #FAEBEB; border: 1px solid #F3CDCD; border-radius: 1.5rem; padding: 1.5rem; position: relative; overflow: hidden; }
.incident-title { display: flex; align-items: center; gap: 0.75rem; color: #B02828; font-weight: 900; font-size: 1.125rem; margin-bottom: 1.5rem; }
.incident-body { background: rgba(255,255,255,0.6); padding: 1.25rem; border-radius: 1rem; display: flex; flex-direction: column; gap: 0.75rem; }
.incident-row { display: flex; justify-content: space-between; align-items: center; }
.incident-label { font-size: 0.75rem; font-weight: 900; color: #111; }
.incident-period { font-size: 0.5rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; }
.incident-quote { font-size: 0.75rem; font-weight: 700; color: #4b5563; line-height: 1.6; font-style: italic; }

.panel-slide-enter-active { transition: all 0.2s cubic-bezier(0.34,1.56,0.64,1); }
.panel-slide-leave-active { transition: all 0.12s ease; }
.panel-slide-enter-from   { opacity: 0; transform: translateX(12px); }
.panel-slide-leave-to     { opacity: 0; transform: translateX(-8px); }
</style>
