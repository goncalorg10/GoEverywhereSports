<template>
  <div class="auth-view">
    <header class="auth-header">
      <img :src="logoUrl" alt="GoEverywhere Sports" class="logo" />
      <p class="subtitle-top">Portal do Estafeta</p>
    </header>

    <main class="auth-form-section">
      <div class="title-group">
        <h1>Nova Palavra-passe</h1>
        <p class="subtitle description">
          Crie uma nova palavra-passe segura para a sua conta
        </p>
      </div>

      <form @submit.prevent="handleSave" class="auth-form">
        <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>

        <!-- Nova Palavra-passe -->
        <div class="input-group">
          <label for="password" class="input-label">Nova Palavra-passe</label>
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

        <!-- Confirmar Palavra-passe -->
        <div class="input-group">
          <label for="confirmPassword" class="input-label">Confirmar Palavra-passe</label>
          <div class="input-wrapper">
            <svg class="icon left-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input 
              id="confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'" 
              class="has-icon has-right-icon"
              v-model="confirmPassword" 
              placeholder="••••••••"
            />
            <button type="button" class="toggle-password" @click="showConfirmPassword = !showConfirmPassword">
              <svg v-if="!showConfirmPassword" class="icon right-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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

        <button type="submit" class="btn-primary" style="margin-top: 8px;">
          Guardar palavra-passe
          <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"/>
            <path d="m12 5 7 7-7 7"/>
          </svg>
        </button>
      </form>
    </main>

    <footer class="auth-footer">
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
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const errorMessage = ref('')

const handleSave = () => {
  errorMessage.value = ''
  
  if (!password.value || !confirmPassword.value) {
    errorMessage.value = 'Por favor preencha ambas as palavras-passe.'
    return
  }

  if (password.value.length < 8) {
    errorMessage.value = 'A palavra-passe deve ter pelo menos 8 caracteres.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'As palavras-passe não coincidem.'
    return
  }

  router.push('/password-success')
}
</script>

<style scoped>
.description {
  font-size: 14px !important;
  line-height: 1.4;
  margin-top: 8px;
}
</style>
