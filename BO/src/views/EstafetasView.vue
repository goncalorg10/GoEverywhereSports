<template>
  <div class="estafetas">

    <!-- Header -->
    <header class="page-header">
      <h1 class="page-title">Estafetas</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <!-- Layout -->
    <div class="content-grid">

      <!-- Coluna Esquerda -->
      <div class="col-table">
        <div class="col-divider"></div>

        <div class="tabs-row">
          <div class="tabs">
            <button v-for="t in tabs" :key="t.key"
              class="tab" :class="{ 'tab--active': activeTab === t.key }"
              @click="activeTab = t.key">
              {{ t.label }}
              <span class="tab-count">{{ tabCount(t.key) }}</span>
            </button>
          </div>
          <button class="btn-add" @click="showModal = true">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/></svg>
            Novo Estafeta
          </button>
        </div>

        <div v-if="loading" class="loading-row">A carregar estafetas…</div>

        <div v-else class="table-card">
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
              <tr v-if="filteredCouriers.length === 0">
                <td colspan="4" class="empty-row">Nenhum estafeta encontrado.</td>
              </tr>
              <tr v-for="c in filteredCouriers" :key="c.documentId"
                  :class="{ 'tr--selected': selected?.documentId === c.documentId }"
                  @click="selected = c">
                <td class="td-avatar">
                  <img v-if="c.avatar?.url" :src="imgUrl(c.avatar.url)" :alt="displayName(c)" class="avatar" :style="{ opacity: c.courierStatus === 'offline' ? 0.55 : 1 }" />
                  <div v-else class="avatar-fallback" :style="{ opacity: c.courierStatus === 'offline' ? 0.55 : 1 }">{{ displayName(c)[0] }}</div>
                </td>
                <td>
                  <div class="name-cell">
                    <span class="name-main" :style="{ color: c.courierStatus === 'offline' ? '#888' : '#111' }">{{ displayName(c) }}</span>
                    <span class="name-id">{{ c.user?.email ?? '—' }}</span>
                  </div>
                </td>
                <td>
                  <div class="vehicle-cell" :class="c.courierStatus !== 'disponivel' ? 'vehicle-cell--dim' : ''">
                    <span>{{ c.vehicle ?? '—' }}</span>
                  </div>
                </td>
                <td class="text-center">
                  <span class="badge-status" :class="STATUS_CLASS[c.courierStatus] ?? 'badge-status--gray'">
                    {{ STATUS_LABELS[c.courierStatus] ?? c.courierStatus ?? 'Offline' }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Coluna Direita: Detalhe -->
      <Transition name="panel-slide" mode="out-in">
      <div v-if="selected" class="col-detail" :key="selected.documentId">

        <div class="detail-header">
          <div class="detail-user">
            <div class="detail-avatar-wrap">
              <div class="detail-avatar">
                <img v-if="selected.avatar?.url" :src="imgUrl(selected.avatar.url)" :alt="displayName(selected)" />
                <div v-else class="avatar-fallback avatar-fallback--lg">{{ displayName(selected)[0] }}</div>
              </div>
              <div class="detail-online-dot" :style="{ background: STATUS_DOT[selected.courierStatus] ?? '#9ca3af' }"></div>
            </div>
            <div class="detail-info">
              <h2 class="detail-name">{{ displayName(selected) }}</h2>
              <span class="detail-contact">{{ selected.user?.email ?? '—' }}</span>
              <span class="detail-contact">{{ selected.phone ?? '' }}</span>
            </div>
          </div>
        </div>

        <!-- Métricas -->
        <div class="metrics-grid">
          <div class="metric-card metric-card--accent">
            <span class="metric-label">Total<br>Entregas</span>
            <span class="metric-value">{{ selected.totalDeliveries ?? '—' }}</span>
          </div>
          <div class="metric-card">
            <span class="metric-label metric-label--gray">Avaliação</span>
            <span class="metric-value">{{ selected.rating ?? '—' }} <span v-if="selected.rating" class="metric-star">★</span></span>
          </div>
          <div class="metric-card metric-card--accent">
            <span class="metric-label">Veículo</span>
            <span class="metric-value metric-value--sm">{{ selected.vehicle ?? '—' }}</span>
          </div>
        </div>

        <!-- Estado atual -->
        <div class="status-section">
          <h3 class="activity-title">Estado Atual</h3>
          <div class="status-row-detail">
            <span class="badge-status badge-status--lg" :class="STATUS_CLASS[selected.courierStatus] ?? 'badge-status--gray'">
              {{ STATUS_LABELS[selected.courierStatus] ?? 'Offline' }}
            </span>
            <div class="status-actions">
              <button v-for="s in statusOptions" :key="s.key"
                class="btn-status" :class="{ 'btn-status--active': selected.courierStatus === s.key }"
                @click="changeStatus(s.key)"
                :disabled="selected.courierStatus === s.key">
                {{ s.label }}
              </button>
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
              <h4 class="incident-label">0 Incidentes</h4>
              <span class="incident-period">Últimos 30 Dias</span>
            </div>
            <p class="incident-quote">"Sem ocorrências nos últimos 30 dias."</p>
          </div>
        </div>

      </div>
      <div v-else class="col-detail col-detail--empty">
        <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color:#d1d5db"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        <p style="color:#9ca3af;font-size:0.875rem;font-weight:600;">Seleciona um estafeta para ver o detalhe</p>
      </div>
      </Transition>
    </div>

    <!-- Modal Criar Estafeta -->
    <Transition name="modal-fade">
    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal">
        <div class="modal-header">
          <h2 class="modal-title">Novo Estafeta</h2>
          <button class="modal-close" @click="closeModal">
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <form @submit.prevent="createCourier" class="modal-form">
          <div class="form-group">
            <label>Nome de utilizador</label>
            <input v-model="form.username" type="text" placeholder="joao.silva" required />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input v-model="form.email" type="email" placeholder="joao@goeverywhere.pt" required />
          </div>
          <div class="form-group">
            <label>Palavra-passe</label>
            <input v-model="form.password" type="password" placeholder="••••••••" required minlength="6" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Telefone</label>
              <input v-model="form.phone" type="tel" placeholder="+351 912 345 678" />
            </div>
            <div class="form-group">
              <label>Veículo</label>
              <input v-model="form.vehicle" type="text" placeholder="E-Bike, Moto, Van…" />
            </div>
          </div>

          <p v-if="formError" class="form-error">{{ formError }}</p>

          <div class="modal-actions">
            <button type="button" class="btn-cancel" @click="closeModal">Cancelar</button>
            <button type="submit" class="btn-submit" :disabled="creating">
              {{ creating ? 'A criar…' : 'Criar Estafeta' }}
            </button>
          </div>
        </form>
      </div>
    </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { courierService } from '../services/api'

const STRAPI = 'http://localhost:1337'
function imgUrl(url) {
  return url?.startsWith('http') ? url : `${STRAPI}${url}`
}
function displayName(c) {
  return c?.user?.username ?? c?.user?.email ?? 'Estafeta'
}

const STATUS_LABELS = { disponivel: 'Disponível', ocupado: 'Ocupado', offline: 'Offline' }
const STATUS_CLASS  = { disponivel: 'badge-status--green', ocupado: 'badge-status--red', offline: 'badge-status--gray' }
const STATUS_DOT    = { disponivel: '#21895B', ocupado: '#B02828', offline: '#9ca3af' }

const tabs = [
  { key: 'todos',      label: 'Todos' },
  { key: 'disponivel', label: 'Disponíveis' },
  { key: 'ocupado',    label: 'Ocupados' },
  { key: 'offline',    label: 'Offline' },
]
const statusOptions = [
  { key: 'disponivel', label: 'Disponível' },
  { key: 'ocupado',    label: 'Ocupado' },
  { key: 'offline',    label: 'Offline' },
]

const couriers  = ref([])
const selected  = ref(null)
const activeTab = ref('todos')
const loading   = ref(false)

const filteredCouriers = computed(() => {
  if (activeTab.value === 'todos') return couriers.value
  return couriers.value.filter(c => c.courierStatus === activeTab.value)
})

function tabCount(key) {
  if (key === 'todos') return couriers.value.length
  return couriers.value.filter(c => c.courierStatus === key).length
}

async function fetchCouriers() {
  loading.value = true
  try {
    const res = await courierService.getAll()
    couriers.value = res.data ?? []
    if (couriers.value.length) selected.value = couriers.value[0]
  } catch (e) {
    console.error('Erro ao carregar estafetas:', e)
  } finally {
    loading.value = false
  }
}

async function changeStatus(status) {
  if (!selected.value) return
  try {
    await courierService.updateStatus(selected.value.documentId, status)
    selected.value.status = status
    const idx = couriers.value.findIndex(c => c.documentId === selected.value.documentId)
    if (idx !== -1) couriers.value[idx].status = status
  } catch (e) {
    console.error('Erro ao atualizar estado:', e)
  }
}

// ── Modal ─────────────────────────────────────────────────
const showModal = ref(false)
const creating  = ref(false)
const formError = ref('')
const form = ref({ username: '', email: '', password: '', phone: '', vehicle: '' })

function closeModal() {
  showModal.value = false
  formError.value = ''
  form.value = { username: '', email: '', password: '', phone: '', vehicle: '' }
}

async function createCourier() {
  formError.value = ''
  creating.value = true
  try {
    const rolesRes = await courierService.getRoles()
    const courierRole = rolesRes.roles?.find(r => r.name === 'Courier' || r.type === 'courier')
    if (!courierRole) throw new Error('Role "Courier" não encontrado no Strapi.')

    const newUser = await courierService.createUser({
      username: form.value.username,
      email: form.value.email,
      password: form.value.password,
      role: courierRole.id,
      confirmed: true
    })

    await courierService.createProfile({
      user: newUser.id,
      phone: form.value.phone || undefined,
      vehicle: form.value.vehicle || undefined,
      courierStatus: 'offline'
    })

    await fetchCouriers()
    closeModal()
  } catch (e) {
    formError.value = e.message
  } finally {
    creating.value = false
  }
}

onMounted(fetchCouriers)
</script>

<style scoped>
.estafetas { display: flex; flex-direction: column; gap: 2rem; padding-bottom: 2.5rem; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }

.content-grid { display: grid; grid-template-columns: 7fr 5fr; gap: 3rem; align-items: start; }

.col-table { display: flex; flex-direction: column; gap: 1.5rem; position: relative; }
.col-divider { position: absolute; top: 0; right: -1.5rem; width: 1px; height: 100%; background: rgba(229,231,235,0.6); }

.tabs-row { display: flex; align-items: center; justify-content: space-between; }
.tabs { display: flex; gap: 1.5rem; }
.tab { font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #9ca3af; padding-bottom: 0.25rem; background: none; border: none; cursor: pointer; transition: color 0.2s; display: flex; align-items: center; gap: 0.4rem; }
.tab:hover { color: #4b5563; }
.tab--active { color: #111; border-bottom: 2px solid #111; }
.tab-count { font-size: 0.5rem; background: #e5e7eb; color: #6b7280; padding: 0.1rem 0.4rem; border-radius: 9999px; }
.tab--active .tab-count { background: #1C1510; color: #fff; }

.btn-add { display: flex; align-items: center; gap: 0.5rem; background: #2D241C; color: #fff; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.75rem 1.5rem; border-radius: 0.75rem; transition: background 0.2s; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border: none; cursor: pointer; }
.btn-add:hover { background: #111; }

.loading-row { padding: 2rem; text-align: center; color: #9ca3af; font-size: 0.875rem; font-weight: 600; }
.empty-row { text-align: center; color: #9ca3af; font-size: 0.875rem; padding: 2rem; }

.table-card { background: #fff; border-radius: 1.5rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; overflow: hidden; }
table { width: 100%; text-align: left; border-collapse: collapse; }
thead { background: #FDFCFB; border-bottom: 1px solid rgba(243,244,246,0.5); }
thead th { padding: 1.25rem 1.5rem; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #1f2937; }
.text-center { text-align: center; }
tbody tr { border-bottom: 1px solid #f9fafb; transition: background 0.15s; cursor: pointer; border-left: 3px solid transparent; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: #FDFAF6; border-left-color: #2D241C; }
.tr--selected { background: #FDFCFA; border-left: 3px solid #2D241C !important; }
tbody td { padding: 1.25rem 1.5rem; }
.td-avatar { display: flex; justify-content: center; }
.avatar { width: 2.5rem; height: 2.5rem; border-radius: 50%; border: 1px solid #e5e7eb; object-fit: cover; }
.avatar-fallback { width: 2.5rem; height: 2.5rem; border-radius: 50%; background: linear-gradient(135deg, #f97316, #ea580c); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 0.875rem; }
.avatar-fallback--lg { width: 100%; height: 100%; font-size: 1.5rem; }
.name-cell { display: flex; flex-direction: column; }
.name-main { font-size: 0.875rem; font-weight: 900; color: #111; }
.name-id { font-size: 0.5625rem; font-weight: 700; color: #9ca3af; margin-top: 0.25rem; }
.vehicle-cell { display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; font-weight: 700; color: #4b5563; }
.vehicle-cell--dim { color: #9ca3af; }

@keyframes pulse-glow { 0%, 100% { box-shadow: 0 0 0 0 rgba(33,137,91,0.4); } 50% { box-shadow: 0 0 0 6px rgba(33,137,91,0); } }
@keyframes dot-pulse  { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.3); opacity: 0.7; } }
.badge-status { display: inline-block; font-size: 0.5625rem; font-weight: 800; padding: 0.375rem 0.75rem; border-radius: 0.375rem; text-transform: uppercase; letter-spacing: 0.1em; }
.badge-status--lg { font-size: 0.625rem; padding: 0.5rem 1rem; }
.badge-status--green { background: #E4F4EC; color: #21895B; animation: pulse-glow 2s ease infinite; }
.badge-status--green::before { content: ''; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #21895B; margin-right: 5px; vertical-align: middle; animation: dot-pulse 2s ease infinite; }
.badge-status--red  { background: #FAEBEB; color: #B02828; }
.badge-status--gray { background: #e5e7eb; color: #6b7280; }

/* Detail */
.col-detail { display: flex; flex-direction: column; gap: 2.5rem; }
.col-detail--empty { align-items: center; justify-content: center; min-height: 300px; gap: 1rem; }
.detail-header { display: flex; align-items: flex-start; justify-content: space-between; }
.detail-user { display: flex; align-items: center; gap: 1.5rem; }
.detail-avatar-wrap { position: relative; }
.detail-avatar { width: 5rem; height: 5rem; border-radius: 50%; border: 4px solid #F5F3EF; overflow: hidden; box-shadow: 0 4px 8px rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: center; }
.detail-avatar img { width: 100%; height: 100%; object-fit: cover; }
.detail-online-dot { position: absolute; bottom: 4px; right: 4px; width: 1.25rem; height: 1.25rem; border: 4px solid #F5F3EF; border-radius: 50%; animation: dot-pulse 2s ease infinite; }
.detail-info { display: flex; flex-direction: column; }
.detail-name { font-size: 1.5rem; font-weight: 900; color: #111; letter-spacing: -0.02em; margin-bottom: 0.5rem; }
.detail-contact { font-size: 0.75rem; font-weight: 700; color: #6b7280; }

.metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.metric-card { background: #fff; border-radius: 1rem; padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; }
.metric-card--accent { background: #EAE4D7; border-color: #fff; }
.metric-label { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #87786B; margin-bottom: 0.75rem; line-height: 1.4; }
.metric-label--gray { color: #9ca3af; }
.metric-value { font-size: 1.5rem; font-weight: 900; color: #2D241C; }
.metric-value--sm { font-size: 1rem; }
.metric-star { font-size: 0.75rem; color: #9ca3af; }

.status-section {}
.activity-title { font-size: 1.125rem; font-weight: 900; color: #111; margin-bottom: 1.25rem; }
.status-row-detail { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
.status-actions { display: flex; gap: 0.5rem; }
.btn-status { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.5rem 1rem; border-radius: 9999px; border: 1px solid #e5e7eb; background: #fff; color: #6b7280; cursor: pointer; transition: all 0.15s; }
.btn-status:hover:not(:disabled) { border-color: #2D241C; color: #2D241C; }
.btn-status--active { background: #2D241C; color: #fff; border-color: #2D241C; }
.btn-status:disabled { opacity: 0.4; cursor: not-allowed; }

.incident-card { background: #FAEBEB; border: 1px solid #F3CDCD; border-radius: 1.5rem; padding: 1.5rem; }
.incident-title { display: flex; align-items: center; gap: 0.75rem; color: #B02828; font-weight: 900; font-size: 1.125rem; margin-bottom: 1.5rem; }
.incident-body { background: rgba(255,255,255,0.6); padding: 1.25rem; border-radius: 1rem; display: flex; flex-direction: column; gap: 0.75rem; }
.incident-row { display: flex; justify-content: space-between; align-items: center; }
.incident-label { font-size: 0.75rem; font-weight: 900; color: #111; }
.incident-period { font-size: 0.5rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; }
.incident-quote { font-size: 0.75rem; font-weight: 700; color: #4b5563; line-height: 1.6; font-style: italic; }

/* Modal */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 200; }
.modal { background: #fff; border-radius: 1.5rem; padding: 2rem; width: 100%; max-width: 480px; box-shadow: 0 20px 60px rgba(0,0,0,0.15); }
.modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.75rem; }
.modal-title { font-size: 1.25rem; font-weight: 900; color: #111; }
.modal-close { background: #f3f4f6; border: none; border-radius: 0.5rem; padding: 0.5rem; cursor: pointer; color: #6b7280; transition: background 0.15s; }
.modal-close:hover { background: #e5e7eb; }
.modal-form { display: flex; flex-direction: column; gap: 1.25rem; }
.form-group { display: flex; flex-direction: column; gap: 0.4rem; }
.form-group label { font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #6b7280; }
.form-group input { padding: 0.75rem 1rem; border: 1px solid #e5e7eb; border-radius: 0.75rem; font-size: 0.875rem; color: #111; outline: none; transition: border-color 0.15s; font-family: inherit; background: #fafafa; }
.form-group input:focus { border-color: #1C1510; background: #fff; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.form-error { font-size: 0.8rem; color: #dc2626; font-weight: 600; }
.modal-actions { display: flex; gap: 0.75rem; justify-content: flex-end; padding-top: 0.5rem; }
.btn-cancel { padding: 0.75rem 1.5rem; border: 1px solid #e5e7eb; border-radius: 0.75rem; font-size: 0.75rem; font-weight: 700; color: #6b7280; background: #fff; cursor: pointer; font-family: inherit; transition: background 0.15s; }
.btn-cancel:hover { background: #f9fafb; }
.btn-submit { padding: 0.75rem 1.75rem; background: #1C1510; color: #fff; border: none; border-radius: 0.75rem; font-size: 0.75rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: background 0.15s; }
.btn-submit:hover:not(:disabled) { background: #111; }
.btn-submit:disabled { opacity: 0.55; cursor: not-allowed; }

.panel-slide-enter-active { transition: all 0.2s cubic-bezier(0.34,1.56,0.64,1); }
.panel-slide-leave-active { transition: all 0.12s ease; }
.panel-slide-enter-from   { opacity: 0; transform: translateX(12px); }
.panel-slide-leave-to     { opacity: 0; transform: translateX(-8px); }
.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity 0.2s ease; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }
</style>
