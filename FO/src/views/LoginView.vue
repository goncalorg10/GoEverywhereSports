<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { login } from '@/stores/auth'
import { authService, storeService } from '@/services/api'

const router = useRouter()

const email = ref('')
const password = ref('')
const remember = ref(false)
const error = ref('')
const loading = ref(false)

async function handleSubmit() {
  error.value = ''
  if (!email.value.trim() || !password.value) {
    error.value = 'Preenche o email e a palavra-passe.'
    return
  }
  loading.value = true
  try {
    const res = await authService.login(email.value.trim(), password.value)
    localStorage.setItem('jwt', res.jwt)
    const fullUser = await authService.getMe()
    login({ user: fullUser, token: res.jwt })
    if (fullUser.slug) {
      router.push(`/lojas/${fullUser.slug}/painel`)
    } else {
      router.push('/')
    }
  } catch (e) {
    error.value = e.message || 'Email ou palavra-passe incorretos.'
  } finally {
    loading.value = false
  }
}

function continueAsGuest() {
  router.push('/')
}
</script>

<template>
  <div class="login-layout">

    <!-- Background overlay -->
    <div class="bg-overlay"></div>

    <!-- Back link -->
    <RouterLink to="/" class="back-home">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      VOLTAR
    </RouterLink>

    <!-- Brand copy (bottom-left) -->
    <div class="brand-copy">
      <h1 class="brand-title">Move Fast.<br/>Wear Better.</h1>
      <p class="brand-sub">Entrega rápida de sportswear<br/>das tuas lojas favoritas.</p>
    </div>

    <!-- Glass card -->
    <section class="login-form-side">
      <div class="login-card">
        <h2 class="login-title">Iniciar Sessão</h2>
        <p class="login-sub">Acede à tua conta para continuar</p>

        <form @submit.prevent="handleSubmit" class="login-form">
          <div class="form-group">
            <label class="form-label">EMAIL</label>
            <div class="input-wrapper">
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </span>
              <input v-model="email" type="email" placeholder="exemplo@gmail.com" class="form-input" autocomplete="email" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">PALAVRA-PASSE</label>
            <div class="input-wrapper">
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <input v-model="password" type="password" placeholder="••••••••" class="form-input" autocomplete="current-password" />
            </div>
          </div>

          <div class="form-options">
            <label class="checkbox-label">
              <input v-model="remember" type="checkbox" class="cb-input" />
              <span class="cb-custom"></span>
              <span class="cb-text">Manter sessão<br/>iniciada</span>
            </label>
            <a href="#" class="forgot-link">Esqueceste-te da<br/>palavra-passe?</a>
          </div>

          <p v-if="error" class="form-error">{{ error }}</p>

          <button type="submit" class="btn-login-submit" :disabled="loading">
            <span v-if="!loading">Iniciar sessão →</span>
            <span v-else>A entrar…</span>
          </button>
        </form>

        <div class="divider"><span>OU</span></div>

        <button type="button" class="btn-guest" @click="continueAsGuest">
          Continuar como convidado
        </button>

        <p class="signup-line">
          Ainda não tens conta? <RouterLink to="/registo" class="signup-link">Criar conta</RouterLink>
        </p>
      </div>
    </section>

  </div>
</template>

<style scoped>
.login-layout {
  min-height: 100vh;
  position: relative;
  background-color: #e3d6c5;
  background-image: url('/images/heroes/hero-player.png');
  background-size: auto 100%;
  background-repeat: no-repeat;
  background-position: left center;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.bg-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(20, 15, 10, 0.1) 0%,
    rgba(20, 15, 10, 0.05) 50%,
    rgba(20, 15, 10, 0.0) 100%
  );
  pointer-events: none;
}

/* Back link */
.back-home {
  position: absolute;
  top: 2.5rem;
  left: 3rem;
  z-index: 10;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-decoration: none;
  color: #2c1e16;
  opacity: 0.8;
  transition: opacity 0.2s;
}
.back-home:hover { opacity: 1; }

/* Brand copy */
.brand-copy {
  position: absolute;
  top: 50%;
  left: 45%;
  transform: translate(-50%, -50%);
  z-index: 10;
  text-align: center;
}

.brand-title {
  font-size: clamp(2.5rem, 4.5vw, 4rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  color: #2c1e16;
  line-height: 0.95;
  margin-bottom: 1rem;
  text-shadow: none;
}

.brand-sub {
  font-size: 1rem;
  font-weight: 500;
  color: rgba(44, 30, 22, 0.85);
  line-height: 1.45;
}

/* Form side */
.login-form-side {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 2.5rem;
  margin-right: 4rem;
  border-radius: 32px;
  height: auto;
  width: 380px;
  flex-shrink: 0;
  background: #f8f6f2;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
}

/* Glass card */
.login-card {
  width: 100%;
  max-width: 360px;
  background: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border: none;
  border-radius: 0;
  padding: 0;
  box-shadow: none;
}

.login-title {
  font-size: 1.75rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 0.4rem;
  color: var(--color-text);
}

.login-sub {
  font-size: 0.9rem;
  opacity: 0.6;
  margin-bottom: 1.75rem;
}

.login-form {
  display: flex;
  flex-direction: column;
}

.form-group { margin-bottom: 1.1rem; }

.form-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  margin-bottom: 0.5rem;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 1rem;
  color: var(--color-text);
  opacity: 0.45;
  display: flex;
}

.form-input {
  width: 100%;
  padding: 0.95rem 1rem 0.95rem 2.5rem;
  border-radius: var(--radius-full);
  border: 1px solid transparent;
  background-color: rgba(255, 255, 255, 0.6);
  font-family: inherit;
  font-size: 0.9rem;
  color: var(--color-text);
  outline: none;
  transition: background-color 0.2s, border-color 0.2s;
}
.form-input::placeholder { color: var(--color-text); opacity: 0.35; }
.form-input:focus {
  background-color: rgba(255, 255, 255, 0.85);
  border-color: rgba(26, 22, 20, 0.3);
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin: 0.5rem 0 1.25rem;
}

.checkbox-label {
  display: inline-flex;
  align-items: flex-start;
  gap: 0.5rem;
  cursor: pointer;
  user-select: none;
}

.cb-input { position: absolute; opacity: 0; pointer-events: none; }

.cb-custom {
  width: 18px; height: 18px;
  border-radius: 50%;
  border: 1.5px solid var(--color-text);
  flex-shrink: 0;
  display: inline-block;
  margin-top: 1px;
  position: relative;
  transition: background-color 0.15s;
}
.cb-input:checked + .cb-custom {
  background-color: var(--color-text);
  box-shadow: inset 0 0 0 3px rgba(253,250,246,0.8);
}

.cb-text { font-size: 0.78rem; line-height: 1.2; opacity: 0.65; }

.forgot-link {
  font-size: 0.78rem;
  font-weight: 800;
  line-height: 1.2;
  color: var(--color-text);
  text-decoration: none;
  text-align: right;
}
.forgot-link:hover { text-decoration: underline; }

.form-error {
  font-size: 0.8rem;
  color: #c94040;
  margin-bottom: 0.75rem;
  font-weight: 600;
}

.btn-login-submit {
  width: 100%;
  padding: 1rem;
  border-radius: var(--radius-full);
  background-color: var(--color-text);
  color: var(--color-white);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 800;
  cursor: pointer;
  border: none;
  transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
}
.btn-login-submit:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(26, 22, 20, 0.3);
}
.btn-login-submit:disabled { opacity: 0.6; cursor: not-allowed; }

.divider {
  display: flex;
  align-items: center;
  margin: 1.75rem 0 1.1rem;
}
.divider::before, .divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid rgba(26,22,20,0.12);
}
.divider span {
  padding: 0 1rem;
  font-size: 0.7rem;
  font-weight: 800;
  opacity: 0.45;
  letter-spacing: 1px;
}

.btn-guest {
  width: 100%;
  padding: 1rem;
  border-radius: var(--radius-full);
  background-color: transparent;
  color: var(--color-text);
  border: 1.5px solid rgba(26,22,20,0.3);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
.btn-guest:hover {
  background-color: var(--color-text);
  color: var(--color-white);
  border-color: var(--color-text);
}

.signup-line {
  text-align: center;
  font-size: 0.8rem;
  opacity: 0.65;
  margin-top: 1.5rem;
}

.signup-link {
  font-weight: 800;
  color: var(--color-text);
  text-decoration: none;
  margin-left: 0.2rem;
}
.signup-link:hover { text-decoration: underline; }

/* Responsive */
@media (max-width: 960px) {
  .login-layout {
    justify-content: center;
    background-position: center;
  }
  .login-form-side {
    padding: 2rem 1.5rem;
    min-height: 100vh;
  }
  .brand-copy { bottom: auto; top: 30%; left: 1.5rem; }
  .brand-title { font-size: 2.25rem; }
  .brand-mark { display: none; }
  .back-home { left: 1.5rem; top: 1.5rem; }
}

@media (max-width: 480px) {
  .login-card { padding: 2rem 1.5rem; border-radius: 22px; }
  .brand-copy { display: none; }
}
</style>
