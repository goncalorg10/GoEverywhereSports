<template>
  <div class="update-status-a-caminho-view">
    <!-- Header Fixo -->
    <header class="detail-header">
      <button @click="$emit('go-back')" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="m12 19-7-7 7-7"/>
          <path d="M19 12H5"/>
        </svg>
      </button>
      <h1 class="header-title">Atualizar Estado</h1>
      <div class="header-right-spacer"></div>
    </header>

    <main class="main-content">
      <!-- Card do Pedido -->
      <div class="info-card">
        <span class="card-label">PEDIDO #{{ orderId }}</span>
        <div class="divider"></div>
        <div class="info-row">
          <div class="icon-circle">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/>
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
              <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/>
              <path d="M2 7h20"/>
              <path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/>
            </svg>
          </div>
          <div class="row-texts">
            <p class="title-text">{{ storeName }}</p>
            <p class="subtitle-text">{{ storeAddress }}</p>
          </div>
        </div>
      </div>

      <h2 class="section-title">Selecione o estado atual da<br>entrega</h2>

      <!-- Grelha de Estados -->
      <div class="status-grid">
        <div 
          v-for="status in statuses" 
          :key="status.id" 
          class="status-card"
          :class="{ active: status.isActive }"
          @click="handleStatusClick(status)"
        >
          <div class="status-icon-circle">
            <!-- Ícone 1: Aceite -->
            <svg v-if="status.iconId === 'aceite'" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <!-- Ícone 2: Em Recolha -->
            <svg v-if="status.iconId === 'recolha'" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="21 8 21 21 3 21 3 8"/>
              <rect x="1" y="3" width="22" height="5"/>
              <line x1="10" y1="12" x2="14" y2="12"/>
            </svg>
            <!-- Ícone 3: A Caminho -->
            <svg v-if="status.iconId === 'caminho'" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="1" y="3" width="15" height="13"/>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <!-- Ícone 4: Entrega -->
            <svg v-if="status.iconId === 'entrega'" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>
          <span class="status-label">{{ status.label }}</span>
        </div>
      </div>

      <!-- Indicador Ativo -->
      <div class="active-indicator">
        <span class="dot"></span>
        <span class="text">Estado Ativo: <strong>A Caminho</strong></span>
      </div>
    </main>

    <BottomNav active="entregas" @navigate="(tab) => $emit('navigate-tab', tab)" />
  </div>
</template>

<script setup>
import BottomNav from '../components/BottomNav.vue'

import { useRouter } from 'vue-router'

const router = useRouter()

defineProps({
  orderId: {
    type: String,
    default: '8492'
  },
  storeName: {
    type: String,
    default: 'DECATHLON'
  },
  storeAddress: {
    type: String,
    default: 'Rua Garrett 12, Lisboa'
  },
  activeStatus: {
    type: String,
    default: 'a-caminho'
  }
})

const emit = defineEmits(['status-selected', 'go-back', 'navigate-tab'])

// Estado fixo para corresponder ao design (Aceite, Recolha e A Caminho estão dark/activos)
const statuses = [
  { id: 1, label: 'Aceite', iconId: 'aceite', isActive: true },
  { id: 2, label: 'Em Recolha', iconId: 'recolha', isActive: true },
  { id: 3, label: 'A Caminho', iconId: 'caminho', isActive: true },
  { id: 4, label: 'Entrega', iconId: 'entrega', isActive: false }
]

const handleStatusClick = (status) => {
  emit('status-selected', status.label)
  if (status.id === 4) {
    router.push('/confirm-delivery')
  }
}
</script>

<style scoped>
.update-status-a-caminho-view {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: var(--cor-fundo);
  overflow: hidden;
}

.detail-header {
  position: relative;
  background-color: var(--cor-fundo);
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 50;
  flex-shrink: 0;
}

.detail-header .btn-back {
  width: 44px;
  height: 44px;
  background-color: #FFFFFF;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  color: var(--cor-texto-principal);
  transition: background-color 0.2s;
}

.detail-header .btn-back:hover {
  background-color: #f9f9f9;
}

.detail-header .header-title {
  font-size: 17px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.detail-header .header-right-spacer {
  width: 44px; /* para centrar o título */
}

.main-content {
  flex: 1;
  padding: 8px 24px 86px; /* espaço para o BottomNav */
  display: flex;
  flex-direction: column;
}

.info-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 24px;
  flex-shrink: 0;
}

.info-card .card-label {
  font-size: 12px;
  font-weight: 800;
  color: var(--cor-texto-secundario);
  margin-bottom: 12px;
  display: block;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.info-card .divider {
  height: 1px;
  background-color: rgba(26, 18, 8, 0.08);
  margin: 12px 0;
}

.info-card .info-row {
  display: flex;
  align-items: center;
  gap: 16px;
}

.info-card .info-row .icon-circle {
  width: 44px;
  height: 44px;
  background-color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--cor-texto-principal);
}

.info-card .info-row .row-texts .title-text {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 4px;
  text-transform: uppercase;
}

.info-card .info-row .row-texts .subtitle-text {
  font-size: 13px;
  color: var(--cor-texto-secundario);
}

.section-title {
  font-size: 20px;
  font-weight: 800;
  color: #1A1208;
  margin: 0 0 16px 0;
  flex-shrink: 0;
  line-height: 1.3;
}

.status-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: auto; /* Empurra o active-indicator para a base */
}

.status-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 20px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.status-card .status-icon-circle {
  width: 56px;
  height: 56px;
  background-color: #C8C3BB;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1A1208;
  transition: all 0.2s ease;
}

.status-card .status-label {
  font-size: 15px;
  font-weight: 800;
  color: #1A1208;
  text-align: center;
  transition: color 0.2s ease;
}

.status-card.active {
  background-color: #2C1A0E;
  box-shadow: 0 8px 24px rgba(44, 26, 14, 0.3);
  transform: translateY(-2px);
}

.status-card.active .status-icon-circle {
  background-color: #5C3D2E;
  color: #FFFFFF;
}

.status-card.active .status-label {
  color: #FFFFFF;
}

.active-indicator {
  background-color: #E0DDD6;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
  flex-shrink: 0;
}

.active-indicator .dot {
  width: 6px;
  height: 6px;
  background-color: #1A1208;
  border-radius: 50%;
}

.active-indicator .text {
  font-size: 14px;
  color: #1A1208;
}

.active-indicator .text strong {
  font-weight: 800;
}
</style>
