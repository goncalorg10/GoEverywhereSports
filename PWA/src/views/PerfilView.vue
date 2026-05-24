<template>
  <div class="perfil-view">

    <!-- Dark hero -->
    <div class="hero">
      <div class="hero-top-row">
        <span class="hero-badge">PERFIL</span>
        <span class="status-pill" :class="`status-pill--${courierStatus}`">
          <span class="status-pip"></span>
          {{ STATUS_LABELS[courierStatus] ?? '—' }}
        </span>
        <NotifBell />
      </div>

      <div class="avatar-wrap">
        <img v-if="avatarUrl" :src="avatarUrl" alt="Avatar" class="avatar-img" />
        <div v-else class="avatar-initials">{{ initials }}</div>
        <span class="status-dot" :class="`status-dot--${courierStatus}`"></span>
      </div>

      <h2 class="courier-name">{{ courierName }}</h2>
      <span class="courier-role">Estafeta · GoEverywhere Sports</span>

      <!-- Stat strip -->
      <div class="hero-stat-strip">
        <div class="hero-stat">
          <span class="hero-stat-val">{{ totalDeliveries ?? '—' }}</span>
          <span class="hero-stat-lbl">Entregas</span>
        </div>
        <div class="hero-stat-div"></div>
        <div class="hero-stat">
          <span class="hero-stat-val">{{ memberSince }}</span>
          <span class="hero-stat-lbl">Membro desde</span>
        </div>
        <div class="hero-stat-div"></div>
        <div class="hero-stat">
          <span class="hero-stat-val">{{ vehicleLabel }}</span>
          <span class="hero-stat-lbl">Veículo</span>
        </div>
      </div>
    </div>

    <main class="main-content">

      <!-- Info card -->
      <div class="section-card">
        <div class="section-header">
          <p class="section-title">INFORMAÇÃO</p>
          <button v-if="!editing" class="btn-edit" @click="startEdit">
            <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
            Editar
          </button>
          <div v-else class="edit-actions">
            <button class="btn-cancel" @click="cancelEdit">Cancelar</button>
            <button class="btn-save" :disabled="saving" @click="doSave">
              {{ saving ? '…' : 'Guardar' }}
            </button>
          </div>
        </div>

        <!-- Email -->
        <div class="info-row">
          <div class="info-row-left">
            <div class="row-icon">
              <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div class="row-text">
              <span class="row-label">Email</span>
              <input v-if="editing" v-model="form.email" type="email" class="row-input" />
              <span v-else class="row-val">{{ email ?? '—' }}</span>
            </div>
          </div>
        </div>

        <div class="row-divider"></div>

        <!-- Telemóvel -->
        <div class="info-row">
          <div class="info-row-left">
            <div class="row-icon">
              <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.44 2 2 0 0 1 3.57 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16z"/>
              </svg>
            </div>
            <div class="row-text">
              <span class="row-label">Telemóvel</span>
              <input v-if="editing" v-model="form.phone" type="tel" class="row-input" placeholder="—" />
              <span v-else class="row-val">{{ phone || '—' }}</span>
            </div>
          </div>
        </div>

        <div class="row-divider"></div>

        <!-- Veículo -->
        <div class="info-row">
          <div class="info-row-left">
            <div class="row-icon">
              <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                <rect x="1" y="3" width="15" height="13" rx="2"/>
                <path d="M16 8h4l3 3v5h-7V8z"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <div class="row-text">
              <span class="row-label">Veículo</span>
              <input v-if="editing" v-model="form.vehicle" type="text" class="row-input" placeholder="—" />
              <span v-else class="row-val">{{ vehicle || '—' }}</span>
            </div>
          </div>
        </div>

        <div class="row-divider"></div>

        <!-- Localização (read-only always) -->
        <div class="info-row">
          <div class="info-row-left">
            <div class="row-icon">
              <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="row-text">
              <span class="row-label">Localização</span>
              <span class="row-val">{{ locationLabel }}</span>
            </div>
          </div>
        </div>

        <p v-if="saveError" class="save-error">{{ saveError }}</p>
      </div>

      <!-- Actions card — only logout -->
      <div class="section-card section-card--actions">
        <button class="action-row action-row--danger" @click="doLogout">
          <div class="action-left">
            <div class="action-icon action-icon--danger">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </div>
            <span class="action-label action-label--danger">Terminar Sessão</span>
          </div>
        </button>
      </div>

      <p class="version-label">GoEverywhere Sports · v2.4</p>

    </main>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { mediaUrl, courierService, authService } from '../services/api'
import NotifBell from '../components/NotifBell.vue'

const router = useRouter()

const STATUS_LABELS = {
  disponivel: 'Disponível',
  ocupado:    'Ocupado',
  offline:    'Offline'
}

const profile         = ref(null)
const courierStatus   = ref('offline')
const totalDeliveries = ref(null)
const phone           = ref('')
const vehicle         = ref('')
const loading         = ref(true)

const editing   = ref(false)
const saving    = ref(false)
const saveError = ref('')
const form      = ref({ email: '', phone: '', vehicle: '' })

const courierName = computed(() =>
  profile.value?.user?.username ?? profile.value?.user?.email ?? 'Estafeta'
)

const email = computed(() => profile.value?.user?.email ?? null)

const initials = computed(() =>
  courierName.value.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?'
)

const avatarUrl = computed(() => {
  const av = profile.value?.avatar
  if (!av) return null
  const url = av.formats?.small?.url ?? av.formats?.thumbnail?.url ?? av.url ?? null
  return url ? mediaUrl(url) : null
})

const locationLabel = computed(() => {
  const lat = profile.value?.latitude
  const lng = profile.value?.longitude
  if (!lat || !lng) return 'Não disponível'
  return `${parseFloat(lat).toFixed(4)}, ${parseFloat(lng).toFixed(4)}`
})

const vehicleLabel = computed(() => vehicle.value || '—')

const memberSince = computed(() => {
  const createdAt = profile.value?.createdAt
  if (!createdAt) return '—'
  return new Date(createdAt).toLocaleDateString('pt-PT', { month: 'short', year: 'numeric' }).toUpperCase()
})

onMounted(async () => {
  // load from localStorage immediately for instant render
  try {
    const raw = localStorage.getItem('pwa_courier_profile')
    if (raw) {
      const p = JSON.parse(raw)
      profile.value       = p
      courierStatus.value = p.courierStatus ?? 'offline'
      totalDeliveries.value = typeof p.totalDeliveries === 'number' ? p.totalDeliveries : null
    }
    const prefs = JSON.parse(localStorage.getItem('pwa_local_prefs') || '{}')
    phone.value   = prefs.phone   ?? ''
    vehicle.value = prefs.vehicle ?? ''
  } catch {}

  // then fetch fresh data from Strapi
  try {
    const res = await courierService.getMyProfile()
    const fresh = (res.data ?? [])[0] ?? null
    if (fresh) {
      profile.value       = fresh
      courierStatus.value = fresh.courierStatus ?? 'offline'
      totalDeliveries.value = typeof fresh.totalDeliveries === 'number' ? fresh.totalDeliveries : null
      // keep phone/vehicle from strapi if available
      if (fresh.phone)   phone.value   = fresh.phone
      if (fresh.vehicle) vehicle.value = fresh.vehicle
      // refresh localStorage cache
      localStorage.setItem('pwa_courier_profile', JSON.stringify(fresh))
    }
  } catch (e) {
    console.error('Erro ao carregar perfil:', e)
  } finally {
    loading.value = false
  }
})

function startEdit() {
  form.value = { email: email.value ?? '', phone: phone.value, vehicle: vehicle.value }
  saveError.value = ''
  editing.value = true
}

function cancelEdit() {
  editing.value = false
  saveError.value = ''
}

async function doSave() {
  if (saving.value) return
  saving.value = true
  saveError.value = ''
  try {
    const userId    = profile.value?.user?.id
    const profileId = profile.value?.documentId

    await Promise.all([
      userId && form.value.email !== email.value
        ? authService.updateMe(userId, { email: form.value.email })
        : Promise.resolve(),
      profileId
        ? courierService.updateProfile(profileId, { phone: form.value.phone, vehicle: form.value.vehicle })
        : Promise.resolve()
    ])

    // apply locally
    phone.value   = form.value.phone
    vehicle.value = form.value.vehicle
    if (profile.value?.user) profile.value.user.email = form.value.email
    const cached = JSON.parse(localStorage.getItem('pwa_courier_profile') || '{}')
    localStorage.setItem('pwa_courier_profile', JSON.stringify({ ...cached, phone: phone.value, vehicle: vehicle.value }))
    localStorage.setItem('pwa_local_prefs', JSON.stringify({ phone: phone.value, vehicle: vehicle.value }))

    editing.value = false
  } catch (e) {
    saveError.value = 'Erro ao guardar. Tenta novamente.'
    console.error(e)
  } finally {
    saving.value = false
  }
}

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
  padding-bottom: 120px;
}

/* ── Hero ── */
.hero {
  background: linear-gradient(170deg, #1a0d06 0%, #2C1A0E 60%, #3d2514 100%);
  padding: 56px 24px 28px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.hero-top-row {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.hero-badge {
  font-size: 10px; font-weight: 800; letter-spacing: 1.5px;
  color: rgba(234,207,168,0.4);
}

.status-pill {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 11px; font-weight: 700;
  padding: 5px 12px;
  border-radius: 99px;
}

.status-pip {
  width: 7px; height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-pill--disponivel { background: rgba(16,185,129,0.15); color: #34D399; }
.status-pill--disponivel .status-pip { background: #10B981; }

.status-pill--ocupado { background: rgba(245,158,11,0.15); color: #FBB534; }
.status-pill--ocupado .status-pip { background: #F59E0B; }

.status-pill--offline { background: rgba(107,114,128,0.2); color: #9CA3AF; }
.status-pill--offline .status-pip { background: #6B7280; }

/* Avatar */
.avatar-wrap {
  position: relative;
  width: 96px; height: 96px;
  margin-bottom: 8px;
}

.avatar-img {
  width: 96px; height: 96px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid rgba(234,207,168,0.25);
}

.avatar-initials {
  width: 96px; height: 96px;
  border-radius: 50%;
  background: rgba(234,207,168,0.1);
  border: 3px solid rgba(234,207,168,0.2);
  display: flex; align-items: center; justify-content: center;
  font-size: 30px; font-weight: 900;
  color: #EACFA8;
}

.status-dot {
  position: absolute; bottom: 4px; right: 4px;
  width: 16px; height: 16px;
  border-radius: 50%;
  border: 3px solid #2C1A0E;
  background: #6B7280;
}
.status-dot--disponivel { background: #10B981; }
.status-dot--ocupado    { background: #F59E0B; }
.status-dot--offline    { background: #6B7280; }

.courier-name {
  font-size: 24px; font-weight: 900; letter-spacing: -0.3px;
  color: #FDFAF6;
  margin-top: 2px;
}

.courier-role {
  font-size: 11px; font-weight: 600; letter-spacing: 0.3px;
  color: rgba(234,207,168,0.45);
}

/* Stat strip */
.hero-stat-strip {
  display: flex;
  align-items: center;
  width: 100%;
  background: rgba(234,207,168,0.07);
  border: 1px solid rgba(234,207,168,0.1);
  border-radius: 18px;
  padding: 16px 0;
  margin-top: 20px;
}

.hero-stat {
  flex: 1;
  display: flex; flex-direction: column; align-items: center; gap: 3px;
}

.hero-stat-val {
  font-size: 20px; font-weight: 900;
  color: #EACFA8;
  line-height: 1;
}

.hero-stat-lbl {
  font-size: 9px; font-weight: 600; letter-spacing: 0.3px;
  color: rgba(234,207,168,0.4);
}

.hero-stat-div {
  width: 1px; height: 32px;
  background: rgba(234,207,168,0.12);
}

/* ── Main ── */
.main-content {
  padding: 20px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* ── Section card ── */
.section-card {
  background: #fff;
  border-radius: 20px;
  padding: 6px 18px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0 2px;
}

.section-title {
  font-size: 10px; font-weight: 800; letter-spacing: 0.8px;
  color: var(--cor-texto-secundario);
}

.btn-edit {
  display: inline-flex; align-items: center; gap: 5px;
  background: #F5F2EE; border: none;
  border-radius: 99px; padding: 5px 12px;
  font-size: 11px; font-weight: 700;
  color: #6B4226; cursor: pointer;
  font-family: inherit;
  transition: background 0.15s;
}
.btn-edit:active { background: #EDE9E3; }

.edit-actions { display: flex; gap: 8px; }

.btn-cancel {
  background: none; border: 1px solid rgba(44,26,14,0.15);
  border-radius: 99px; padding: 5px 12px;
  font-size: 11px; font-weight: 700;
  color: var(--cor-texto-secundario); cursor: pointer;
  font-family: inherit;
}

.btn-save {
  background: #2C1A0E; border: none;
  border-radius: 99px; padding: 5px 14px;
  font-size: 11px; font-weight: 800;
  color: #EACFA8; cursor: pointer;
  font-family: inherit;
  transition: background 0.15s;
}
.btn-save:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-save:not(:disabled):active { background: #1a0f08; }

.row-input {
  width: 100%;
  background: #F5F2EE;
  border: 1.5px solid rgba(44,26,14,0.12);
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 14px; font-weight: 600;
  color: var(--cor-texto-principal);
  font-family: inherit;
  outline: none;
  transition: border-color 0.15s;
}
.row-input:focus { border-color: #6B4226; }

.save-error {
  font-size: 12px; font-weight: 600;
  color: #B91C1C;
  padding: 8px 0 4px;
  text-align: center;
}

/* Info rows */
.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 0;
}

.info-row-left {
  display: flex; align-items: center; gap: 12px;
  flex: 1; min-width: 0;
}

.row-icon {
  width: 34px; height: 34px;
  background: #F5F2EE;
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  color: #6B4226;
  flex-shrink: 0;
}

.row-text {
  display: flex; flex-direction: column; gap: 1px;
  min-width: 0;
}

.row-label {
  font-size: 10px; font-weight: 700; letter-spacing: 0.3px;
  color: var(--cor-texto-secundario);
  text-transform: uppercase;
}

.row-val {
  font-size: 14px; font-weight: 600;
  color: var(--cor-texto-principal);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

.row-divider {
  height: 1px;
  background: rgba(26,18,8,0.05);
}

/* ── Actions ── */
.section-card--actions {
  padding: 6px 18px;
}

.action-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 14px 0;
  background: none; border: none;
  cursor: pointer;
  font-family: inherit;
  color: var(--cor-texto-principal);
  transition: opacity 0.15s;
}
.action-row:active { opacity: 0.6; }

.action-left {
  display: flex; align-items: center; gap: 12px;
}

.action-icon {
  width: 34px; height: 34px;
  background: #F5F2EE;
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
}

.action-icon--danger {
  background: #FEE2E2;
  color: #B91C1C;
}

.action-label {
  font-size: 14px; font-weight: 700;
  color: var(--cor-texto-principal);
}

.action-label--danger { color: #B91C1C; }

/* ── Version ── */
.version-label {
  text-align: center;
  font-size: 10px; font-weight: 700; letter-spacing: 1px;
  text-transform: uppercase;
  color: #C4BDB6;
  padding: 8px 0 16px;
}
</style>
