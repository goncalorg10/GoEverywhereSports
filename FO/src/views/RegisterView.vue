<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { login } from '@/stores/auth'
import { authService } from '@/services/api'

const router = useRouter()

const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const loading = ref(false)

async function handleSubmit() {
  error.value = ''
  if (!username.value.trim() || !email.value.trim() || !password.value) {
    error.value = 'Preenche todos os campos.'
    return
  }
  if (password.value !== confirmPassword.value) {
    error.value = 'As palavras-passe não coincidem.'
    return
  }
  if (password.value.length < 6) {
    error.value = 'A palavra-passe deve ter pelo menos 6 caracteres.'
    return
  }
  loading.value = true
  try {
    const res = await authService.register(username.value.trim(), email.value.trim(), password.value)
    login({ user: res.user, token: res.jwt })
    router.push('/')
  } catch (e) {
    error.value = e.message || 'Erro ao criar conta. Tenta novamente.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-layout">
    <div class="bg-overlay"></div>

    <!-- Right panel background with animated orbs -->
    <div class="right-bg" aria-hidden="true">
      <div class="rb-orb rb-orb-a"></div>
      <div class="rb-orb rb-orb-b"></div>
      <div class="rb-orb rb-orb-c"></div>
    </div>

    <RouterLink to="/" class="back-home">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      VOLTAR
    </RouterLink>

    <div class="brand-copy">
      <h1 class="brand-title">Junta-te a<br/>nós hoje.</h1>
      <p class="brand-sub">Cria a tua conta e começa<br/>a receber as tuas encomendas.</p>
    </div>

    <section class="login-form-side">
      <div class="login-card">
        <h2 class="login-title">Criar Conta</h2>
        <p class="login-sub">Preenche os dados para te registares</p>

        <form @submit.prevent="handleSubmit" class="login-form">
          <div class="form-group">
            <label class="form-label">NOME DE UTILIZADOR</label>
            <div class="input-wrapper">
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
              <input v-model="username" type="text" placeholder="ex: joaosilva" class="form-input" autocomplete="username" />
            </div>
          </div>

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
              <input v-model="password" type="password" placeholder="••••••••" class="form-input" autocomplete="new-password" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">CONFIRMAR PALAVRA-PASSE</label>
            <div class="input-wrapper">
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <input v-model="confirmPassword" type="password" placeholder="••••••••" class="form-input" autocomplete="new-password" />
            </div>
          </div>

          <p v-if="error" class="form-error">{{ error }}</p>

          <button type="submit" class="btn-login-submit" :disabled="loading">
            <span v-if="!loading">Criar conta →</span>
            <span v-else>A criar conta…</span>
          </button>
        </form>

        <p class="signup-line">
          Já tens conta? <RouterLink to="/login" class="signup-link">Iniciar sessão</RouterLink>
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.login-layout {
  height: 100vh;
  overflow: hidden;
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
  background: linear-gradient(to right, rgba(20,15,10,0.1) 0%, rgba(20,15,10,0.05) 50%, rgba(20,15,10,0.0) 100%);
  pointer-events: none;
}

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

.brand-copy {
  position: absolute;
  top: 45%;
  left: 42%;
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
}
.brand-sub {
  font-size: 1rem;
  font-weight: 500;
  color: rgba(44,30,22,0.85);
  line-height: 1.45;
}

/* Right animated background */
.right-bg {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 40%;
  min-width: 450px;
  z-index: 3;
  background: linear-gradient(145deg, #2c1e16 0%, #140a05 100%);
  overflow: hidden;
}

.rb-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(55px);
}

.rb-orb-a {
  width: 420px; height: 420px;
  background: radial-gradient(circle, rgba(227, 214, 197, 0.15) 0%, rgba(138, 107, 78, 0.2) 45%, transparent 70%);
  opacity: 0.9;
  top: 20%; left: 55%;
  animation: rb-float-a 9s ease-in-out infinite;
}
.rb-orb-b {
  width: 360px; height: 360px;
  background: radial-gradient(circle, rgba(186, 140, 99, 0.15) 0%, rgba(82, 50, 26, 0.2) 45%, transparent 70%);
  opacity: 0.85;
  top: 60%; left: 10%;
  animation: rb-float-b 11s ease-in-out infinite;
  animation-delay: -4s;
}
.rb-orb-c {
  width: 280px; height: 280px;
  background: radial-gradient(circle, rgba(138, 107, 78, 0.2) 0%, rgba(44, 30, 22, 0.3) 45%, transparent 70%);
  opacity: 0.8;
  top: 10%; left: 5%;
  animation: rb-float-c 13s ease-in-out infinite;
  animation-delay: -7s;
}

@keyframes rb-float-a {
  0%, 100% { top: 15%; left: 55%; transform: scale(1); }
  33%  { top: 60%; left: 25%; transform: scale(1.2); }
  66%  { top: 10%; left: 10%; transform: scale(0.85); }
}
@keyframes rb-float-b {
  0%, 100% { top: 60%; left: 10%; transform: scale(1); }
  33%  { top: 20%; left: 60%; transform: scale(0.9); }
  66%  { top: 70%; left: 65%; transform: scale(1.15); }
}
@keyframes rb-float-c {
  0%, 100% { top: 10%; left: 5%; transform: scale(1); }
  40%  { top: 50%; left: 50%; transform: scale(1.1); }
  80%  { top: 75%; left: 20%; transform: scale(0.9); }
}

.login-form-side {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 2.5rem;
  margin-right: 6rem;
  border-radius: 28px;
  width: 390px;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(32px);
  -webkit-backdrop-filter: blur(32px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.12);
}

.login-card { width: 100%; max-width: 360px; }

.login-title {
  font-size: 1.75rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 0.4rem;
  color: #fff;
}
.login-sub { font-size: 0.9rem; color: rgba(255,255,255,0.55); margin-bottom: 1.75rem; }

.login-form { display: flex; flex-direction: column; }
.form-group { margin-bottom: 1.1rem; }
.form-label { display: block; font-size: 0.7rem; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 0.5rem; color: rgba(255,255,255,0.65); }

.input-wrapper { position: relative; display: flex; align-items: center; }
.input-icon { position: absolute; left: 1rem; color: rgba(255,255,255,0.45); display: flex; }

.form-input {
  width: 100%;
  padding: 0.95rem 1rem 0.95rem 2.5rem;
  border-radius: var(--radius-full);
  border: 1px solid rgba(255,255,255,0.12);
  background-color: rgba(255,255,255,0.08);
  font-family: inherit;
  font-size: 0.9rem;
  color: #fff;
  outline: none;
  transition: background-color 0.2s, border-color 0.2s;
}
.form-input::placeholder { color: rgba(255,255,255,0.3); }
.form-input:focus { background-color: rgba(255,255,255,0.14); border-color: rgba(255,255,255,0.3); }

.form-error { font-size: 0.8rem; color: #f07070; margin-bottom: 0.75rem; font-weight: 600; }

.btn-login-submit {
  width: 100%;
  padding: 1rem;
  border-radius: var(--radius-full);
  background-color: #fff;
  color: #1a0e08;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 800;
  cursor: pointer;
  border: none;
  margin-top: 0.5rem;
  transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
}
.btn-login-submit:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 10px 24px rgba(0,0,0,0.4); }
.btn-login-submit:disabled { opacity: 0.5; cursor: not-allowed; }

.signup-line { text-align: center; font-size: 0.8rem; color: rgba(255,255,255,0.5); margin-top: 1.5rem; }
.signup-link { font-weight: 800; color: #fff; text-decoration: none; margin-left: 0.2rem; }
.signup-link:hover { text-decoration: underline; }

@media (max-width: 960px) {
  .login-layout { justify-content: center; background-position: center; }
  .login-form-side { padding: 2rem 1.5rem; min-height: 100vh; }
  .brand-copy { top: 20%; left: 1.5rem; }
  .brand-title { font-size: 2.25rem; }
  .back-home { left: 1.5rem; top: 1.5rem; }
}
@media (max-width: 480px) {
  .brand-copy { display: none; }
}
</style>
