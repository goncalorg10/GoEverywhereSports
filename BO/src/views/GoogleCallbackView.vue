<template>
  <div class="callback-page">
    <div class="callback-card">
      <template v-if="!errorMsg">
        <div class="spinner"></div>
        <p class="callback-msg">A autenticar com Google…</p>
      </template>
      <template v-else>
        <div class="error-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <p class="error-title">Autenticação falhada</p>
        <p class="error-sub">{{ errorMsg }}</p>
        <button class="btn-back" @click="router.push('/login')">Voltar ao login</button>
      </template>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const errorMsg = ref('')

onMounted(async () => {
  // O Strapi passa o Google OAuth access_token em vez do seu próprio JWT
  // Usamos o endpoint /api/auth/google/callback para trocá-lo pelo JWT do Strapi
  const googleAccessToken = route.query.access_token

  if (!googleAccessToken) {
    errorMsg.value = 'Token do Google em falta. Tenta novamente.'
    return
  }

  try {
    // Endpoint customizado que valida o email via Google, verifica role BackOffice e devolve JWT do Strapi
    const exchangeRes = await fetch(
      `http://localhost:1337/api/bo-google/login?access_token=${googleAccessToken}`
    )
    const exchangeData = await exchangeRes.json()

    if (!exchangeRes.ok || !exchangeData.jwt) {
      throw new Error(exchangeData?.error?.message || 'Não foi possível autenticar.')
    }

    localStorage.setItem('bo_jwt', exchangeData.jwt)
    localStorage.setItem('bo_user', JSON.stringify(exchangeData.user))
    router.replace('/dashboard')
  } catch (e) {
    localStorage.removeItem('bo_jwt')
    errorMsg.value = e.message || 'Erro desconhecido.'
  }
})
</script>

<style scoped>
.callback-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #F5F3EF;
}

.callback-card {
  background: #fff;
  border-radius: 16px;
  padding: 2.5rem 2rem;
  width: 100%;
  max-width: 340px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08);
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #e5e7eb;
  border-top-color: #1C1510;
  border-radius: 50%;
  animation: spin 0.75s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.callback-msg {
  font-size: 0.9rem;
  color: #6b7280;
  font-weight: 500;
}

.error-icon { color: #dc2626; }

.error-title {
  font-size: 1rem;
  font-weight: 800;
  color: #111;
}

.error-sub {
  font-size: 0.85rem;
  color: #6b7280;
  text-align: center;
}

.btn-back {
  margin-top: 0.5rem;
  padding: 0.7rem 1.5rem;
  background: #1C1510;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
}
</style>
