<template>
  <div class="deliveries-view">
    <!-- Header Fixo -->
    <header class="app-header">
      <div class="header-content">
        <div class="user-info">
          <img :src="logoUrl" alt="GoEverywhere Sports" class="brand-logo" />
          <h1 class="user-name">João Silva</h1>
        </div>
        <div class="notification-btn" @click="goToNotifications">
          <svg class="bell-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span v-if="hasUnreadNotifications" class="notification-dot"></span>
        </div>
      </div>
    </header>

    <!-- Conteúdo Scrollável -->
    <main class="main-content">
      <!-- Stats Cards -->
      <div class="stats-row">
        <div class="stat-card">
          <span class="stat-label">TOTAL</span>
          <span class="stat-value text-dark">{{ String(totalOrders).padStart(2, '0') }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">CONCLUÍDAS</span>
          <span class="stat-value text-success">{{ String(completedOrders).padStart(2, '0') }}</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">RESTANTES</span>
          <span class="stat-value text-danger">{{ String(remainingOrders).padStart(2, '0') }}</span>
        </div>
      </div>

      <!-- Entrega Em Curso -->
      <section class="delivery-section">
        <div class="section-header">
          <h2>Entrega Em Curso</h2>
          <span class="date-label">Hoje</span>
        </div>

        <div class="delivery-card active-card">
          <div class="card-header">
            <div class="header-left">
              <h3 class="store-name">SPORTS DIRECT</h3>
              <p class="store-address">R. Quinta de Passos 133, Braga</p>
            </div>
            <div class="header-right">
              <span class="badge in-progress">EM CURSO</span>
              <span class="time-badge">25min</span>
            </div>
          </div>
          
          <div class="card-details">
            <div class="detail-item">
              <span class="detail-label">PRIORIDADE</span>
              <div class="priority-bar">
                <span class="segment filled" v-for="n in 7" :key="'p1-'+n"></span>
              </div>
            </div>
            <div class="detail-item align-right">
              <span class="detail-label">STATUS</span>
              <span class="status-text">A Caminho</span>
            </div>
          </div>

          <div class="card-actions">
            <button @click="goToDetail(1)" class="btn-primary-card">Continuar Entrega</button>
            <button @click="goToMap({ id: 1, name: 'SPORTS DIRECT', address: 'R. Quinta de Passos 133, Braga' })" class="btn-map">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      <!-- Entregas Atribuídas -->
      <section class="delivery-section">
        <div class="section-header">
          <h2>Entregas Atribuídas</h2>
          <span class="date-label">Hoje</span>
        </div>

        <div class="delivery-card" v-for="delivery in pendingDeliveries" :key="delivery.id">
          <div class="card-header">
            <div class="header-left">
              <h3 class="store-name">{{ delivery.name }}</h3>
              <p class="store-address">{{ delivery.address }}</p>
            </div>
          </div>
          
          <div class="card-details">
            <div class="detail-item">
              <span class="detail-label">PRIORIDADE</span>
              <div class="priority-bar">
                <span class="segment" 
                      :class="{ filled: n <= delivery.priority }" 
                      v-for="n in 7" :key="'p2-'+delivery.id+'-'+n"></span>
              </div>
            </div>
            <div class="detail-item align-right">
              <span class="detail-label">STATUS</span>
              <span class="status-text">{{ delivery.status }}</span>
            </div>
          </div>

          <div class="card-actions">
            <button @click="goToDetail(delivery.id)" class="btn-primary-card">Ver Detalhes</button>
            <button @click="goToMap(delivery)" class="btn-map">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </button>
          </div>
        </div>
      </section>
    </main>

    <!-- Menu Inferior -->
    <BottomNav active="entregas" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'
import logoUrl from '../../../BO/public/images/logos/goeverywhere.png'

const router = useRouter()

// Notificações Unread Logic
const hasUnreadNotifications = ref(false)

onMounted(() => {
  const saved = localStorage.getItem('notifications_data')
  if (saved) {
    const notifs = JSON.parse(saved)
    hasUnreadNotifications.value = notifs.some(n => !n.read)
  } else {
    // Se não há dados, assume que os mocks iniciais têm não lidas
    hasUnreadNotifications.value = true
  }
})

// Entrega em curso (mock — será substituído por dados do Strapi)
const activeDelivery = ref({
  id: 1,
  name: 'SPORTS DIRECT',
  address: 'R. Quinta de Passos 133, Braga',
  priority: 7,
  status: 'A Caminho',
  isDelivered: false
})

const pendingDeliveries = ref([
  {
    id: 2,
    name: 'DECATHLON',
    address: 'Av. Arq.º Fernando Távora nº 1343, Porto',
    priority: 5,
    status: 'Atribuída',
    isDelivered: false
  },
  {
    id: 3,
    name: 'JD Sports',
    address: 'Av. Dom João II 40, Lisboa',
    priority: 3,
    status: 'Atribuída',
    isDelivered: false
  }
])

// ─── Stats dinâmicas ─────────────────────────────────
const allOrders = computed(() => [
  activeDelivery.value,
  ...pendingDeliveries.value
])

const totalOrders     = computed(() => allOrders.value.length)
const completedOrders = computed(() => allOrders.value.filter(o => o.isDelivered).length)
const remainingOrders = computed(() => totalOrders.value - completedOrders.value)

// ─── Navegação ────────────────────────────────────────
const goToDetail = (id) => router.push(`/deliveries/${id}`)

const goToNotifications = () => router.push('/notifications')

const goToMap = (delivery) => {
  router.push({
    name: 'navigate-store',
    query: {
      storeName:  delivery.name,
      storeAddress: delivery.address,
      deliveryId: delivery.id
    }
  })
}
</script>

<style scoped>
.deliveries-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background-color: var(--cor-fundo);
  /* Espaço para o BottomNav fixo não tapar o último card */
  padding-bottom: 110px; 
}

.app-header {
  position: sticky;
  top: 0;
  background-color: var(--cor-fundo);
  padding: 24px 24px 16px;
  z-index: 50;
}

.app-header .header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-header .user-info .brand-logo {
  height: 24px;
  width: auto;
  object-fit: contain;
  margin-bottom: 2px;
}

.app-header .user-info .user-name {
  font-size: 26px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.app-header .notification-btn {
  position: relative;
  width: 44px;
  height: 44px;
  background-color: #E2DDD5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  cursor: pointer;
}

.app-header .notification-btn .bell-icon {
  width: 22px;
  height: 22px;
}

.app-header .notification-btn .notification-dot {
  position: absolute;
  top: 10px;
  right: 12px;
  width: 8px;
  height: 8px;
  background-color: var(--cor-erro);
  border-radius: 50%;
  border: 1.5px solid #E2DDD5;
}

.main-content {
  padding: 0 24px 24px;
}

.stats-row {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
}

.stats-row .stat-card {
  flex: 1;
  background-color: #D9D4CC;
  border-radius: 12px;
  padding: 16px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.stats-row .stat-card .stat-label {
  font-size: 9px;
  font-weight: 700;
  color: var(--cor-texto-secundario);
  margin-bottom: 4px;
}

.stats-row .stat-card .stat-value {
  font-size: 28px;
  font-weight: 800;
}

.stats-row .stat-card .stat-value.text-dark { color: var(--cor-texto-principal); }
.stats-row .stat-card .stat-value.text-success { color: var(--cor-sucesso); }
.stats-row .stat-card .stat-value.text-danger { color: var(--cor-erro); }

.delivery-section {
  margin-bottom: 32px;
}

.delivery-section .section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.delivery-section .section-header h2 {
  font-size: 15px;
  font-weight: 600;
  color: var(--cor-texto-principal);
}

.delivery-section .section-header .date-label {
  font-size: 13px;
  color: var(--cor-texto-secundario);
}

.delivery-card {
  background-color: #FFFFFF;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.03);
}

.delivery-card.active-card {
  border: 2px solid var(--cor-primaria);
}

.delivery-card .card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.delivery-card .card-header .header-left {
  flex: 1;
  padding-right: 12px;
}

.delivery-card .card-header .header-left .store-name {
  font-size: 16px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  text-transform: uppercase;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
}

.delivery-card .card-header .header-left .store-address {
  font-size: 13px;
  color: var(--cor-texto-secundario);
  line-height: 1.4;
}

.delivery-card .card-header .header-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.delivery-card .card-header .header-right .badge {
  font-size: 10px;
  font-weight: 800;
  padding: 4px 8px;
  border-radius: 6px;
}

.delivery-card .card-header .header-right .badge.in-progress {
  background-color: var(--cor-primaria);
  color: white;
}

.delivery-card .card-header .header-right .time-badge {
  font-size: 11px;
  font-weight: 800;
  background-color: #F0EDE8;
  color: var(--cor-texto-principal);
  padding: 4px 8px;
  border-radius: 6px;
}

.delivery-card .card-details {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
}

.delivery-card .card-details .detail-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.delivery-card .card-details .detail-item.align-right {
  align-items: flex-end;
}

.delivery-card .card-details .detail-item .detail-label {
  font-size: 10px;
  font-weight: 800;
  color: #A39B91;
}

.delivery-card .card-details .detail-item .status-text {
  font-size: 13px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.delivery-card .card-details .detail-item .priority-bar {
  display: flex;
  gap: 4px;
}

.delivery-card .card-details .detail-item .priority-bar .segment {
  width: 14px;
  height: 6px;
  background-color: #E2DDD5;
  border-radius: 4px;
}

.delivery-card .card-details .detail-item .priority-bar .segment.filled {
  background-color: var(--cor-primaria);
}

.delivery-card .card-actions {
  display: flex;
  gap: 12px;
}

.delivery-card .card-actions .btn-primary-card {
  flex: 1;
  background-color: var(--cor-primaria);
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 15px;
  font-weight: 700;
  padding: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.delivery-card .card-actions .btn-primary-card:hover {
  background-color: #1a0f08;
}

.delivery-card .card-actions .btn-map {
  width: 52px;
  height: 52px;
  background-color: #FFFFFF;
  border: 1px solid #E0DDD6;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s;
}

.delivery-card .card-actions .btn-map svg {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
}

.delivery-card .card-actions .btn-map:hover {
  background-color: #F0EDE8;
}
</style>
