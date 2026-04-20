<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { isLoggedIn, currentUser, logout, updateUser } from '@/stores/auth'

const router = useRouter()

onMounted(() => {
  if (!isLoggedIn.value) router.replace('/login')
})

const editingProfile = ref(false)

const profileDraft = reactive({
  name: currentUser.value?.name || '',
  email: currentUser.value?.email || '',
  phone: currentUser.value?.phone || ''
})

function startEditProfile() {
  profileDraft.name = currentUser.value?.name || ''
  profileDraft.email = currentUser.value?.email || ''
  profileDraft.phone = currentUser.value?.phone || ''
  editingProfile.value = true
}
function cancelEditProfile() { editingProfile.value = false }
function saveProfile() {
  updateUser({ name: profileDraft.name, email: profileDraft.email, phone: profileDraft.phone })
  editingProfile.value = false
}

const addresses = ref([
  { id: 1, label: 'CASA (PRINCIPAL)', value: 'Rua das Flores 123, 1200-001 Lisboa' },
  { id: 2, label: 'TRABALHO', value: 'Avenida da Liberdade 45, 1050-001 Lisboa' }
])
const editingAddressId = ref(null)
const addressDraft = ref({ label: '', value: '' })

function startEditAddress(addr) {
  editingAddressId.value = addr.id
  addressDraft.value = { label: addr.label, value: addr.value }
}
function saveAddress() {
  const addr = addresses.value.find(a => a.id === editingAddressId.value)
  if (addr) {
    addr.label = addressDraft.value.label
    addr.value = addressDraft.value.value
  }
  editingAddressId.value = null
}
function cancelEditAddress() { editingAddressId.value = null }
function removeAddress(id) {
  const idx = addresses.value.findIndex(a => a.id === id)
  if (idx !== -1 && confirm('Remover esta morada?')) addresses.value.splice(idx, 1)
}
function addAddress() {
  const newId = Math.max(0, ...addresses.value.map(a => a.id)) + 1
  addresses.value.push({ id: newId, label: 'NOVA MORADA', value: '' })
  startEditAddress(addresses.value[addresses.value.length - 1])
}

const twoFA = ref(true)

const payments = ref([
  { id: 1, type: 'card', label: 'Visa **** 1234', badge: 'VISA' },
  { id: 2, type: 'mbway', label: 'MB Way', badge: 'MBW' }
])
function removePayment(id) {
  const idx = payments.value.findIndex(p => p.id === id)
  if (idx !== -1 && confirm('Remover este método?')) payments.value.splice(idx, 1)
}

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
      <p class="account-sub">Gere as tuas informações pessoais</p>
    </div>

    <div class="account-grid">
      <!-- Info Pessoal -->
      <section class="account-card animate-fade-up stagger-2">
        <h2 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          INFORMAÇÃO PESSOAL
        </h2>

        <template v-if="!editingProfile">
          <div class="info-block">
            <p class="info-label">NOME COMPLETO</p>
            <p class="info-value">{{ currentUser?.name || '—' }}</p>
          </div>
          <div class="info-block">
            <p class="info-label">EMAIL</p>
            <p class="info-value">{{ currentUser?.email || '—' }}</p>
          </div>
          <div class="info-block">
            <p class="info-label">TELEFONE</p>
            <p class="info-value">{{ currentUser?.phone || '—' }}</p>
          </div>
          <button class="btn-primary-dark" @click="startEditProfile">EDITAR DADOS</button>
        </template>

        <template v-else>
          <div class="info-block">
            <label class="info-label">NOME COMPLETO</label>
            <input v-model="profileDraft.name" type="text" class="edit-input" />
          </div>
          <div class="info-block">
            <label class="info-label">EMAIL</label>
            <input v-model="profileDraft.email" type="email" class="edit-input" />
          </div>
          <div class="info-block">
            <label class="info-label">TELEFONE</label>
            <input v-model="profileDraft.phone" type="tel" class="edit-input" />
          </div>
          <div class="btn-row">
            <button class="btn-primary-dark" @click="saveProfile">GUARDAR</button>
            <button class="btn-outline-dark" @click="cancelEditProfile">CANCELAR</button>
          </div>
        </template>
      </section>

      <!-- Moradas -->
      <section class="account-card alt animate-fade-up stagger-3">
        <h2 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          MORADAS
        </h2>

        <div v-for="(addr, idx) in addresses" :key="addr.id" class="address-item">
          <template v-if="editingAddressId !== addr.id">
            <div class="addr-header">
              <p class="info-label">{{ addr.label }}</p>
              <div class="addr-actions">
                <button class="mini-btn" @click="startEditAddress(addr)">EDITAR</button>
                <button class="mini-btn danger" @click="removeAddress(addr.id)">REMOVER</button>
              </div>
            </div>
            <p class="addr-value">{{ addr.value || '(vazio)' }}</p>
          </template>
          <template v-else>
            <input v-model="addressDraft.label" type="text" class="edit-input small" placeholder="Etiqueta (ex: CASA)" />
            <input v-model="addressDraft.value" type="text" class="edit-input" placeholder="Morada completa" />
            <div class="btn-row">
              <button class="mini-btn solid" @click="saveAddress">GUARDAR</button>
              <button class="mini-btn" @click="cancelEditAddress">CANCELAR</button>
            </div>
          </template>
          <div v-if="idx < addresses.length - 1 && editingAddressId !== addr.id" class="divider"></div>
        </div>

        <button class="btn-outline-dark" @click="addAddress">+ ADICIONAR NOVA MORADA</button>
      </section>

      <!-- Segurança -->
      <section class="account-card alt animate-fade-up stagger-4">
        <h2 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          SEGURANÇA
        </h2>

        <div class="security-row">
          <div>
            <p class="info-value">Autenticação de dois fatores</p>
            <p class="info-label">Proteção extra da conta</p>
          </div>
          <button class="toggle-switch" :class="{ active: twoFA }" @click="twoFA = !twoFA" :aria-pressed="twoFA">
            <span class="toggle-circle"></span>
          </button>
        </div>

        <button class="btn-outline-dark">ALTERAR PALAVRA-PASSE</button>
      </section>

      <!-- Pagamentos -->
      <section class="account-card animate-fade-up stagger-5">
        <h2 class="card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
          PAGAMENTOS
        </h2>

        <div class="payment-list">
          <div v-for="p in payments" :key="p.id" class="payment-item">
            <span class="pay-badge">{{ p.badge }}</span>
            <span class="pay-label">{{ p.label }}</span>
            <button class="mini-btn danger" @click="removePayment(p.id)">REMOVER</button>
          </div>
          <p v-if="payments.length === 0" class="empty-payment">Ainda não adicionaste métodos de pagamento.</p>
        </div>

        <button class="btn-primary-dark">+ ADICIONAR MÉTODO</button>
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
  opacity: 0.65;
  margin-top: 0.5rem;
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
}
.edit-input.small { margin-bottom: 0.5rem; }
.edit-input:focus { border-color: var(--color-text); }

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
  transition: transform 0.15s, box-shadow 0.15s;
}
.btn-primary-dark:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(26,22,20,0.2);
}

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
  margin-top: auto;
}
.btn-row > * { margin-top: 0; }

/* Addresses */
.address-item { margin-bottom: 1rem; }
.addr-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.25rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.addr-actions { display: flex; gap: 0.5rem; }
.addr-value { font-size: 0.9rem; }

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
  margin: 1rem 0;
  opacity: 0.5;
}

/* Security */
.security-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  gap: 1rem;
}

.toggle-switch {
  width: 44px;
  height: 24px;
  background-color: var(--color-gray-light);
  border-radius: var(--radius-full);
  border: none;
  padding: 0;
  cursor: pointer;
  position: relative;
  transition: background-color 0.2s;
}
.toggle-switch.active { background-color: var(--color-text); }

.toggle-circle {
  width: 18px;
  height: 18px;
  background-color: var(--color-white);
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: 3px;
  transition: left 0.2s;
}
.toggle-switch.active .toggle-circle { left: calc(100% - 21px); }

/* Payments */
.payment-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
}

.payment-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
}
.pay-badge {
  background-color: var(--color-text);
  color: var(--color-white);
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.65rem;
  font-weight: 900;
}
.pay-label { flex: 1; font-size: 0.9rem; font-weight: 700; }
.empty-payment {
  font-size: 0.85rem;
  opacity: 0.55;
  text-align: center;
  padding: 1rem;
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
  .addr-header { flex-direction: column; align-items: flex-start; }
}
</style>
