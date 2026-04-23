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
              <!-- João Silva -->
              <tr class="tr--selected">
                <td class="td-avatar"><img src="https://i.pravatar.cc/150?u=joaosilva" alt="João Silva" class="avatar" /></td>
                <td>
                  <div class="name-cell">
                    <span class="name-main">João Silva</span>
                    <span class="name-id">ID: #4492</span>
                  </div>
                </td>
                <td>
                  <div class="vehicle-cell">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/></svg>
                    <span>E-Bike Pro</span>
                  </div>
                </td>
                <td class="text-center"><span class="badge-status badge-status--green">Disponível</span></td>
              </tr>
              <!-- Ana Oliveira -->
              <tr>
                <td class="td-avatar"><img src="https://i.pravatar.cc/150?u=anaoliveira" alt="Ana Oliveira" class="avatar avatar--dim" /></td>
                <td>
                  <div class="name-cell">
                    <span class="name-main name-main--dim">Ana Oliveira</span>
                    <span class="name-id">ID: #3921</span>
                  </div>
                </td>
                <td>
                  <div class="vehicle-cell vehicle-cell--dim">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="1.5"/><circle cx="18.5" cy="18.5" r="1.5"/></svg>
                    <span>Van Compact</span>
                  </div>
                </td>
                <td class="text-center"><span class="badge-status badge-status--red">Ocupado</span></td>
              </tr>
              <!-- Rui Sousa -->
              <tr>
                <td class="td-avatar"><img src="https://i.pravatar.cc/150?u=ruisousa" alt="Rui Sousa" class="avatar avatar--faint" /></td>
                <td>
                  <div class="name-cell">
                    <span class="name-main name-main--faint">Rui Sousa</span>
                    <span class="name-id">ID: #8812</span>
                  </div>
                </td>
                <td>
                  <div class="vehicle-cell vehicle-cell--dim">
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a4 4 0 100 8 4 4 0 000-8zm0 0H8m4 8v2m-4-6H4m16 0h-4"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 18H3v-3l3-5h10l2 4h1a2 2 0 010 4h-1"/></svg>
                    <span>Moto X200</span>
                  </div>
                </td>
                <td class="text-center"><span class="badge-status badge-status--gray">Offline</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Coluna Direita: Detalhe -->
      <div class="col-detail">

        <!-- Header detalhe -->
        <div class="detail-header">
          <div class="detail-user">
            <div class="detail-avatar-wrap">
              <div class="detail-avatar">
                <img src="https://i.pravatar.cc/150?u=joaosilva" alt="João Silva" />
              </div>
              <div class="detail-online-dot"></div>
            </div>
            <div class="detail-info">
              <h2 class="detail-name">João Silva</h2>
              <span class="detail-contact">joao.silva@goeverywhere.com</span>
              <span class="detail-contact">+351 912 345 678</span>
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
            <span class="metric-value">1.240</span>
          </div>
          <div class="metric-card">
            <span class="metric-label metric-label--gray">Avaliação</span>
            <span class="metric-value">4.9 <span class="metric-star">★</span></span>
          </div>
          <div class="metric-card metric-card--accent">
            <span class="metric-label">T. Médio</span>
            <span class="metric-value">22 <span class="metric-unit">min</span></span>
          </div>
        </div>

        <!-- Histórico de Atividade -->
        <div class="activity-section">
          <h3 class="activity-title">Histórico de Atividade</h3>
          <div class="activity-list">
            <div class="activity-item">
              <div class="activity-dot"></div>
              <div class="activity-body">
                <div class="activity-row">
                  <h4 class="activity-label">Entrega Concluída - ID #A881</h4>
                  <span class="activity-time">Hoje, 14:20</span>
                </div>
                <p class="activity-desc">Sapatilhas Sport Elite • Rua da Liberdade, 120</p>
              </div>
            </div>
            <div class="activity-item">
              <div class="activity-dot"></div>
              <div class="activity-body">
                <div class="activity-row">
                  <h4 class="activity-label">Entrega Concluída - ID #A875</h4>
                  <span class="activity-time">Hoje, 11:45</span>
                </div>
                <p class="activity-desc">Pack Proteína Gold • Av. da Boavista, 45</p>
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
              <h4 class="incident-label">1 Atraso Reportado</h4>
              <span class="incident-period">Últimos 30 Dias</span>
            </div>
            <p class="incident-quote">"Trânsito condicionado por evento desportivo na zona baixa."</p>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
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
tbody tr { border-bottom: 1px solid #f9fafb; transition: background 0.15s; cursor: pointer; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: #f9fafb; }
.tr--selected { background: #FDFCFA; }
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
.badge-status { display: inline-block; font-size: 0.5625rem; font-weight: 800; padding: 0.375rem 0.75rem; border-radius: 0.375rem; text-transform: uppercase; letter-spacing: 0.1em; }
.badge-status--green { background: #E4F4EC; color: #21895B; }
.badge-status--red   { background: #FAEBEB; color: #B02828; }
.badge-status--gray  { background: #e5e7eb; color: #6b7280; }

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
</style>
