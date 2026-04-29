<template>
  <div class="editar-perfil-container">
    <header class="header">
      <button class="back-btn" @click="goBack">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 12H5"/>
          <polyline points="12 19 5 12 12 5"/>
        </svg>
      </button>
      <h1 class="header-title">PERFIL</h1>
      <div class="header-spacer"></div>
    </header>
    <div class="header-separator"></div>

    <!-- Success Message Toast -->
    <div v-if="showSuccess" class="success-toast">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
      <span>Alterações guardadas com sucesso!</span>
    </div>

    <main class="content-scroll">
      <!-- User Info Top -->
      <section class="user-info-top">
        <h2 class="user-name">{{ name }}</h2>
        <span class="user-role">{{ role }}</span>
      </section>

      <!-- Avatar Section -->
      <section class="avatar-section">
        <div class="avatar-wrapper" @click="showActionSheet = true">
          <div class="avatar-container">
            <img v-if="localAvatar" :src="localAvatar" alt="Avatar" class="avatar-image" />
            <div v-else class="avatar-placeholder">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
          </div>
          <div class="camera-badge">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
              <circle cx="12" cy="13" r="3"/>
            </svg>
          </div>
        </div>
        <span class="change-photo-label" @click="showActionSheet = true">ALTERAR FOTO</span>

        <!-- Hidden Inputs for Photo -->
        <input ref="cameraInput" type="file" accept="image/*" capture="user" style="display:none" @change="handlePhotoUpload" />
        <input ref="galleryInput" type="file" accept="image/*" style="display:none" @change="handlePhotoUpload" />

        <!-- Action Sheet Overlay -->
        <div v-if="showActionSheet" class="action-sheet-overlay" @click="showActionSheet = false">
          <div class="action-sheet" @click.stop>
            <div class="action-sheet-header">
              <div class="drag-handle"></div>
              <h3>Alterar Foto de Perfil</h3>
            </div>
            <div class="action-options">
              <button class="action-item" @click="triggerCamera">
                <div class="action-icon-bg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
                    <circle cx="12" cy="13" r="3"/>
                  </svg>
                </div>
                <span>Tirar Foto</span>
              </button>
              <button class="action-item" @click="triggerGallery">
                <div class="action-icon-bg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                </div>
                <span>Escolher da Galeria</span>
              </button>
            </div>
            <button class="cancel-btn-sheet" @click="showActionSheet = false">Cancelar</button>
          </div>
        </div>
      </section>

      <!-- Editable Personal Info Card -->
      <section class="personal-info-card">
        <div class="form-group">
          <label class="info-label">EMAIL</label>
          <div class="input-wrapper">
            <input type="email" v-model="form.email" class="custom-input" />
            <svg class="edit-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
          </div>
        </div>
        
        <div class="divider"></div>
        
        <div class="form-group">
          <label class="info-label">TELEMÓVEL</label>
          <div class="input-wrapper">
            <input type="tel" v-model="form.phone" class="custom-input" />
            <svg class="edit-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
          </div>
        </div>

        <div class="divider"></div>

        <div class="form-group">
          <label class="info-label">VEÍCULO</label>
          <div class="input-wrapper">
            <input type="text" v-model="form.vehicle" class="custom-input" />
            <svg class="edit-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
          </div>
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

      <!-- CTA Button -->
      <button class="save-btn" @click="handleSave">Guardar Alterações</button>
    </main>

    <BottomNav active="perfil" @navigate-tab="(tab) => $emit('navigate-tab', tab)" />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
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

const emit = defineEmits(['save-changes', 'change-photo', 'navigate-tab'])

const form = ref({
  email: props.email,
  phone: props.phone,
  vehicle: props.vehicle
})

const localAvatar = ref(props.avatarUrl)
const showActionSheet = ref(false)
const showSuccess = ref(false)
const cameraInput = ref(null)
const galleryInput = ref(null)

onMounted(() => {
  const savedProfile = localStorage.getItem('user_profile')
  if (savedProfile) {
    const parsed = JSON.parse(savedProfile)
    form.value.email = parsed.email || props.email
    form.value.phone = parsed.phone || props.phone
    form.value.vehicle = parsed.vehicle || props.vehicle
    localAvatar.value = parsed.avatar || props.avatarUrl
  }
})

const goBack = () => {
  router.back()
}

// Photo Actions
const triggerCamera = () => {
  showActionSheet.value = false
  cameraInput.value.click()
}

const triggerGallery = () => {
  showActionSheet.value = false
  galleryInput.value.click()
}

const handlePhotoUpload = (event) => {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    localAvatar.value = e.target.result
  }
  reader.readAsDataURL(file)
}

// Sync form with props if they change externally
watch(() => props.email, (newVal) => { if (!localStorage.getItem('user_profile')) form.value.email = newVal })
watch(() => props.phone, (newVal) => { if (!localStorage.getItem('user_profile')) form.value.phone = newVal })
watch(() => props.vehicle, (newVal) => { if (!localStorage.getItem('user_profile')) form.value.vehicle = newVal })

const handleSave = () => {
  const profileData = {
    email: form.value.email,
    phone: form.value.phone,
    vehicle: form.value.vehicle,
    avatar: localAvatar.value
  }

  // Persistir no localStorage
  localStorage.setItem('user_profile', JSON.stringify(profileData))

  emit('save-changes', profileData)
  
  // Mostrar mensagem de sucesso
  showSuccess.value = true
  
  // Voltar ao perfil após um pequeno delay para o utilizador ver a mensagem
  setTimeout(() => {
    router.back()
  }, 1500)
}
</script>

<style scoped>
.editar-perfil-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #EAE6DF;
  font-family: sans-serif;
  padding-bottom: 96px;
}

/* Header */
.header {
  padding: 24px 20px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #EAE6DF;
}

.back-btn {
  background: none;
  border: none;
  color: #2C1A0E;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
}

.header-title {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: #2C1A0E;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.header-spacer {
  width: 32px; /* to balance the flex layout with the back button */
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
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* User Info Top */
.user-info-top {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.user-name {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  color: #2C1A0E;
}

.user-role {
  font-size: 12px;
  font-weight: 700;
  color: #8C867C;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Avatar Section */
.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.avatar-wrapper {
  position: relative;
  cursor: pointer;
}

.avatar-container {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 4px solid #FFFFFF;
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

.camera-badge {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #2C1A0E;
  border: 2px solid #EAE6DF;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #FFFFFF;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.change-photo-label {
  font-size: 10px;
  font-weight: 800;
  color: #8C867C;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
}

/* Editable Personal Info Card */
.personal-info-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 0;
}

.info-label {
  font-size: 10px;
  font-weight: 800;
  color: #8C867C;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background-color: #FFFFFF;
  border-radius: 12px;
  overflow: hidden;
}

.custom-input {
  width: 100%;
  border: none;
  background: transparent;
  padding: 12px 40px 12px 16px;
  font-size: 15px;
  font-weight: 500;
  color: #2C1A0E;
  font-family: inherit;
  outline: none;
}

.edit-icon {
  position: absolute;
  right: 16px;
  color: #2C1A0E;
  pointer-events: none; /* Let clicks pass through to input */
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

/* CTA Button */
.save-btn {
  width: 100%;
  background-color: #2C1A0E;
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  padding: 18px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.1s ease, background-color 0.2s ease;
  margin-top: 8px;
}

.save-btn:active {
  transform: scale(0.98);
  background-color: #1a0f08;
}

/* Action Sheet Styles */
.action-sheet-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 1000;
  display: flex;
  align-items: flex-end;
  animation: fadeIn 0.3s ease;
}

.action-sheet {
  width: 100%;
  background-color: #FFFFFF;
  border-radius: 24px 24px 0 0;
  padding: 16px 20px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: slideUp 0.3s ease;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
}

.action-sheet-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.drag-handle {
  width: 36px;
  height: 4px;
  background-color: #E0DDD6;
  border-radius: 2px;
}

.action-sheet-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: #2C1A0E;
}

.action-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background: none;
  border: none;
  padding: 16px;
  border-radius: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
  text-align: left;
}

.action-item:active {
  background-color: #F8F6F3;
}

.action-icon-bg {
  width: 44px;
  height: 44px;
  background-color: #F0EDE8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2C1A0E;
}

.action-item span {
  font-size: 15px;
  font-weight: 700;
  color: #2C1A0E;
}

.cancel-btn-sheet {
  background-color: #F0EDE8;
  border: none;
  border-radius: 50px;
  padding: 16px;
  font-size: 15px;
  font-weight: 800;
  color: #8C867C;
  cursor: pointer;
  margin-top: 4px;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

/* Success Toast */
.success-toast {
  position: fixed;
  top: 80px;
  left: 20px;
  right: 20px;
  background-color: #4CAF50;
  color: white;
  padding: 16px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 2000;
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
  font-weight: 700;
  font-size: 14px;
  animation: slideDown 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes slideDown {
  from { transform: translateY(-20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
</style>
