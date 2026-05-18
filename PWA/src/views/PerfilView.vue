<template>
  <div class="perfil-view">

    <!-- Hero -->
    <div class="hero">
      <div class="avatar-wrap">
        <img v-if="avatarUrl" :src="avatarUrl" alt="Avatar" class="avatar-img" />
        <div v-else class="avatar-initials">{{ initials }}</div>
        <span class="status-dot" :class="`status-dot--${courierStatus}`"></span>
      </div>
      <h2 class="courier-name">{{ courierName }}</h2>
      <span class="courier-role">Estafeta</span>
    </div>

    <main class="main-content">

      <!-- Info card -->
      <div class="info-card">
        <div class="info-row">
          <span class="info-label">Email</span>
          <span class="info-val">{{ email ?? '—' }}</span>
        </div>
        <div class="divider"></div>
        <div class="info-row">
          <span class="info-label">Estado</span>
          <span class="info-val status-text" :class="`status-text--${courierStatus}`">{{ STATUS_LABELS[courierStatus] ?? '—' }}</span>
        </div>
      </div>

      <!-- Actions -->
      <div class="actions-card">
        <button class="action-row" @click="router.push('/profile/edit')">
          <div class="action-left">
            <div class="action-icon-wrap">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 20h9"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
              </svg>
            </div>
            <span class="action-label">Editar Perfil</span>
          </div>
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </button>

        <div class="action-divider"></div>

        <button class="action-row" @click="router.push('/notifications')">
          <div class="action-left">
            <div class="action-icon-wrap">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </div>
            <span class="action-label">Notificações</span>
          </div>
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </button>

        <div class="action-divider"></div>

        <button class="action-row action-row--danger" @click="doLogout">
          <div class="action-left">
            <div class="action-icon-wrap action-icon-wrap--danger">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </div>
            <span class="action-label">Terminar Sessão</span>
          </div>
        </button>
      </div>

      <p class="version-label">GoEverywhere Sports · v2.4</p>

    </main>

    <BottomNav active="perfil" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'
import { mediaUrl, courierService } from '../services/api'

const router = useRouter()

const STATUS_LABELS = {
  disponivel: 'Disponível',
  ocupado:    'Ocupado',
  offline:    'Offline'
}

const profile      = ref(null)
const courierStatus = ref('offline')

const courierName = computed(() => {
  return profile.value?.user?.username ?? profile.value?.user?.email ?? 'Estafeta'
})

const email = computed(() => profile.value?.user?.email ?? null)

const initials = computed(() => {
  return courierName.value.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?'
})

const avatarUrl = computed(() => {
  const av = profile.value?.avatar
  if (!av) return null
  const url = av.url ?? av.formats?.thumbnail?.url ?? null
  return url ? mediaUrl(url) : null
})

onMounted(() => {
  try {
    const raw = localStorage.getItem('pwa_courier_profile')
    if (raw) {
      const p = JSON.parse(raw)
      profile.value      = p
      courierStatus.value = p.courierStatus ?? 'offline'
    }
  } catch {}
})

async function doLogout() {
  try {
    const raw = localStorage.getItem('pwa_courier_profile')
    if (raw) {
      const p = JSON.parse(raw)
      if (p.documentId) {
        await courierService.updateStatus(p.documentId, 'offline')
        await courierService.updateLocation(p.documentId, null, null)
      }
    }
  } catch {}
  localStorage.removeItem('pwa_jwt')
  localStorage.removeItem('pwa_courier_profile')
  router.push('/')
}
</script>

<style scoped>
.perfil-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: var(--cor-fundo);
  padding-bottom: 100px;
}

/* ── Hero ───────────────────────────────────────────────── */
.hero {
  background: linear-gradient(170deg, #1a0d06 0%, #2C1A0E 55%, #3d2514 100%);
  padding: 64px 24px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.avatar-wrap {
  position: relative;
  width: 88px;
  height: 88px;
  margin-bottom: 4px;
}

.avatar-img {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid rgba(234,207,168,0.3);
}

.avatar-initials {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: rgba(234,207,168,0.12);
  border: 3px solid rgba(234,207,168,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 900;
  color: #EACFA8;
}

.status-dot {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2.5px solid #2C1A0E;
  background: #6B7280;
}

.status-dot--disponivel { background: #10B981; }
.status-dot--ocupado    { background: #F59E0B; }
.status-dot--offline    { background: #6B7280; }

.courier-name {
  font-size: 22px;
  font-weight: 900;
  color: #FDFAF6;
  letter-spacing: -0.3px;
}

.courier-role {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: rgba(234,207,168,0.6);
}

/* ── Main ───────────────────────────────────────────────── */
.main-content {
  padding: 24px 24px 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* ── Info card ──────────────────────────────────────────── */
.info-card {
  background: #fff;
  border-radius: 20px;
  padding: 4px 20px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
}

.info-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--cor-texto-secundario);
}

.info-val {
  font-size: 14px;
  font-weight: 700;
  color: var(--cor-texto-principal);
}

.status-text--disponivel { color: #10B981; }
.status-text--ocupado    { color: #F59E0B; }
.status-text--offline    { color: #6B7280; }

.divider {
  height: 1px;
  background: rgba(26,18,8,0.05);
}

/* ── Actions card ───────────────────────────────────────── */
.actions-card {
  background: #fff;
  border-radius: 20px;
  padding: 4px 20px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}

.action-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 16px 0;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  color: var(--cor-texto-principal);
  transition: opacity 0.15s;
}

.action-row:active { opacity: 0.7; }

.action-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.action-icon-wrap {
  width: 36px;
  height: 36px;
  background: #F0EDE8;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
}

.action-icon-wrap--danger {
  background: #FEE2E2;
  color: #B91C1C;
}

.action-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--cor-texto-principal);
}

.action-row--danger .action-label { color: #B91C1C; }

.action-divider {
  height: 1px;
  background: rgba(26,18,8,0.05);
}

/* ── Version ────────────────────────────────────────────── */
.version-label {
  text-align: center;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #C4BDB6;
  padding: 8px 0 16px;
}
</style>
