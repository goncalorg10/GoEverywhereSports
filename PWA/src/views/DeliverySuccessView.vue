<template>
  <div class="delivery-success-view">
    <main class="main-content">
      <div class="success-area">
        <div class="success-icon-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h1 class="success-title">Entrega Concluída</h1>
        <p class="success-subtitle">A entrega foi confirmada com<br>sucesso no sistema.</p>
      </div>

      <div class="bottom-area">
        <div class="summary-card">
          <span class="card-label">RESUMO DA ENTREGA</span>
          <div class="divider"></div>

          <div class="summary-row">
            <svg class="row-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <div class="row-text">
              <span class="row-label">CLIENTE</span>
              <span class="row-value">{{ clientName }}</span>
            </div>
          </div>

          <div class="divider-thin"></div>

          <div class="summary-row">
            <svg class="row-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
              <path d="m3.3 7 8.7 5 8.7-5"/>
              <path d="M12 22V12"/>
            </svg>
            <div class="row-text">
              <span class="row-label">PRODUTO</span>
              <span class="row-value">{{ productName }}</span>
            </div>
          </div>

          <div class="divider-thin"></div>

          <div class="summary-row">
            <svg class="row-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <div class="row-text">
              <span class="row-label">DESTINO</span>
              <span class="row-value">{{ deliveryAddress }}</span>
            </div>
          </div>
        </div>

        <button class="btn-primary-action" @click="router.push('/deliveries')">
          VOLTAR ÀS ENTREGAS
        </button>
      </div>
    </main>

    <BottomNav active="entregas" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'
import { orderService } from '../services/api'

const route  = useRoute()
const router = useRouter()

const order = ref(null)

const clientName = computed(() => {
  const u = order.value?.user
  return u?.username ?? u?.email ?? '—'
})

const productName = computed(() => order.value?.items?.[0]?.product?.name ?? '—')

const deliveryAddress = computed(() => {
  const a = order.value?.deliveryAddress
  if (!a) return '—'
  return [a.address, a.city, a.postalCode].filter(Boolean).join(', ')
})

onMounted(async () => {
  const orderId = route.query.order
  if (!orderId) return
  try {
    const res = await orderService.getOne(orderId)
    order.value = res.data ?? res ?? null
  } catch (e) {
    console.error('Erro ao carregar encomenda:', e)
  }
})
</script>

<style scoped>
.delivery-success-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background-color: var(--cor-fundo);
}

.main-content {
  flex: 1;
  padding: 40px 24px 100px;
  display: flex;
  flex-direction: column;
}

.success-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
}

.success-icon-wrapper {
  width: 80px;
  height: 80px;
  background-color: #2C1A0E;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  margin-bottom: 24px;
  box-shadow: 0 12px 24px rgba(44, 26, 14, 0.15);
}

.success-title {
  font-size: 24px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 8px;
  text-align: center;
  letter-spacing: -0.5px;
}

.success-subtitle {
  font-size: 14px;
  color: #7A756D;
  text-align: center;
  line-height: 1.4;
}

.bottom-area { width: 100%; }

.summary-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px 20px;
  margin-bottom: 24px;
}

.card-label {
  font-size: 11px;
  font-weight: 800;
  color: #8C867E;
  letter-spacing: 0.5px;
  display: block;
  margin-bottom: 12px;
}

.divider {
  height: 1px;
  background-color: rgba(26, 18, 8, 0.08);
  margin-bottom: 16px;
}

.divider-thin {
  height: 1px;
  background-color: rgba(26, 18, 8, 0.04);
  margin: 12px 0;
}

.summary-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.row-icon { color: #5C5852; margin-top: 2px; flex-shrink: 0; }

.row-text { display: flex; flex-direction: column; gap: 2px; }

.row-label {
  font-size: 10px;
  font-weight: 800;
  color: #8C867E;
  letter-spacing: 0.5px;
}

.row-value {
  font-size: 14px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.btn-primary-action {
  background-color: #2C1A0E;
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  width: 100%;
  padding: 18px;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s;
  letter-spacing: 0.5px;
  font-family: inherit;
}

.btn-primary-action:hover { background-color: #1a0f08; }
</style>
