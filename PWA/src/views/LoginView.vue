<template>
  <div class="login-screen">

    <!-- Hero -->
    <div class="hero">
      <div class="hero-texture" aria-hidden="true"></div>
      <div class="hero-body">
        <img :src="logoUrl" alt="GoEverywhere Sports" class="logo" />
        <h2 class="brand-name">GoEverywhere Sports</h2>
        <span class="hero-badge">Portal do Estafeta</span>
      </div>
    </div>

    <!-- Card -->
    <div class="card">
      <div class="card-titles">
        <h1 class="title">Iniciar Sessão</h1>
        <p class="subtitle">Acede à tua conta de estafeta</p>
      </div>

      <form @submit.prevent="handleLogin" class="form">

        <div v-if="errorMessage" class="error-banner">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {{ errorMessage }}
        </div>

        <div class="field">
          <label class="field-label">Email</label>
          <div class="input-wrap">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            <input type="email" v-model="email" placeholder="o.teu@email.com" autocomplete="email" />
          </div>
        </div>

        <div class="field">
          <label class="field-label">Palavra-passe</label>
          <div class="input-wrap">
            <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input :type="showPassword ? 'text' : 'password'" v-model="password" placeholder="••••••••" autocomplete="current-password" class="has-right" />
            <button type="button" class="eye-btn" @click="showPassword = !showPassword" tabindex="-1">
              <svg v-if="!showPassword" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
              <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
            </button>
          </div>
        </div>

        <button type="submit" class="btn-submit" :disabled="loading">
          <span>{{ loading ? 'A entrar…' : 'Iniciar Sessão' }}</span>
          <svg v-if="!loading" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>

      </form>

      <p class="card-footer">GoEverywhere Sports</p>
    </div>

  </div>
</template>

<script setup>
const logoUrl = '/assets/logo.png'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService, courierService } from '../services/api'

const router = useRouter()
const email        = ref('')
const password     = ref('')
const showPassword = ref(false)
const errorMessage = ref('')
const loading      = ref(false)

// Localizações fixas em pontos conhecidos de Lisboa
const COURIER_LOCATIONS = [
  { lat: 38.7077, lng: -9.1365 }, // Praça do Comércio
  { lat: 38.7267, lng: -9.1503 }, // Parque Eduardo VII
  { lat: 38.7686, lng: -9.0955 }, // Parque das Nações
  { lat: 38.6964, lng: -9.2048 }, // Belém
  { lat: 38.7132, lng: -9.1387 }, // Rossio
  { lat: 38.7367, lng: -9.1446 }, // Saldanha
  { lat: 38.7139, lng: -9.1334 }, // Alfama
  { lat: 38.7140, lng: -9.1620 }, // Campo de Ourique
  { lat: 38.7186, lng: -9.1439 }, // Av. da Liberdade
  { lat: 38.7529, lng: -9.1841 }, // Benfica
]

function getCourierLocation(user) {
  const key = user?.username ?? user?.email ?? String(user?.id ?? '')
  let hash = 0
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  return COURIER_LOCATIONS[hash % COURIER_LOCATIONS.length]
}

const handleLogin = async () => {
  errorMessage.value = ''
  if (!email.value || !password.value) {
    errorMessage.value = 'Preenche o email e a palavra-passe.'
    return
  }
  loading.value = true
  try {
    const res = await authService.login(email.value, password.value)
    localStorage.setItem('pwa_jwt', res.jwt)
    try {
      const profileRes = await courierService.getMyProfile()
      const profiles = profileRes.data ?? []
      const profile = profiles[0] // backend already scopes to logged-in user
      if (profile) {
        const { lat, lng } = getCourierLocation(profile.user ?? res.user)
        const merged = { ...profile, courierStatus: 'disponivel', latitude: lat, longitude: lng, user: profile.user ?? { id: res.user.id, username: res.user.username, email: res.user.email } }
        localStorage.setItem('pwa_courier_profile', JSON.stringify(merged))
        try { await courierService.updateStatus(profile.documentId, 'disponivel') } catch {}
        try { await courierService.updateLocation(profile.documentId, lat, lng) } catch {}
      }
    } catch (e) { console.error('[perfil] erro:', e) }
    router.push('/deliveries')
  } catch {
    errorMessage.value = 'Email ou palavra-passe incorretos.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-screen {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: #EAE6DF;
}

/* ── Hero ──────────────────────────────────────────────────── */
.hero {
  position: relative;
  background: linear-gradient(160deg, #1a0d06 0%, #2C1A0E 50%, #3d2514 100%);
  padding: 56px 24px 64px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-texture {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(234,207,168,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(234,207,168,0.04) 1px, transparent 1px);
  background-size: 28px 28px;
  pointer-events: none;
  mask-image: radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, transparent 75%);
}

.hero-body {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.logo {
  width: 72px;
  height: auto;
  filter: brightness(0) invert(1);
  opacity: 0.9;
}

.brand-name {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: rgba(234,207,168,0.55);
}

.hero-badge {
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: #EACFA8;
  border: 1px solid rgba(234,207,168,0.2);
  border-radius: 99px;
  padding: 10px 24px;
  background: rgba(234,207,168,0.06);
  margin-top: 4px;
}

/* ── Card ──────────────────────────────────────────────────── */
.card {
  flex: 1;
  background: #FDFAF6;
  border-radius: 28px 28px 0 0;
  margin-top: -28px;
  padding: 36px 28px 40px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  box-shadow: 0 -8px 32px rgba(44,26,14,0.1);
}

.card-titles { display: flex; flex-direction: column; gap: 6px; margin-top: 16px; }

.title {
  font-size: 28px;
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.5px;
  color: #1A1208;
}

.subtitle {
  font-size: 14px;
  color: #9C8E82;
  font-weight: 500;
}

/* ── Form ──────────────────────────────────────────────────── */
.form { display: flex; flex-direction: column; gap: 18px; }

.error-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #FEE2E2;
  color: #B91C1C;
  font-size: 13px;
  font-weight: 600;
  padding: 12px 14px;
  border-radius: 12px;
}

.field { display: flex; flex-direction: column; gap: 8px; }

.field-label {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #9C8E82;
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 16px;
  color: #C4BAB0;
  pointer-events: none;
}

.input-wrap input {
  width: 100%;
  background: #F2EEE8;
  border: 1.5px solid transparent;
  border-radius: 16px;
  padding: 16px 16px 16px 46px;
  font-size: 15px;
  color: #1A1208;
  font-family: inherit;
  transition: border-color 0.18s, background 0.18s;
}

.input-wrap input.has-right { padding-right: 46px; }
.input-wrap input::placeholder { color: #C8C0B8; }
.input-wrap input:focus {
  outline: none;
  border-color: #2C1A0E;
  background: #EAE6DF;
}

.eye-btn {
  position: absolute;
  right: 13px;
  background: none;
  border: none;
  padding: 6px;
  cursor: pointer;
  color: #C4BAB0;
  display: flex;
  align-items: center;
  border-radius: 8px;
  transition: color 0.15s;
}
.eye-btn:hover { color: #2C1A0E; }

/* ── Button ────────────────────────────────────────────────── */
.btn-submit {
  width: 100%;
  background: #2C1A0E;
  color: #EACFA8;
  border: none;
  border-radius: 16px;
  padding: 18px 22px;
  font-size: 15px;
  font-weight: 800;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  letter-spacing: 0.2px;
  margin-top: 24px;
  transition: background 0.18s, transform 0.15s;
}

.btn-submit:hover:not(:disabled) {
  background: #1a0f08;
  transform: translateY(-1px);
}

.btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }

/* ── Footer ────────────────────────────────────────────────── */
.card-footer {
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #C8C0B8;
  margin-top: auto;
}
</style>
