<template>
  <div class="auth-view">
    <header class="auth-header">
      <img :src="logoUrl" alt="GoEverywhere Sports" class="logo" />
      <p class="subtitle-top">Portal do Estafeta</p>
    </header>

    <main class="auth-form-section">
      <div class="title-group">
        <h1>Iniciar Sessão</h1>
        <p class="subtitle">Bem-vindo de volta</p>
      </div>

      <form @submit.prevent="handleLogin" class="auth-form">
        <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>

        <div class="input-group">
          <label for="email" class="input-label">Email</label>
          <div class="input-wrapper">
            <svg class="icon left-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            <input 
              id="email"
              type="email" 
              class="has-icon"
              v-model="email" 
              placeholder="estafeta@goeverywhere.com"
            />
          </div>
        </div>

        <div class="input-group">
          <label for="password" class="input-label">Palavra-passe</label>
          <div class="input-wrapper">
            <svg class="icon left-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input 
              id="password"
              :type="showPassword ? 'text' : 'password'" 
              class="has-icon has-right-icon"
              v-model="password" 
              placeholder="••••••••"
            />
            <button type="button" class="toggle-password" @click="showPassword = !showPassword">
              <svg v-if="!showPassword" class="icon right-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <svg v-else class="icon right-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
                <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
                <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
                <line x1="2" x2="22" y1="2" y2="22"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="form-actions">
          <label class="custom-checkbox">
            <input type="checkbox" v-model="rememberMe" />
            <span class="checkbox-text">Manter a minha<br>sessão iniciada</span>
          </label>
          <router-link to="/forgot-password" class="forgot-pwd">Recuperar<br>palavra-passe?</router-link>
        </div>

        <button type="submit" class="btn-primary">
          Iniciar Sessão
          <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"/>
            <path d="m12 5 7 7-7 7"/>
          </svg>
        </button>
      </form>
    </main>

    <footer class="auth-footer">
      <p class="register-link">
        Novo estafeta? <router-link to="/register">Cria Conta</router-link>
      </p>

      <div class="pagination-dots">
        <span class="dot"></span>
        <span class="dot active"></span>
        <span class="dot"></span>
      </div>

      <p class="version">V2.4.0 &bull; SECURED BY GOEVERYWHERE</p>
    </footer>
  </div>
</template>

<script setup>
import logoUrl from '../../../BO/public/images/logos/goeverywhere.png'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email        = ref('')
const password     = ref('')
const rememberMe   = ref(false)
const showPassword = ref(false)
const errorMessage = ref('')

// Restaurar email guardado se existir
onMounted(() => {
  const savedEmail = localStorage.getItem('saved_email')
  if (savedEmail) {
    email.value      = savedEmail
    rememberMe.value = true
  }
})

const handleLogin = () => {
  errorMessage.value = ''

  if (!email.value || !password.value) {
    errorMessage.value = 'Por favor, preenche o email e a palavra-passe.'
    return
  }

  // Persistência de sessão
  if (rememberMe.value) {
    localStorage.setItem('saved_email', email.value)
    localStorage.setItem('session_active', 'true')
  } else {
    localStorage.removeItem('saved_email')
    sessionStorage.setItem('session_active', 'true')
  }

  router.push('/deliveries')
}
</script>
