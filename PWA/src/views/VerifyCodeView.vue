<template>
  <div class="auth-view">
    <header class="auth-header">
      <img :src="logoUrl" alt="GoEverywhere Sports" class="logo" />
      <p class="subtitle-top">Portal do Estafeta</p>
    </header>

    <main class="auth-form-section">
      <div class="title-group">
        <h1>Verificação</h1>
        <p class="subtitle description">
          Introduza o código enviado para o seu email
        </p>
      </div>

      <form @submit.prevent="handleVerify" class="auth-form">
        <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>

        <div class="otp-container">
          <input
            v-for="(digit, index) in code"
            :key="index"
            :ref="el => { if (el) inputs[index] = el }"
            v-model="code[index]"
            type="text"
            maxlength="1"
            inputmode="numeric"
            class="otp-input"
            @input="handleInput($event, index)"
            @keydown="handleKeydown($event, index)"
            @paste="handlePaste($event)"
          />
        </div>

        <button type="submit" class="btn-primary" style="margin-top: 16px;">
          Confirmar Código
        </button>
      </form>
      
      <div class="resend-container">
        <p>Não recebeu o código? <a href="#" @click.prevent="resendCode">Reenviar código</a></p>
      </div>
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

// Array de 4 dígitos para o código OTP
const code = ref(['', '', '', ''])
const inputs = ref([])
const errorMessage = ref('')

// Lida com a inserção de dígitos
const handleInput = (e, index) => {
  // Limpar caracteres não numéricos
  let val = e.target.value.replace(/[^0-9]/g, '')
  code.value[index] = val
  
  // Avançar automaticamente para o próximo input
  if (val && index < 3) {
    inputs.value[index + 1].focus()
  }
}

// Lida com o backspace para recuar
const handleKeydown = (e, index) => {
  if (e.key === 'Backspace' && !code.value[index] && index > 0) {
    inputs.value[index - 1].focus()
  }
}

// Lida com o colar (paste)
const handlePaste = (e) => {
  e.preventDefault()
  const pasteData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 4)
  
  if (pasteData) {
    for (let i = 0; i < pasteData.length; i++) {
      code.value[i] = pasteData[i]
    }
    // Focar no último input preenchido ou no seguinte vazio
    const focusIndex = Math.min(pasteData.length, 3)
    inputs.value[focusIndex].focus()
  }
}

const handleVerify = () => {
  errorMessage.value = ''
  
  // Verifica se há algum campo vazio
  if (code.value.some(digit => digit === '')) {
    errorMessage.value = 'Por favor introduza o código completo.'
    return
  }

  router.push('/new-password')
}

const resendCode = () => {
  console.log('reenviar')
}
</script>

<style scoped>
.description {
  font-size: 14px !important;
  line-height: 1.4;
  margin-top: 8px;
  color: var(--cor-texto-secundario);
}

.otp-container {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 8px;
}

.otp-container .otp-input {
  width: 72px;
  height: 72px;
  background-color: #FFFFFF;
  border: none;
  border-radius: 16px;
  font-size: 28px;
  font-weight: 700;
  color: var(--cor-texto-principal);
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.2s, outline 0.2s;
}

.otp-container .otp-input:focus {
  outline: none;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  outline: 2px solid var(--cor-primaria);
  outline-offset: -2px;
}

.resend-container {
  margin-top: 24px;
  text-align: center;
}

.resend-container p {
  font-size: 14px;
  color: var(--cor-texto-secundario);
}

.resend-container p a {
  font-weight: 700;
  color: var(--cor-texto-principal);
  text-decoration: underline;
  cursor: pointer;
}

.resend-container p a:hover {
  text-decoration: none;
}

.auth-footer {
  margin-top: 40px;
}
</style>
