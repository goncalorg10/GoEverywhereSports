<template>
  <div class="auth-view">
    <header class="auth-header">
      <img :src="logoUrl" alt="GoEverywhere Sports" class="logo" />
      <p class="subtitle-top">Portal do Estafeta</p>
    </header>

    <main class="auth-form-section">
      <div class="title-group">
        <h1>Recuperar Palavra-passe</h1>
        <p class="subtitle description">
          Introduza o seu email para recuperar a conta. Enviaremos um código de verificação instantaneamente.
        </p>
      </div>

      <form @submit.prevent="handleRecover" class="auth-form">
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

        <button type="submit" class="btn-primary" style="margin-top: 8px;">
          Enviar Código
          <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"/>
            <path d="m12 5 7 7-7 7"/>
          </svg>
        </button>
      </form>
    </main>

    <footer class="auth-footer">
      <div class="back-link-container">
        <router-link to="/" class="back-link">
          <svg class="back-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m12 19-7-7 7-7"/>
            <path d="M19 12H5"/>
          </svg>
          Voltar ao Login
        </router-link>
      </div>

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
const email = ref('')
const errorMessage = ref('')

const handleRecover = () => {
  errorMessage.value = ''
  
  if (!email.value) {
    errorMessage.value = 'Por favor, introduza o seu email para recuperar a conta.'
    return
  }

  router.push('/verify-code')
}
</script>

<style scoped>
.description {
  font-size: 14px !important;
  line-height: 1.4;
  margin-top: 8px;
}

.back-link-container {
  margin-bottom: 40px;
}

.back-link-container .back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--cor-texto-secundario);
  text-decoration: none;
  font-weight: 500; /* Sem bold */
}

.back-link-container .back-link:hover {
  text-decoration: underline;
}

.back-link-container .back-link .back-icon {
  width: 16px;
  height: 16px;
}
</style>
