<template>
  <div class="perfil-container">
    <header class="header">
      <h1 class="header-title">PERFIL</h1>
    </header>
    <div class="header-separator"></div>

    <main class="content-scroll">
      <!-- Avatar & Info -->
      <section class="user-profile-section">
        <div class="avatar-container">
          <img v-if="localAvatar" :src="localAvatar" alt="Avatar" class="avatar-image" />
          <div v-else class="avatar-placeholder">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
        </div>
        <h2 class="user-name">{{ name }}</h2>
        <span class="user-role">{{ role }}</span>
      </section>

      <!-- Personal Info Card -->
      <section class="personal-info-card">
        <div class="info-row">
          <span class="info-label">EMAIL</span>
          <span class="info-value">{{ localEmail }}</span>
        </div>
        <div class="divider"></div>
        <div class="info-row">
          <span class="info-label">TELEMÓVEL</span>
          <span class="info-value">{{ localPhone }}</span>
        </div>
        <div class="divider"></div>
        <div class="info-row">
          <span class="info-label">VEÍCULO</span>
          <span class="info-value">{{ localVehicle }}</span>
        </div>
      </section>

      <!-- Stats Grid -->
      <section class="stats-grid">
        <div class="stat-item">
          <span class="stat-number">{{ deliveriesToday }}</span>
          <span class="stat-label">ENTREGAS<br>HOJE</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">{{ totalDeliveries }}</span>
          <span class="stat-label">CONCLUÍDAS</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">{{ rating }}</span>
          <span class="stat-label">AVALIAÇÃO</span>
        </div>
      </section>

      <!-- Actions List -->
      <section class="actions-list">
        <button class="action-btn" @click="goToEditProfile">
          <div class="action-left">
            <svg class="action-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
            <span class="action-text">Editar Perfil</span>
          </div>
          <svg class="chevron-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </button>

        <button class="action-btn" @click="goToNotifications">
          <div class="action-left">
            <div class="icon-wrapper">
              <svg class="action-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span v-if="hasUnreadNotifications" class="badge-dot"></span>
            </div>
            <span class="action-text">Notificações</span>
          </div>
          <svg class="chevron-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </button>

        <button class="action-btn logout-btn" @click="doLogout">
          <div class="action-left">
            <svg class="action-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span class="action-text">Terminar Sessão</span>
          </div>
        </button>
      </section>
    </main>

    <BottomNav active="perfil" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()

const props = defineProps({
  name: {
    type: String,
    default: 'João Silva'
  },
  role: {
    type: String,
    default: 'ESTAFETA'
  },
  email: {
    type: String,
    default: 'joao.silva@goeverywhere.com'
  },
  phone: {
    type: String,
    default: '+351 912 345 678'
  },
  vehicle: {
    type: String,
    default: 'Scooter Elétrica'
  },
  deliveriesToday: {
    type: Number,
    default: 12
  },
  totalDeliveries: {
    type: Number,
    default: 458
  },
  rating: {
    type: Number,
    default: 4.9
  },
  avatarUrl: {
    type: String,
    default: ''
  }
})

const localEmail = ref(props.email)
const localPhone = ref(props.phone)
const localVehicle = ref(props.vehicle)
const localAvatar = ref(props.avatarUrl)
const hasUnreadNotifications = ref(false)

onMounted(() => {
  const savedProfile = localStorage.getItem('user_profile')
  if (savedProfile) {
    const parsed = JSON.parse(savedProfile)
    localEmail.value = parsed.email || props.email
    localPhone.value = parsed.phone || props.phone
    localVehicle.value = parsed.vehicle || props.vehicle
    localAvatar.value = parsed.avatar || props.avatarUrl
  }

  const savedNotifs = localStorage.getItem('notifications_data')
  if (savedNotifs) {
    const notifs = JSON.parse(savedNotifs)
    hasUnreadNotifications.value = notifs.some(n => !n.read)
  } else {
    hasUnreadNotifications.value = true
  }
})

const goToEditProfile = () => {
  router.push('/profile/edit')
}

const goToNotifications = () => {
  router.push('/notifications')
}

const doLogout = () => {
  localStorage.removeItem('session_active')
  localStorage.removeItem('user_profile') // Opcional: limpar perfil no logout ou manter? Manter costuma ser melhor UX
  sessionStorage.removeItem('session_active')
  router.push('/')
}
</script>

<style scoped>
.perfil-container {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background-color: #EAE6DF;
  font-family: sans-serif;
  padding-bottom: 110px; /* Space for BottomNav */
}

/* Header */
.header {
  padding: 24px 20px 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #EAE6DF;
}

.header-title {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: #2C1A0E;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.header-separator {
  height: 1px;
  background-color: #DCD8D1;
  width: 100%;
}

/* Content */
.content-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 32px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Avatar Section */
.user-profile-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar-container {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 4px solid #FFFFFF;
  margin-bottom: 16px;
  overflow: hidden;
  background-color: #D9D4CC;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  color: #A39B91;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-name {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  color: #2C1A0E;
  margin-bottom: 4px;
}

.user-role {
  font-size: 12px;
  font-weight: 700;
  color: #8C867C;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Personal Info Card */
.personal-info-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
}

.info-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 0;
}

.info-label {
  font-size: 10px;
  font-weight: 800;
  color: #8C867C;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.info-value {
  font-size: 15px;
  font-weight: 500;
  color: #2C1A0E;
}

.divider {
  height: 1px;
  background-color: #D4D0C8;
  width: 100%;
  margin: 4px 0;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.stat-item {
  background-color: #E0DDD6;
  border-radius: 12px;
  padding: 16px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.stat-number {
  font-size: 24px;
  font-weight: 800;
  color: #2C1A0E;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 9px;
  font-weight: 800;
  color: #8C867C;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  line-height: 1.2;
}

/* Actions List */
.actions-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #FFFFFF;
  border: none;
  border-radius: 12px;
  padding: 16px;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
}

.action-btn:active {
  transform: scale(0.98);
}

.action-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.action-icon {
  color: #2C1A0E;
}

.action-text {
  font-size: 15px;
  font-weight: 700;
  color: #2C1A0E;
}

.chevron-icon {
  color: #8C867C;
}

.logout-btn .action-icon,
.logout-btn .action-text {
  color: #E53935;
}

.icon-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.badge-dot {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 8px;
  height: 8px;
  background-color: #E53935;
  border-radius: 50%;
  border: 2px solid #FFFFFF;
}
</style>
