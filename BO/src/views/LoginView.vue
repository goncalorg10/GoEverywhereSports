<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email    = ref('')
const password = ref('')
const error    = ref('')
const loading  = ref(false)

async function handleSubmit() {
  error.value = ''
  if (!email.value.trim() || !password.value) {
    error.value = 'Preenche o email e a palavra-passe.'
    return
  }
  loading.value = true
  try {
    const res = await fetch('http://localhost:1337/api/auth/local', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: email.value.trim(), password: password.value })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data?.error?.message || 'Credenciais inválidas.')
    localStorage.setItem('bo_jwt', data.jwt)
    localStorage.setItem('bo_user', JSON.stringify(data.user))
    router.push('/dashboard')
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">

      <div class="login-logo">
        <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" />
      </div>

      <div class="login-header">
        <h1 class="login-title">Back Office</h1>
        <p class="login-sub">Acesso restrito a administradores</p>
      </div>

      <form @submit.prevent="handleSubmit" class="login-form">
        <div class="field">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="admin@goeverywhere.pt" autocomplete="email" />
        </div>

        <div class="field">
          <label>Palavra-passe</label>
          <input v-model="password" type="password" placeholder="••••••••" autocomplete="current-password" />
        </div>

        <p v-if="error" class="error-msg">{{ error }}</p>

        <button type="submit" class="btn-submit" :disabled="loading">
          {{ loading ? 'A entrar…' : 'Entrar' }}
        </button>
      </form>

    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #F5F3EF;
  background-image: repeating-linear-gradient(
    45deg,
    rgba(180,170,160,0.18) 0px,
    rgba(180,170,160,0.18) 1px,
    transparent 1px,
    transparent 22px
  );
  background-size: 22px 22px;
}

.login-card {
  background: #fff;
  border-radius: 16px;
  padding: 2.5rem;
  width: 100%;
  max-width: 380px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08);
  border: 1px solid #e5e7eb;
}

.login-logo {
  display: flex;
  justify-content: center;
  margin-bottom: 1.75rem;
}
.login-logo img {
  height: 48px;
  width: auto;
  object-fit: contain;
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}
.login-title {
  font-size: 1.375rem;
  font-weight: 800;
  color: #111;
  letter-spacing: -0.02em;
  margin-bottom: 0.25rem;
}
.login-sub {
  font-size: 0.8rem;
  color: #9ca3af;
  font-weight: 500;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.field label {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #6b7280;
}
.field input {
  padding: 0.75rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 0.9rem;
  color: #111;
  outline: none;
  transition: border-color 0.15s;
  font-family: inherit;
  background: #fafafa;
}
.field input:focus {
  border-color: #1C1510;
  background: #fff;
}

.error-msg {
  font-size: 0.8rem;
  color: #dc2626;
  font-weight: 600;
  margin: 0;
}

.btn-submit {
  margin-top: 0.5rem;
  padding: 0.85rem;
  background: #1C1510;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s, transform 0.15s;
}
.btn-submit:hover:not(:disabled) {
  background: #111;
  transform: translateY(-1px);
}
.btn-submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
