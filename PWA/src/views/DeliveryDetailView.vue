<template>
  <div class="delivery-detail-view">
    <!-- Header Fixo -->
    <header class="detail-header">
      <button @click="goBack" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 12H5"/>
          <polyline points="12 19 5 12 12 5"/>
        </svg>
      </button>
      <h1 class="header-title">Detalhes da Entrega</h1>
      <div class="header-right-spacer"></div>
    </header>

    <!-- Conteúdo Scrollável -->
    <main class="main-content">
      <!-- Card de Informação do Pedido -->
      <div class="info-card">
        <div class="card-top-row">
          <span class="order-id">PEDIDO #{{ order.id }}</span>
          <span class="status-badge">
            <span class="dot"></span> {{ order.status }}
          </span>
        </div>

        <div class="divider"></div>

        <!-- Linha 1: Loja -->
        <div class="info-row">
          <div class="icon-circle">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--cor-texto-principal)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/>
            </svg>
          </div>
          <div class="row-texts">
            <p class="title-text">{{ order.loja.nome }}</p>
            <p class="subtitle-text">{{ order.loja.morada }}</p>
          </div>
        </div>

        <div class="divider"></div>

        <!-- Linha 2: Destino -->
        <div class="info-row">
          <div class="icon-circle">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--cor-texto-principal)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div class="row-texts">
            <p class="title-text">{{ order.destino.rua }}</p>
            <p class="subtitle-text">{{ order.destino.complemento }}</p>
          </div>
        </div>

        <div class="divider"></div>

        <!-- Linha 3: Produto -->
        <div class="info-row">
          <div class="icon-circle">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--cor-texto-principal)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="3.29 7 12 12 20.71 7"></polyline>
              <line x1="12" y1="22" x2="12" y2="12"></line>
            </svg>
          </div>
          <div class="row-texts">
            <p class="title-text">{{ order.produto.nome }}</p>
            <p class="subtitle-text">{{ order.produto.detalhe }}</p>
          </div>
        </div>
      </div>

      <!-- Mapa -->
      <div class="map-area">
        <iframe 
          width="100%" 
          height="100%" 
          frameborder="0" 
          style="border:0;" 
          src="https://maps.google.com/maps?q=Av.+Liberdade+190,+Lisboa&t=&z=14&ie=UTF8&iwloc=&output=embed" 
          allowfullscreen>
        </iframe>
        <div class="eta-pill">
          {{ order.distancia }} • {{ order.tempo }}
        </div>
      </div>
    </main>

    <!-- Botões de Ação Fixos -->
    <div class="action-buttons-wrapper">
      <button class="btn-primary-action" @click="startDelivery">Iniciar Entrega</button>
      <button class="btn-secondary-action" @click="contactClient">Contactar Cliente</button>
    </div>

    <!-- Menu Inferior -->
    <BottomNav active="entregas" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()

// Mock de dados locais
const order = ref({
  id: '8492',
  status: 'Pronto a recolher',
  loja: { nome: 'DECATHLON', morada: 'Rua Garrett 12, Lisboa' },
  destino: { rua: 'Av. Liberdade 190', complemento: 'Apartamento 4C • Destino' },
  produto: { nome: 'Sapatilhas Running', detalhe: 'Tamanho 42 • Caixa Média' },
  distancia: '2.4 km',
  tempo: '8 min'
})

const goBack = () => {
  router.go(-1)
}

const startDelivery = () => {
  router.push('/update-status')
}

const contactClient = () => {
  router.push('/contact-client')
}
</script>

<style scoped>
.delivery-detail-view {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--cor-fundo);
  /* padding bottom grande para os botões fixos e o bottom nav não taparem conteúdo final do scroll */
  padding-bottom: 260px; 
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

.detail-header .btn-back svg {
  width: 22px;
  height: 22px;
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
  width: 44px; /* mesmo tamanho do btn-back para manter o título perfeitamente centrado */
}

.main-content {
  padding: 8px 24px 24px;
}

.info-card {
  background-color: #D9D4CC;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 24px;
}

.info-card .card-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.info-card .card-top-row .order-id {
  font-size: 13px;
  font-weight: 800;
  color: var(--cor-texto-secundario);
}

.info-card .card-top-row .status-badge {
  background-color: #E8F5E9;
  color: #2E7D32;
  padding: 6px 14px;
  border-radius: 50px;
  font-size: 13px;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 6px;
}

.info-card .card-top-row .status-badge .dot {
  width: 6px;
  height: 6px;
  background-color: #2E7D32;
  border-radius: 50%;
}

.info-card .divider {
  height: 1px;
  background-color: rgba(26, 18, 8, 0.08); /* linha sutil na cor escura */
  margin: 16px 0;
}

.info-card .info-row {
  display: flex;
  align-items: center;
  gap: 16px;
}

.info-card .info-row .icon-circle {
  width: 44px;
  height: 44px;
  background-color: #F0EDE8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.info-card .info-row .row-texts .title-text {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 4px;
}

.info-card .info-row .row-texts .subtitle-text {
  font-size: 13px;
  color: var(--cor-texto-secundario);
}

.map-area {
  position: relative;
  height: 220px;
  border-radius: 16px;
  overflow: hidden;
  background-color: #C8D8E4;
  box-shadow: 0 4px 12px rgba(0,0,0,0.03);
}

.map-area .eta-pill {
  position: absolute;
  bottom: 16px;
  right: 16px;
  background-color: #FFFFFF;
  color: var(--cor-texto-principal);
  font-size: 13px;
  font-weight: 800;
  padding: 8px 16px;
  border-radius: 50px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.action-buttons-wrapper {
  position: fixed;
  bottom: 82px; /* Acima do BottomNav */
  left: 0;
  width: 100%;
  max-width: 430px;
  background-color: #FFFFFF;
  padding: 32px 24px 24px;
  border-top-left-radius: 28px;
  border-top-right-radius: 28px;
  box-shadow: 0 -4px 24px rgba(0,0,0,0.04);
  display: flex;
  flex-direction: column;
  gap: 12px;
  z-index: 90;
}

.action-buttons-wrapper .btn-primary-action {
  background-color: var(--cor-primaria);
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  width: 100%;
  padding: 18px;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s;
}

.action-buttons-wrapper .btn-primary-action:hover {
  background-color: #1a0f08;
}

.action-buttons-wrapper .btn-secondary-action {
  background-color: transparent;
  color: var(--cor-texto-principal);
  border: 1px solid rgba(26, 18, 8, 0.2);
  border-radius: 50px;
  width: 100%;
  padding: 17px; /* -1px do border */
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s;
}

.action-buttons-wrapper .btn-secondary-action:hover {
  background-color: #F0EDE8;
}

@media (min-width: 431px) {
  .action-buttons-wrapper {
    left: 50%;
    transform: translateX(-50%);
  }
}
</style>
