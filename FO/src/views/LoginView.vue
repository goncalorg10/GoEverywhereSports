<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { login } from '@/stores/auth'

const router = useRouter()

const email = ref('')
const password = ref('')
const remember = ref(false)
const error = ref('')
const loading = ref(false)

function handleSubmit() {
  error.value = ''
  if (!email.value.trim() || !password.value) {
    error.value = 'Preenche o email e a palavra-passe.'
    return
  }
  loading.value = true
  setTimeout(() => {
    login({ email: email.value.trim(), name: 'Ricardo Silva' })
    loading.value = false
    router.push('/')
  }, 400)
}

function continueAsGuest() {
  router.push('/')
}
</script>

<template>
  <div class="login-layout">
    <!-- Left: Brand / Illustration -->
    <aside class="login-image-side">
      <div class="image-overlay"></div>

      <div class="brand-copy">
        <h1 class="brand-title">Move Fast.<br/>Wear Better.</h1>
        <p class="brand-sub">Entrega rápida de sportswear<br/>das tuas lojas favoritas.</p>
      </div>

      <div class="brand-mark">
        <div class="brand-mark-text">
          <span class="mm-top">Go</span>
          <span class="mm-mid">Everywhere</span>
          <span class="mm-bot">Sports</span>
        </div>
      </div>

      <RouterLink to="/" class="back-home" aria-label="Voltar à homepage">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        VOLTAR
      </RouterLink>
    </aside>

    <!-- Right: Form -->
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
            <a href="#" class="forgot-link">Esqueceste-te da palavra-<br/>passe?</a>
          </div>

          <p v-if="error" class="form-error">{{ error }}</p>

          <button type="submit" class="btn-login-submit" :disabled="loading">
            <span v-if="!loading">Iniciar sessão →</span>
            <span v-else>A entrar…</span>
          </button>
        </form>

        <div class="divider">
          <span>OU</span>
        </div>

        <button type="button" class="btn-guest" @click="continueAsGuest">
          Continuar como convidado
        </button>

        <p class="signup-line">
          Ainda não tens conta? <a href="#" class="signup-link">Criar conta</a>
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.login-layout {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  min-height: 100vh;
  background-color: var(--color-bg);
}

.login-image-side {
  position: relative;
  overflow: hidden;
  background-color: #e5ddd0;
  background-image: url('/images/heroes/hero-player.png');
  background-size: cover;
  background-position: center left;
  padding: 3rem 4rem;
  display: flex;
  flex-direction: column;
}

.image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(232, 222, 212, 0.15) 0%, rgba(232, 222, 212, 0.05) 60%, rgba(232, 222, 212, 0.25) 100%);
  pointer-events: none;
}

.brand-copy {
  position: relative;
  z-index: 2;
}

.brand-title {
  font-size: clamp(2.5rem, 5vw, 4.25rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  color: var(--color-text);
  line-height: 0.95;
  margin-bottom: 1.5rem;
}

.brand-sub {
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-text);
  opacity: 0.75;
  line-height: 1.45;
  max-width: 380px;
}

.brand-mark {
  position: absolute;
  right: 3rem;
  bottom: 2.5rem;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text);
  opacity: 0.85;
}

.brand-mark-text {
  display: flex;
  flex-direction: column;
  line-height: 0.85;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.01em;
}

.mm-top { font-size: 0.85rem; font-style: italic; }
.mm-mid { font-size: 1.5rem; }
.mm-bot { font-size: 0.65rem; letter-spacing: 0.5em; padding-left: 2px; margin-top: 2px; }

.back-home {
  position: absolute;
  top: 2rem;
  left: 4rem;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-decoration: none;
  color: var(--color-text);
  opacity: 0.55;
  transition: opacity 0.2s;
}
.back-home:hover { opacity: 1; }

.login-form-side {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 2rem;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background-color: var(--color-white);
  border-radius: 28px;
  padding: 2.75rem 2.5rem;
  box-shadow: 0 25px 70px rgba(30, 20, 10, 0.12);
}

.login-title {
  font-size: 1.75rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 0.4rem;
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

.form-group {
  margin-bottom: 1.1rem;
}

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
  background-color: #ecebe8;
  font-family: inherit;
  font-size: 0.9rem;
  color: var(--color-text);
  outline: none;
  transition: background-color 0.2s, border-color 0.2s;
}

.form-input::placeholder {
  color: var(--color-text);
  opacity: 0.35;
}

.form-input:focus {
  background-color: #f5f4f0;
  border-color: var(--color-text);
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
  width: 18px;
  height: 18px;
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
  box-shadow: inset 0 0 0 3px var(--color-white);
}

.cb-text {
  font-size: 0.78rem;
  line-height: 1.2;
  opacity: 0.65;
}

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
  box-shadow: 0 10px 24px rgba(26, 22, 20, 0.25);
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
  border-bottom: 1px solid #e0dcd5;
}
.divider span {
  padding: 0 1rem;
  font-size: 0.7rem;
  font-weight: 800;
  opacity: 0.5;
  letter-spacing: 1px;
}

.btn-guest {
  width: 100%;
  padding: 1rem;
  border-radius: var(--radius-full);
  background-color: transparent;
  color: var(--color-text);
  border: 1.5px solid var(--color-text);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
}
.btn-guest:hover {
  background-color: var(--color-text);
  color: var(--color-white);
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
  opacity: 1;
  margin-left: 0.2rem;
}
.signup-link:hover { text-decoration: underline; }

/* Responsive */
@media (max-width: 960px) {
  .login-layout {
    grid-template-columns: 1fr;
  }
  .login-image-side {
    min-height: 40vh;
    padding: 3rem 2rem 2rem;
    background-position: center;
  }
  .brand-mark { right: 2rem; bottom: 1.5rem; }
  .back-home { left: 2rem; top: 1.25rem; }
  .login-form-side { padding: 2rem 1.25rem 3rem; }
}

@media (max-width: 480px) {
  .login-card {
    padding: 2rem 1.5rem;
    border-radius: 22px;
  }
  .brand-title { font-size: 2.25rem; }
  .brand-sub { font-size: 0.9rem; }
}
</style>
