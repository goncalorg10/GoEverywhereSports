<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { isLoggedIn, currentUser, logout, updateUser } from '@/stores/auth'
import { authService, addressService } from '@/services/api'

const router = useRouter()

onMounted(async () => {
  if (!isLoggedIn.value) {
    router.replace('/login')
    return
  }
  await loadAddresses()
})

// ── Profile ───────────────────────────────────────────────
const editingProfile = ref(false)
const profileError = ref('')
const profileLoading = ref(false)

const profileDraft = reactive({ username: '' })

function startEditProfile() {
  profileDraft.username = currentUser.value?.username || ''
  profileError.value = ''
  editingProfile.value = true
}
function cancelEditProfile() { editingProfile.value = false }

async function saveProfile() {
  if (!profileDraft.username.trim()) return
  profileLoading.value = true
  profileError.value = ''
  try {
    const updated = await authService.updateMe(currentUser.value.id, { username: profileDraft.username.trim() })
    updateUser({ username: updated.username })
    editingProfile.value = false
  } catch (e) {
    profileError.value = e.message
  } finally {
    profileLoading.value = false
  }
}

// ── Addresses ─────────────────────────────────────────────
const addresses = ref([])
const addressesLoading = ref(false)
const addressError = ref('')
const editingAddressId = ref(null)
const addingAddress = ref(false)

const addressDraft = reactive({
  label: '',
  address: '',
  postalCode: '',
  city: '',
  isDefault: false
})

async function loadAddresses() {
  addressesLoading.value = true
  try {
    const res = await addressService.getMyAddresses()
    addresses.value = res.data || []
  } catch (e) {
    console.error('Erro ao carregar moradas:', e)
  } finally {
    addressesLoading.value = false
  }
}

function startEditAddress(addr) {
  addingAddress.value = false
  editingAddressId.value = addr.documentId
  addressDraft.label = addr.label || ''
  addressDraft.address = addr.address || ''
  addressDraft.postalCode = addr.postalCode || ''
  addressDraft.city = addr.city || ''
  addressDraft.isDefault = addr.isDefault || false
  addressError.value = ''
}

function startAddAddress() {
  editingAddressId.value = null
  addingAddress.value = true
  addressDraft.label = ''
  addressDraft.address = ''
  addressDraft.postalCode = ''
  addressDraft.city = ''
  addressDraft.isDefault = false
  addressError.value = ''
}

function cancelEditAddress() {
  editingAddressId.value = null
  addingAddress.value = false
}

async function saveAddress() {
  if (!addressDraft.address.trim()) {
    addressError.value = 'A morada é obrigatória.'
    return
  }
  addressError.value = ''
  try {
    const data = {
      label: addressDraft.label,
      address: addressDraft.address,
      postalCode: addressDraft.postalCode,
      city: addressDraft.city,
      isDefault: addressDraft.isDefault
    }
    if (addingAddress.value) {
      await addressService.create(data)
    } else {
      await addressService.update(editingAddressId.value, data)
    }
    await loadAddresses()
    cancelEditAddress()
  } catch (e) {
    addressError.value = e.message
  }
}

async function removeAddress(documentId) {
  if (!confirm('Remover esta morada?')) return
  try {
    await addressService.delete(documentId)
    await loadAddresses()
  } catch (e) {
    console.error(e)
  }
}

// ── Auth ──────────────────────────────────────────────────
function handleLogout() {
  logout()
  router.push('/')
}

function handleDelete() {
  if (confirm('Tens a certeza que queres eliminar a conta? Esta ação é irreversível.')) {
    logout()
    router.push('/')
  }
}
</script>

<template>
  <div class="account-view container">
    <div class="account-header animate-fade-up stagger-1">
      <div class="avatar-circle">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </div>
      <h1 class="account-title">A MINHA CONTA</h1>
      <p class="account-sub">{{ currentUser?.username }}</p>
    </div>

    <div class="account-grid">
      <!-- Informação Pessoal -->
      <section class="account-card animate-fade-up stagger-2">
        <h2 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          INFORMAÇÃO PESSOAL
        </h2>

        <template v-if="!editingProfile">
          <div class="info-block">
            <p class="info-label">NOME DE UTILIZADOR</p>
            <p class="info-value">{{ currentUser?.username || '—' }}</p>
          </div>
          <div class="info-block">
            <p class="info-label">EMAIL</p>
            <p class="info-value">{{ currentUser?.email || '—' }}</p>
          </div>
          <div class="info-block">
            <p class="info-label">MEMBRO DESDE</p>
            <p class="info-value">{{ currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' }) : '—' }}</p>
          </div>
          <button class="btn-primary-dark" @click="startEditProfile">EDITAR USERNAME</button>
        </template>

        <template v-else>
          <div class="info-block">
            <label class="info-label">NOME DE UTILIZADOR</label>
            <input v-model="profileDraft.username" type="text" class="edit-input" placeholder="ex: joaosilva" />
          </div>
          <div class="info-block">
            <p class="info-label">EMAIL</p>
            <p class="info-value muted">{{ currentUser?.email }}</p>
          </div>
          <p v-if="profileError" class="field-error">{{ profileError }}</p>
          <div class="btn-row">
            <button class="btn-primary-dark" @click="saveProfile" :disabled="profileLoading">
              {{ profileLoading ? 'A guardar…' : 'GUARDAR' }}
            </button>
            <button class="btn-outline-dark" @click="cancelEditProfile">CANCELAR</button>
          </div>
        </template>
      </section>

      <!-- Moradas -->
      <section class="account-card alt animate-fade-up stagger-3">
        <h2 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          MORADAS DE ENTREGA
        </h2>

        <div v-if="addressesLoading" class="loading-msg">A carregar moradas…</div>

        <template v-else>
          <div v-for="(addr, idx) in addresses" :key="addr.documentId" class="address-item">
            <template v-if="editingAddressId !== addr.documentId">
              <div class="addr-header">
                <div class="addr-label-row">
                  <p class="info-label">{{ addr.label || 'MORADA' }}</p>
                  <span v-if="addr.isDefault" class="default-badge">PRINCIPAL</span>
                </div>
                <div class="addr-actions">
                  <button class="mini-btn" @click="startEditAddress(addr)">EDITAR</button>
                  <button class="mini-btn danger" @click="removeAddress(addr.documentId)">REMOVER</button>
                </div>
              </div>
              <p class="addr-value">{{ addr.address }}</p>
              <p class="addr-meta" v-if="addr.postalCode || addr.city">
                {{ [addr.postalCode, addr.city].filter(Boolean).join(' · ') }}
              </p>
            </template>

            <template v-else>
              <div class="edit-grid">
                <input v-model="addressDraft.label" type="text" class="edit-input small" placeholder="Etiqueta (ex: CASA)" />
                <input v-model="addressDraft.address" type="text" class="edit-input" placeholder="Rua e número" />
                <div class="two-col">
                  <input v-model="addressDraft.postalCode" type="text" class="edit-input" placeholder="Código postal" />
                  <input v-model="addressDraft.city" type="text" class="edit-input" placeholder="Cidade" />
                </div>
                <label class="checkbox-label">
                  <input v-model="addressDraft.isDefault" type="checkbox" class="cb-input" />
                  <span class="cb-custom"></span>
                  <span class="cb-text">Definir como principal</span>
                </label>
              </div>
              <p v-if="addressError" class="field-error">{{ addressError }}</p>
              <div class="btn-row">
                <button class="mini-btn solid" @click="saveAddress">GUARDAR</button>
                <button class="mini-btn" @click="cancelEditAddress">CANCELAR</button>
              </div>
            </template>

            <div v-if="idx < addresses.length - 1 && editingAddressId !== addr.documentId" class="divider"></div>
          </div>

          <!-- Add form inline -->
          <template v-if="addingAddress">
            <div class="edit-grid" :class="{ 'mt-add': addresses.length > 0 }">
              <input v-model="addressDraft.label" type="text" class="edit-input small" placeholder="Etiqueta (ex: CASA)" />
              <input v-model="addressDraft.address" type="text" class="edit-input" placeholder="Rua e número" />
              <div class="two-col">
                <input v-model="addressDraft.postalCode" type="text" class="edit-input" placeholder="Código postal" />
                <input v-model="addressDraft.city" type="text" class="edit-input" placeholder="Cidade" />
              </div>
              <label class="checkbox-label">
                <input v-model="addressDraft.isDefault" type="checkbox" class="cb-input" />
                <span class="cb-custom"></span>
                <span class="cb-text">Definir como principal</span>
              </label>
            </div>
            <p v-if="addressError" class="field-error">{{ addressError }}</p>
            <div class="btn-row" style="margin-bottom: 1rem">
              <button class="mini-btn solid" @click="saveAddress">GUARDAR</button>
              <button class="mini-btn" @click="cancelEditAddress">CANCELAR</button>
            </div>
          </template>

          <p v-if="addresses.length === 0 && !addingAddress" class="empty-addr">Ainda não tens moradas guardadas.</p>

          <button v-if="!addingAddress" class="btn-outline-dark" @click="startAddAddress">+ ADICIONAR MORADA</button>
        </template>
      </section>
    </div>

    <div class="danger-zone">
      <button class="danger-btn" @click="handleLogout">TERMINAR SESSÃO</button>
      <span class="dz-sep">·</span>
      <button class="danger-btn red" @click="handleDelete">ELIMINAR CONTA</button>
    </div>
  </div>
</template>

<style scoped>
.account-view {
  padding-top: 2.5rem;
  padding-bottom: 5rem;
}

.account-header {
  text-align: center;
  margin-bottom: 3rem;
}

.avatar-circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background-color: var(--color-text);
  color: var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.account-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 900;
  letter-spacing: -0.03em;
}

.account-sub {
  font-size: 0.95rem;
  opacity: 0.55;
  margin-top: 0.4rem;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.account-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.account-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0;
  box-shadow: 0 10px 30px rgba(0,0,0,0.04);
}
.account-card.alt { background-color: var(--color-surface); }

.card-title {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  margin-bottom: 1.5rem;
  opacity: 0.85;
}

.info-block { margin-bottom: 1.25rem; }

.info-label {
  display: block;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.55;
  margin-bottom: 0.25rem;
}
.info-value {
  font-size: 0.95rem;
  font-weight: 700;
}
.info-value.muted { opacity: 0.5; font-size: 0.85rem; }

.edit-input {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-gray-light);
  background-color: var(--color-white);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}
.edit-input.small { margin-bottom: 0.5rem; }
.edit-input:focus { border-color: var(--color-text); }

.edit-grid {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}
.edit-grid.mt-add { margin-top: 1rem; border-top: 1px solid var(--color-gray-light); padding-top: 1rem; }

.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  user-select: none;
}
.cb-input { position: absolute; opacity: 0; pointer-events: none; }
.cb-custom {
  width: 16px; height: 16px;
  border-radius: 4px;
  border: 1.5px solid var(--color-text);
  flex-shrink: 0;
  position: relative;
  transition: background-color 0.15s;
}
.cb-input:checked + .cb-custom {
  background-color: var(--color-text);
  box-shadow: inset 0 0 0 2.5px rgba(253,250,246,0.9);
}
.cb-text { font-size: 0.78rem; opacity: 0.7; }

.btn-primary-dark {
  width: 100%;
  padding: 0.95rem;
  border-radius: var(--radius-full);
  background-color: var(--color-text);
  color: var(--color-white);
  font-family: inherit;
  font-weight: 800;
  font-size: 0.8rem;
  letter-spacing: 1px;
  border: none;
  cursor: pointer;
  margin-top: auto;
  transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
}
.btn-primary-dark:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(26,22,20,0.2);
}
.btn-primary-dark:disabled { opacity: 0.6; cursor: not-allowed; }

.btn-outline-dark {
  width: 100%;
  padding: 0.95rem;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-text);
  font-family: inherit;
  font-weight: 800;
  font-size: 0.8rem;
  letter-spacing: 1px;
  border: 1.5px solid var(--color-text);
  cursor: pointer;
  margin-top: auto;
  transition: background-color 0.15s, color 0.15s;
}
.btn-outline-dark:hover {
  background-color: var(--color-text);
  color: var(--color-white);
}

.btn-row {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
.btn-row > .btn-primary-dark,
.btn-row > .btn-outline-dark { margin-top: 0; }

.field-error {
  font-size: 0.78rem;
  color: #c94040;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

/* Addresses */
.loading-msg { font-size: 0.85rem; opacity: 0.55; text-align: center; padding: 1rem; }
.empty-addr { font-size: 0.85rem; opacity: 0.55; text-align: center; padding: 1rem 0; }

.address-item { margin-bottom: 0.75rem; }

.addr-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.25rem;
  gap: 0.5rem;
}
.addr-label-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.default-badge {
  font-size: 0.55rem;
  font-weight: 900;
  letter-spacing: 1px;
  background-color: var(--color-text);
  color: var(--color-white);
  padding: 0.15rem 0.4rem;
  border-radius: 3px;
}
.addr-actions { display: flex; gap: 0.5rem; flex-shrink: 0; }
.addr-value { font-size: 0.9rem; font-weight: 600; line-height: 1.4; }
.addr-meta { font-size: 0.8rem; opacity: 0.55; margin-top: 0.1rem; }

.mini-btn {
  background: none;
  border: none;
  font-family: inherit;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1px;
  cursor: pointer;
  padding: 0.2rem 0;
  opacity: 0.75;
  transition: opacity 0.2s;
}
.mini-btn:hover { opacity: 1; }
.mini-btn.danger { color: #c94040; }
.mini-btn.solid {
  background-color: var(--color-text);
  color: var(--color-white);
  opacity: 1;
  padding: 0.4rem 0.85rem;
  border-radius: var(--radius-full);
}

.divider {
  height: 1px;
  background-color: var(--color-gray-light);
  margin: 0.75rem 0;
  opacity: 0.5;
}

/* Danger zone */
.danger-zone {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.25rem;
  margin-top: 3rem;
  flex-wrap: wrap;
}
.danger-btn {
  background: none;
  border: none;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 900;
  letter-spacing: 1px;
  cursor: pointer;
  opacity: 0.8;
  transition: opacity 0.2s;
}
.danger-btn.red { color: #c94040; }
.danger-btn:hover { opacity: 1; }
.dz-sep { opacity: 0.3; }

@media (max-width: 820px) {
  .account-grid { grid-template-columns: 1fr; }
}
@media (max-width: 500px) {
  .account-card { padding: 1.5rem; }
  .two-col { grid-template-columns: 1fr; }
}
</style>
