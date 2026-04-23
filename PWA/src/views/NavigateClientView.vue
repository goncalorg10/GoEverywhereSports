<template>
  <div class="navigate-client-view">
    <!-- Header Fixo -->
    <header class="detail-header">
      <button @click="handleGoBack" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="m12 19-7-7 7-7"/>
          <path d="M19 12H5"/>
        </svg>
      </button>
      <h1 class="header-title">Navegação até Cliente</h1>
      <div class="header-right-spacer"></div>
    </header>

    <main class="main-content">
      <!-- Card do cliente -->
      <div class="client-card">
        <div class="icon-circle">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
        <div class="row-texts">
          <p class="title-text">{{ clientName }}</p>
          <p class="subtitle-text">{{ clientAddress }}</p>
        </div>
      </div>

      <!-- Mapa Placeholder -->
      <div class="map-placeholder">
        <iframe 
          width="100%" 
          height="100%" 
          frameborder="0" 
          style="border:0;" 
          src="https://maps.google.com/maps?q=Av.+Liberdade+190,+Lisboa&t=&z=14&ie=UTF8&iwloc=&output=embed" 
          allowfullscreen>
        </iframe>
      </div>

      <!-- Barra distância/tempo -->
      <div class="eta-bar">
        <div class="icon-circle-eta">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 11.8V6h1.5v5.2l4.5 3.8-.8 1.2z"/>
          </svg>
        </div>
        <p class="eta-text">{{ distanceKm }} km • {{ estimatedMin }} min para o destino</p>
      </div>

      <!-- Botão CTA -->
      <button class="btn-primary-action" @click="handleArrived">
        Cheguada ao Cliente
      </button>
    </main>

    <BottomNav active="entregas" @navigate="(tab) => $emit('navigate-tab', tab)" />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()

defineProps({
  clientName: {
    type: String,
    default: 'João Costa'
  },
  clientAddress: {
    type: String,
    default: 'Av. Liberdade 190, Lisboa'
  },
  distanceKm: {
    type: Number,
    default: 2.5
  },
  estimatedMin: {
    type: Number,
    default: 10
  }
})

const emit = defineEmits(['arrived-at-client', 'go-back', 'navigate-tab'])

const handleGoBack = () => {
  emit('go-back')
  router.go(-1)
}

const handleArrived = () => {
  emit('arrived-at-client')
  router.push('/update-status-a-caminho')
}
</script>

<style scoped>
.navigate-client-view {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--cor-fundo);
}

.detail-header {
  position: sticky;
  top: 0;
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
  width: 44px;
}

.main-content {
  flex: 1;
  padding: 8px 24px 100px; /* espaço para BottomNav */
  display: flex;
  flex-direction: column;
}

.client-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  flex-shrink: 0;
}

.client-card .icon-circle {
  width: 48px;
  height: 48px;
  background-color: #2C1A0E;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  flex-shrink: 0;
}

.client-card .row-texts .title-text {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 4px;
}

.client-card .row-texts .subtitle-text {
  font-size: 13px;
  color: var(--cor-texto-secundario);
}

.map-placeholder {
  background-color: #D0D3C4;
  border-radius: 16px;
  height: 45vh;
  margin-bottom: 24px;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0,0,0,0.03);
}

.eta-bar {
  background-color: #FFFFFF;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0,0,0,0.04);
}

.eta-bar .icon-circle-eta {
  width: 36px;
  height: 36px;
  background-color: #E0DDD6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
}

.eta-bar .eta-text {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.btn-primary-action {
  background-color: #2C1A0E;
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  width: 100%;
  padding: 18px;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: auto;
}

.btn-primary-action:hover {
  background-color: #1a0f08;
}
</style>
