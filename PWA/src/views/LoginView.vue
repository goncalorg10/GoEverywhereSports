<template>
  <div class="login-screen">

    <!-- Hero -->
    <div class="hero">
      <div class="hero-texture" aria-hidden="true"></div>
      <div class="hero-top">
        <img :src="logoUrl" alt="GoEverywhere Sports" class="logo" />
      </div>
      <div class="hero-center">
        <span class="hero-pill">Portal do Estafeta</span>
      </div>
    </div>

    <!-- Card -->
    <div class="card">

      <div class="card-top">
        <div class="card-titles">
          <h1 class="title">Iniciar Sessão</h1>
          <p class="subtitle">Bem-vindo de volta</p>
        </div>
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

        <div class="form-row">
          <label class="remember">
            <input type="checkbox" v-model="rememberMe" class="cb-native" />
            <span class="cb-box"></span>
            <span class="cb-text">Manter sessão</span>
          </label>
          <router-link to="/forgot-password" class="recover-link">Recuperar acesso</router-link>
        </div>

        <button type="submit" class="btn-submit" :disabled="loading">
          {{ loading ? 'A entrar…' : 'Iniciar Sessão' }}
          <svg v-if="!loading" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>

      </form>

      <p class="card-footer">GoEverywhere Sports &bull; v2.4</p>
    </div>

  </div>
</template>

<script setup>
const logoUrl = '/assets/logo.png'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authService, courierService } from '../services/api'

const router = useRouter()
const email        = ref('')
const password     = ref('')
const rememberMe   = ref(false)
const showPassword = ref(false)
const errorMessage = ref('')
const loading      = ref(false)

onMounted(() => {
  const saved = localStorage.getItem('pwa_saved_email')
  if (saved) { email.value = saved; rememberMe.value = true }
})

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
    if (rememberMe.value) localStorage.setItem('pwa_saved_email', email.value)
    else localStorage.removeItem('pwa_saved_email')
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
  background: linear-gradient(170deg, #1a0d06 0%, #2C1A0E 45%, #3d2514 100%);
  padding: 36px 18px 32px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.hero-texture {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(234,207,168,0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(234,207,168,0.05) 1px, transparent 1px);
  background-size: 32px 32px;
  pointer-events: none;
  mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.8) 100%);
}

.hero-top {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
}

.logo {
  width: 80px;
  height: auto;
  filter: brightness(0) invert(1);
  opacity: 0.85;
}

.hero-center {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  padding: 24px 0 4px;
}

.hero-pill {
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 1px;
  color: rgba(234,207,168,0.85);
  border: 1px solid rgba(234,207,168,0.25);
  border-radius: 99px;
  padding: 12px 28px;
  background: rgba(234,207,168,0.07);
}

/* ── Card ──────────────────────────────────────────────────── */
.card {
  flex: 1;
  background: #FDFAF6;
  border-radius: 24px 24px 0 0;
  margin-top: -20px;
  padding: 32px 28px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 28px;
  box-shadow: 0 -4px 24px rgba(44,26,14,0.08);
}

.card-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.title {
  font-size: 26px;
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.5px;
  color: #1A1208;
}

.subtitle {
  font-size: 14px;
  color: #8C7B6B;
  font-weight: 500;
  margin-top: 6px;
}

/* ── Form ──────────────────────────────────────────────────── */
.form { display: flex; flex-direction: column; gap: 16px; }

.error-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #FEE2E2;
  color: #B91C1C;
  font-size: 13px;
  font-weight: 600;
  padding: 11px 14px;
  border-radius: 12px;
}

.field { display: flex; flex-direction: column; gap: 7px; }

.field-label {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #8C7B6B;
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 16px;
  color: #B2A9A0;
  pointer-events: none;
}

.input-wrap input {
  width: 100%;
  background: #F0EDE8;
  border: 1.5px solid transparent;
  border-radius: 14px;
  padding: 15px 15px 15px 44px;
  font-size: 15px;
  color: #1A1208;
  font-family: inherit;
  transition: border-color 0.18s, background 0.18s;
}

.input-wrap input.has-right { padding-right: 44px; }
.input-wrap input::placeholder { color: #C4BDB6; }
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
  padding: 4px;
  cursor: pointer;
  color: #B2A9A0;
  display: flex;
  align-items: center;
  border-radius: 6px;
  transition: color 0.15s;
}
.eye-btn:hover { color: #2C1A0E; }

/* ── Options ───────────────────────────────────────────────── */
.form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.remember { display: flex; align-items: center; gap: 9px; cursor: pointer; }
.cb-native { display: none; }

.cb-box {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 1.5px solid #C4BDB6;
  background: transparent;
  flex-shrink: 0;
  position: relative;
  transition: all 0.15s;
}

.cb-native:checked ~ .cb-box {
  background: #2C1A0E;
  border-color: #2C1A0E;
}

.cb-native:checked ~ .cb-box::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 3px;
  width: 4px;
  height: 8px;
  border: solid #EACFA8;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.cb-text { font-size: 13px; color: #8C7B6B; }

.recover-link {
  font-size: 13px;
  font-weight: 700;
  color: #2C1A0E;
  text-decoration: none;
}
.recover-link:hover { text-decoration: underline; }

/* ── Button ────────────────────────────────────────────────── */
.btn-submit {
  width: 100%;
  background: #2C1A0E;
  color: #EACFA8;
  border: none;
  border-radius: 14px;
  padding: 18px 22px;
  font-size: 15px;
  font-weight: 800;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
  letter-spacing: 0.2px;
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
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #C4BDB6;
}
</style>
