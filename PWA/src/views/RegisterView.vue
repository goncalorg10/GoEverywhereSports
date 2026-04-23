<template>
  <div class="auth-view">
    <header class="auth-header">
      <img :src="logoUrl" alt="GoEverywhere Sports" class="logo" />
      <p class="subtitle-top">Portal do Estafeta</p>
    </header>

    <main class="auth-form-section">
      <div class="title-group">
        <h1>Criar Conta</h1>
        <p class="subtitle">Junta-te à equipa</p>
      </div>

      <form @submit.prevent="handleRegister" class="auth-form">
        <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>

        <!-- Nome Completo -->
        <div class="input-group">
          <label for="name" class="input-label">Nome Completo</label>
          <div class="input-wrapper">
            <input 
              id="name"
              type="text" 
              v-model="name" 
              placeholder="Introduza o seu nome"
            />
          </div>
        </div>

        <!-- Email -->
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

        <!-- Telemóvel -->
        <div class="input-group">
          <label for="phone" class="input-label">Telemóvel</label>
          <div class="input-wrapper">
            <svg class="icon left-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <input 
              id="phone"
              type="tel" 
              class="has-icon"
              v-model="phone" 
              placeholder="+351 912 345 678"
            />
          </div>
        </div>

        <!-- Palavra-passe -->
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

        <div class="form-actions" style="margin-top: 8px;">
          <label class="custom-checkbox">
            <input type="checkbox" v-model="acceptTerms" />
            <span class="checkbox-text">Aceito os termos e condições</span>
          </label>
        </div>

        <button type="submit" class="btn-primary">
          Criar Conta
          <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"/>
            <path d="m12 5 7 7-7 7"/>
          </svg>
        </button>
      </form>
    </main>

    <footer class="auth-footer">
      <p class="register-link">
        Já tens conta? <router-link to="/">Iniciar Sessão</router-link>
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
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')
const acceptTerms = ref(false)

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const errorMessage = ref('')

const handleRegister = () => {
  errorMessage.value = ''
  
  if (!name.value || !email.value || !phone.value || !password.value || !confirmPassword.value) {
    errorMessage.value = 'Por favor, preenche todos os campos obrigatórios.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'As palavras-passe não coincidem.'
    return
  }

  if (!acceptTerms.value) {
    errorMessage.value = 'Deves aceitar os termos e condições para criar conta.'
    return
  }

  // Comportamento mock para redirecionar após sucesso
  router.push('/deliveries')
}
</script>
