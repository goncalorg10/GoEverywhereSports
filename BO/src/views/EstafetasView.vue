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

        <div class="toolbar-row">
          <div class="tabs">
            <button v-for="t in tabs" :key="t.key"
              class="tab" :class="{ 'tab--active': activeTab === t.key }"
              @click="activeTab = t.key">
              {{ t.label }}
              <span class="tab-count">{{ tabCount(t.key) }}</span>
            </button>
          </div>
          <div class="toolbar-right">
            <div class="search-box">
              <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input v-model="searchQuery" type="text" placeholder="Procurar…" />
            </div>
            <button class="btn-add" @click="showModal = true">
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 5v14M5 12h14"/></svg>
              Novo Estafeta
            </button>
          </div>
        </div>

        <div v-if="loading" class="loading-row">A carregar estafetas…</div>

        <div v-else class="table-card">
          <table>
            <thead>
              <tr>
                <th style="width:52px"></th>
                <th>Nome</th>
                <th>Veículo</th>
                <th class="text-center">Entregas</th>
                <th class="text-center">Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="displayedCouriers.length === 0">
                <td colspan="5" class="empty-row">Nenhum estafeta encontrado.</td>
              </tr>
              <tr v-for="c in displayedCouriers" :key="c.documentId"
                  :class="{ 'tr--selected': selected?.documentId === c.documentId }"
                  @click="selected = c; confirmDelete = false">
                <td class="td-avatar">
                  <img v-if="c.avatar?.url" :src="imgUrl(c.avatar.url)" :alt="displayName(c)" class="avatar" :style="{ opacity: c.courierStatus === 'offline' ? 0.5 : 1 }" />
                  <div v-else class="avatar-fallback" :style="{ opacity: c.courierStatus === 'offline' ? 0.5 : 1 }">{{ displayName(c)[0] }}</div>
                </td>
                <td>
                  <div class="name-cell">
                    <span class="name-main">{{ displayName(c) }}</span>
                    <span class="name-id">{{ c.user?.email ?? '—' }}</span>
                  </div>
                </td>
                <td>
                  <span class="vehicle-chip" :class="{ 'vehicle-chip--dim': c.courierStatus !== 'disponivel' }">
                    {{ c.vehicle ?? '—' }}
                  </span>
                </td>
                <td class="text-center">
                  <span class="deliveries-val">{{ c.totalDeliveries ?? '—' }}</span>
                </td>
                <td class="text-center">
                  <span class="badge-status" :class="STATUS_CLASS[c.courierStatus] ?? 'badge-status--gray'">
                    {{ STATUS_LABELS[c.courierStatus] ?? 'Offline' }}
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
              <span v-if="selected.phone" class="detail-contact">{{ selected.phone }}</span>
            </div>
          </div>
          <div class="detail-actions">
            <button class="btn-edit-courier" @click="openEdit(selected)">
              <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              Editar
            </button>
            <template v-if="confirmDelete">
              <span class="delete-confirm-text">Eliminar?</span>
              <button class="btn-delete-yes" @click="doDelete(selected)">Sim</button>
              <button class="btn-delete-no"  @click="confirmDelete = false">Não</button>
            </template>
            <button v-else class="btn-delete-courier" @click="confirmDelete = true">
              <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
              Eliminar
            </button>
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
            <span class="metric-value">{{ selected.rating ?? '—' }}<span v-if="selected.rating" class="metric-star"> ★</span></span>
          </div>
          <div class="metric-card metric-card--accent">
            <span class="metric-label">Veículo</span>
            <span class="metric-value metric-value--sm">{{ selected.vehicle ?? '—' }}</span>
          </div>
        </div>

        <!-- Estado atual -->
        <div class="status-section">
          <h3 class="section-heading">Estado Atual</h3>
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
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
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
        <svg width="44" height="44" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color:#d1d5db"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        <p class="empty-detail-text">Seleciona um estafeta para ver o detalhe</p>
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
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <form @submit.prevent="createCourier" class="modal-form">
          <div class="form-group">
            <label>Nome de Utilizador</label>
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
              <input v-model="form.vehicle" type="text" placeholder="E-Bike, Moto…" />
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

    <!-- Modal Editar Estafeta -->
    <Transition name="modal-fade">
    <div v-if="showEditModal" class="modal-overlay" @click.self="closeEdit">
      <div class="modal">
        <div class="modal-header">
          <h2 class="modal-title">Editar Estafeta</h2>
          <button class="modal-close" @click="closeEdit">
            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <form @submit.prevent="saveEdit" class="modal-form">
          <div class="form-row">
            <div class="form-group">
              <label>Telefone</label>
              <input v-model="editForm.phone" type="tel" placeholder="+351 912 345 678" />
            </div>
            <div class="form-group">
              <label>Veículo</label>
              <input v-model="editForm.vehicle" type="text" placeholder="E-Bike, Moto…" />
            </div>
          </div>
          <p v-if="editError" class="form-error">{{ editError }}</p>
          <div class="modal-actions">
            <button type="button" class="btn-cancel" @click="closeEdit">Cancelar</button>
            <button type="submit" class="btn-submit" :disabled="editing">
              {{ editing ? 'A guardar…' : 'Guardar Alterações' }}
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

const couriers       = ref([])
const selected       = ref(null)
const activeTab      = ref('todos')
const searchQuery    = ref('')
const loading        = ref(false)
const confirmDelete  = ref(false)

const filteredCouriers = computed(() => {
  if (activeTab.value === 'todos') return couriers.value
  return couriers.value.filter(c => c.courierStatus === activeTab.value)
})

const displayedCouriers = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return filteredCouriers.value
  return filteredCouriers.value.filter(c =>
    displayName(c).toLowerCase().includes(q) ||
    c.user?.email?.toLowerCase().includes(q) ||
    c.vehicle?.toLowerCase().includes(q)
  )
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
    if (couriers.value.length && !selected.value) selected.value = couriers.value[0]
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
    selected.value.courierStatus = status
    const idx = couriers.value.findIndex(c => c.documentId === selected.value.documentId)
    if (idx !== -1) couriers.value[idx].courierStatus = status
  } catch (e) {
    console.error('Erro ao atualizar estado:', e)
  }
}

async function doDelete(courier) {
  confirmDelete.value = false
  try {
    await courierService.deleteProfile(courier.documentId)
    couriers.value = couriers.value.filter(c => c.documentId !== courier.documentId)
    selected.value = couriers.value[0] ?? null
  } catch (e) {
    console.error('Erro ao eliminar estafeta:', e)
  }
}

// ── Modal Criar ───────────────────────────────────────────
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

// ── Modal Editar ──────────────────────────────────────────
const showEditModal = ref(false)
const editing       = ref(false)
const editError     = ref('')
const editTarget    = ref(null)
const editForm      = ref({ phone: '', vehicle: '' })

function openEdit(c) {
  editTarget.value = c
  editForm.value = {
    phone:   c.phone   ?? '',
    vehicle: c.vehicle ?? ''
  }
  editError.value   = ''
  showEditModal.value = true
}

function closeEdit() {
  showEditModal.value = false
  editError.value = ''
  editTarget.value = null
}

async function saveEdit() {
  if (!editTarget.value || editing.value) return
  editing.value = true
  editError.value = ''
  try {
    const profileId = editTarget.value.documentId

    await courierService.updateProfile(profileId, {
      phone:   editForm.value.phone   || null,
      vehicle: editForm.value.vehicle || null
    })

    // update local state
    editTarget.value.phone   = editForm.value.phone
    editTarget.value.vehicle = editForm.value.vehicle

    if (selected.value?.documentId === editTarget.value.documentId) {
      selected.value = { ...editTarget.value }
    }

    closeEdit()
  } catch (e) {
    editError.value = e.message
  } finally {
    editing.value = false
  }
}

onMounted(fetchCouriers)
</script>

<style scoped>
.estafetas { display: flex; flex-direction: column; gap: 2rem; padding-bottom: 2.5rem; }

/* Header */
.page-header { display: flex; align-items: flex-end; justify-content: space-between; }
.page-eyebrow { font-size: 0.5625rem; font-weight: 800; letter-spacing: 0.12em; color: #9ca3af; text-transform: uppercase; margin-bottom: 0.25rem; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; line-height: 1; }
.header-logo { height: 2.25rem; width: auto; object-fit: contain; }

.content-grid { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 2.5rem; align-items: start; }
@media (max-width: 1200px) {
  .content-grid { grid-template-columns: 1fr; }
  .col-divider { display: none; }
}

/* Left column */
.col-table { display: flex; flex-direction: column; gap: 1.5rem; position: relative; }
.col-divider { position: absolute; top: 0; right: -1.5rem; width: 1px; height: 100%; background: rgba(229,231,235,0.6); }

/* Toolbar */
.toolbar-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.tabs { display: flex; gap: 1.5rem; }
.tab { font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #9ca3af; padding-bottom: 0.25rem; background: none; border: none; cursor: pointer; transition: color 0.2s; display: flex; align-items: center; gap: 0.4rem; }
.tab:hover { color: #4b5563; }
.tab--active { color: #111; border-bottom: 2px solid #111; }
.tab-count { font-size: 0.5rem; background: #e5e7eb; color: #6b7280; padding: 0.1rem 0.4rem; border-radius: 9999px; }
.tab--active .tab-count { background: #1C1510; color: #fff; }

.toolbar-right { display: flex; align-items: center; gap: 0.75rem; }

.search-box {
  display: flex; align-items: center; gap: 0.5rem;
  background: #fff; border: 1px solid #e5e7eb;
  border-radius: 0.75rem; padding: 0.5rem 0.875rem;
  transition: border-color 0.15s;
}
.search-box:focus-within { border-color: #1C1510; }
.search-box svg { color: #9ca3af; flex-shrink: 0; }
.search-box input {
  border: none; outline: none; background: transparent;
  font-size: 0.75rem; font-weight: 500; color: #111;
  width: 120px; font-family: inherit;
}

.btn-add { display: flex; align-items: center; gap: 0.5rem; background: #2D241C; color: #fff; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.65rem 1.25rem; border-radius: 0.75rem; transition: background 0.2s; box-shadow: 0 2px 4px rgba(0,0,0,0.12); border: none; cursor: pointer; white-space: nowrap; }
.btn-add:hover { background: #111; }

/* Table */
.loading-row { padding: 2rem; text-align: center; color: #9ca3af; font-size: 0.875rem; font-weight: 600; }
.empty-row { text-align: center; color: #9ca3af; font-size: 0.875rem; padding: 2.5rem; }

.table-card { background: #fff; border-radius: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.06); border: 1px solid #f3f4f6; overflow: hidden; }
table { width: 100%; text-align: left; border-collapse: collapse; }
thead { background: #FDFCFB; border-bottom: 1px solid #f3f4f6; }
thead th { padding: 1rem 1.25rem; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #6b7280; }
.text-center { text-align: center; }
tbody tr { border-bottom: 1px solid #f9fafb; transition: background 0.12s; cursor: pointer; border-left: 3px solid transparent; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: #FDFAF6; border-left-color: #C4B49A; }
.tr--selected { background: #FDFCFA !important; border-left: 3px solid #2D241C !important; }
tbody td { padding: 1rem 1.25rem; vertical-align: middle; }
.td-avatar { width: 52px; }
.avatar { width: 2.25rem; height: 2.25rem; border-radius: 50%; border: 1px solid #e5e7eb; object-fit: cover; display: block; margin: 0 auto; }
.avatar-fallback { width: 2.25rem; height: 2.25rem; border-radius: 50%; background: linear-gradient(135deg, #C4956A, #8B5E3C); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 0.8rem; margin: 0 auto; }
.avatar-fallback--lg { width: 100%; height: 100%; font-size: 1.5rem; margin: 0; }
.name-cell { display: flex; flex-direction: column; gap: 0.2rem; }
.name-main { font-size: 0.8125rem; font-weight: 800; color: #111; }
.name-id { font-size: 0.5625rem; font-weight: 600; color: #9ca3af; }
.vehicle-chip { font-size: 0.6875rem; font-weight: 700; color: #4b5563; }
.vehicle-chip--dim { color: #c4c9d0; }
.deliveries-val { font-size: 0.8125rem; font-weight: 800; color: #2D241C; }

/* Status badges */
@keyframes pulse-glow { 0%, 100% { box-shadow: 0 0 0 0 rgba(33,137,91,0.35); } 50% { box-shadow: 0 0 0 5px rgba(33,137,91,0); } }
@keyframes dot-pulse  { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.3); opacity: 0.7; } }
.badge-status { display: inline-flex; align-items: center; gap: 5px; font-size: 0.5625rem; font-weight: 800; padding: 0.35rem 0.7rem; border-radius: 0.375rem; text-transform: uppercase; letter-spacing: 0.08em; }
.badge-status--lg { font-size: 0.625rem; padding: 0.5rem 1rem; }
.badge-status--green { background: #E4F4EC; color: #21895B; animation: pulse-glow 2.5s ease infinite; }
.badge-status--green::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: #21895B; animation: dot-pulse 2.5s ease infinite; flex-shrink: 0; }
.badge-status--red  { background: #FAEBEB; color: #B02828; }
.badge-status--red::before  { content: ''; width: 5px; height: 5px; border-radius: 50%; background: #B02828; flex-shrink: 0; }
.badge-status--gray { background: #f3f4f6; color: #6b7280; }
.badge-status--gray::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: #9ca3af; flex-shrink: 0; }

/* Detail panel */
.col-detail { display: flex; flex-direction: column; gap: 2rem; }
.col-detail--empty { align-items: center; justify-content: center; min-height: 300px; gap: 1rem; }
.empty-detail-text { color: #9ca3af; font-size: 0.875rem; font-weight: 600; }

.detail-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
.detail-user { display: flex; align-items: center; gap: 1.25rem; flex: 1; min-width: 0; }
.detail-avatar-wrap { position: relative; flex-shrink: 0; }
.detail-avatar { width: 4.5rem; height: 4.5rem; border-radius: 50%; border: 3px solid #F5F3EF; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: center; }
.detail-avatar img { width: 100%; height: 100%; object-fit: cover; }
.detail-online-dot { position: absolute; bottom: 2px; right: 2px; width: 1rem; height: 1rem; border: 3px solid #F5F3EF; border-radius: 50%; animation: dot-pulse 2.5s ease infinite; }
.detail-info { display: flex; flex-direction: column; gap: 0.2rem; min-width: 0; }
.detail-name { font-size: 1.375rem; font-weight: 900; color: #111; letter-spacing: -0.02em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.detail-contact { font-size: 0.6875rem; font-weight: 600; color: #6b7280; }

.detail-actions { display: flex; align-items: center; gap: 0.5rem; flex-shrink: 0; }
.btn-edit-courier { display: inline-flex; align-items: center; gap: 0.4rem; background: #f3f4f6; border: none; border-radius: 0.625rem; padding: 0.5rem 1rem; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #4b5563; cursor: pointer; transition: all 0.15s; white-space: nowrap; flex-shrink: 0; font-family: inherit; }
.btn-edit-courier:hover { background: #2D241C; color: #fff; }
.btn-delete-courier { display: inline-flex; align-items: center; gap: 0.4rem; background: #fee2e2; border: none; border-radius: 0.625rem; padding: 0.5rem 1rem; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #b91c1c; cursor: pointer; transition: all 0.15s; white-space: nowrap; flex-shrink: 0; font-family: inherit; }
.btn-delete-courier:hover { background: #b91c1c; color: #fff; }
.delete-confirm-text { font-size: 0.625rem; font-weight: 700; color: #b91c1c; white-space: nowrap; }
.btn-delete-yes { background: #b91c1c; color: #fff; border: none; border-radius: 0.5rem; padding: 0.4rem 0.75rem; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; cursor: pointer; font-family: inherit; transition: background 0.15s; }
.btn-delete-yes:hover { background: #991b1b; }
.btn-delete-no  { background: #f3f4f6; color: #4b5563; border: none; border-radius: 0.5rem; padding: 0.4rem 0.75rem; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; cursor: pointer; font-family: inherit; transition: background 0.15s; }
.btn-delete-no:hover { background: #e5e7eb; }

.metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.875rem; }
.metric-card { background: #fff; border-radius: 1rem; padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; min-height: 90px; }
.metric-card--accent { background: #EAE4D7; border-color: #E2D9C5; }
.metric-label { font-size: 0.5rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #87786B; margin-bottom: 0.5rem; line-height: 1.4; }
.metric-label--gray { color: #9ca3af; }
.metric-value { font-size: 1.5rem; font-weight: 900; color: #2D241C; }
.metric-value--sm { font-size: 0.9375rem; }
.metric-star { font-size: 0.75rem; color: #9ca3af; }

.section-heading { font-size: 1rem; font-weight: 900; color: #111; margin-bottom: 1rem; }
.status-row-detail { display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap; }
.status-actions { display: flex; gap: 0.5rem; }
.btn-status { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.45rem 0.9rem; border-radius: 9999px; border: 1px solid #e5e7eb; background: #fff; color: #6b7280; cursor: pointer; transition: all 0.15s; font-family: inherit; }
.btn-status:hover:not(:disabled) { border-color: #2D241C; color: #2D241C; }
.btn-status--active { background: #2D241C; color: #fff; border-color: #2D241C; }
.btn-status:disabled { opacity: 0.4; cursor: not-allowed; }

.incident-card { background: #FAEBEB; border: 1px solid #F3CDCD; border-radius: 1.5rem; padding: 1.5rem; }
.incident-title { display: flex; align-items: center; gap: 0.65rem; color: #B02828; font-weight: 900; font-size: 1rem; margin-bottom: 1.25rem; }
.incident-body { background: rgba(255,255,255,0.65); padding: 1.125rem; border-radius: 0.875rem; display: flex; flex-direction: column; gap: 0.6rem; }
.incident-row { display: flex; justify-content: space-between; align-items: center; }
.incident-label { font-size: 0.75rem; font-weight: 900; color: #111; }
.incident-period { font-size: 0.5rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; }
.incident-quote { font-size: 0.75rem; font-weight: 600; color: #6b7280; line-height: 1.6; font-style: italic; }

/* Modal */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 200; padding: 1rem; }
.modal { background: #fff; border-radius: 1.5rem; padding: 2rem; width: 100%; max-width: 460px; box-shadow: 0 20px 60px rgba(0,0,0,0.15); overflow: hidden; }
.modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.75rem; }
.modal-title { font-size: 1.125rem; font-weight: 900; color: #111; }
.modal-close { background: #f3f4f6; border: none; border-radius: 0.5rem; padding: 0.4rem; cursor: pointer; color: #6b7280; transition: background 0.15s; display: flex; align-items: center; justify-content: center; }
.modal-close:hover { background: #e5e7eb; }
.modal-form { display: flex; flex-direction: column; gap: 1.1rem; }
.form-group { display: flex; flex-direction: column; gap: 0.4rem; min-width: 0; }
.form-group label { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #6b7280; }
.form-group input { padding: 0.7rem 0.875rem; border: 1px solid #e5e7eb; border-radius: 0.75rem; font-size: 0.8125rem; color: #111; outline: none; transition: border-color 0.15s; font-family: inherit; background: #fafafa; width: 100%; box-sizing: border-box; }
.form-group input:focus { border-color: #1C1510; background: #fff; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
.form-error { font-size: 0.75rem; color: #dc2626; font-weight: 600; }
.modal-actions { display: flex; gap: 0.75rem; justify-content: flex-end; padding-top: 0.5rem; }
.btn-cancel { padding: 0.7rem 1.375rem; border: 1px solid #e5e7eb; border-radius: 0.75rem; font-size: 0.75rem; font-weight: 700; color: #6b7280; background: #fff; cursor: pointer; font-family: inherit; transition: background 0.15s; }
.btn-cancel:hover { background: #f9fafb; }
.btn-submit { padding: 0.7rem 1.5rem; background: #1C1510; color: #fff; border: none; border-radius: 0.75rem; font-size: 0.75rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: background 0.15s; }
.btn-submit:hover:not(:disabled) { background: #111; }
.btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }

/* Transitions */
.panel-slide-enter-active { transition: all 0.2s cubic-bezier(0.34,1.56,0.64,1); }
.panel-slide-leave-active { transition: all 0.12s ease; }
.panel-slide-enter-from   { opacity: 0; transform: translateX(12px); }
.panel-slide-leave-to     { opacity: 0; transform: translateX(-8px); }
.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity 0.2s ease; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }
</style>
