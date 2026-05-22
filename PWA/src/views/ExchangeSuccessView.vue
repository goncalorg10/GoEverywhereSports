<template>
  <div class="exchange-success-view">
    <main class="main-content">
      <div class="success-area">
        <div class="success-icon-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h1 class="success-title">Troca criada com sucesso</h1>
        <p class="success-subtitle">Nova recolha criada automaticamente.</p>
      </div>

      <div v-if="loading" class="state-msg">A carregar detalhes…</div>

      <template v-else-if="order">
        <div class="product-card">
          <div class="product-image-container">
            <div class="image-placeholder"></div>
            <span class="badge">TROCA</span>
          </div>

          <div class="product-info">
            <span class="card-label">PRODUTO</span>
            <h2 class="product-name">{{ productName }}</h2>
            <div v-if="newSize" class="size-row">
              <span class="size-text">Novo tamanho: <strong>{{ newSize }}</strong></span>
            </div>
          </div>
        </div>
      </template>

      <p class="info-text">
        Dirija-se à loja para recolher o novo artigo e entregue ao cliente.
      </p>

      <button class="btn-primary-action" @click="handleStartNewPickup">
        Iniciar Nova Recolha
      </button>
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

const loading = ref(true)
const order   = ref(null)

const firstItem   = computed(() => order.value?.items?.[0] ?? null)
const productName = computed(() => firstItem.value?.product?.name ?? '—')
const newSize     = computed(() => firstItem.value?.variant?.size ?? null)

onMounted(async () => {
  const newOrderId = route.query.newOrder
  if (!newOrderId) { router.push('/deliveries'); return }
  try {
    const res = await orderService.getOne(newOrderId)
    order.value = res.data ?? res ?? null
  } catch (e) {
    console.error('Erro ao carregar nova encomenda:', e)
  } finally {
    loading.value = false
  }
})

const handleStartNewPickup = () => {
  const newOrderId = route.query.newOrder
  if (newOrderId) router.push(`/deliveries/${newOrderId}`)
  else router.push('/deliveries')
}
</script>

<style scoped>
.exchange-success-view {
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
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
}

.success-icon-wrapper {
  width: 70px;
  height: 70px;
  background-color: #2C1A0E;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  margin-bottom: 20px;
}

.success-title {
  font-size: 20px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 8px;
  text-align: center;
  letter-spacing: -0.5px;
}

.success-subtitle {
  font-size: 13px;
  color: #7A756D;
  text-align: center;
}

.state-msg {
  text-align: center;
  color: var(--cor-texto-secundario);
  font-size: 14px;
  font-weight: 600;
  padding: 20px 0;
}

.product-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 24px;
}

.product-image-container {
  position: relative;
  width: 100%;
  height: 160px;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 16px;
  background-color: #FFFFFF;
}

.image-placeholder {
  width: 100%;
  height: 100%;
  background-color: #C8C3BB;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: #2C1A0E;
  color: #FFFFFF;
  font-size: 10px;
  font-weight: 800;
  padding: 4px 12px;
  border-radius: 20px;
  letter-spacing: 0.5px;
}

.product-info {
  display: flex;
  flex-direction: column;
}

.card-label {
  font-size: 11px;
  font-weight: 800;
  color: #8C867E;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
}

.product-name {
  font-size: 16px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 12px;
}

.size-row {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #5C5852;
}

.size-text {
  font-size: 14px;
}

.size-text strong {
  color: var(--cor-texto-principal);
  font-weight: 800;
}

.info-text {
  font-size: 13px;
  color: #7A756D;
  text-align: center;
  line-height: 1.4;
  margin-bottom: 32px;
  padding: 0 16px;
}

.btn-primary-action {
  background-color: #2C1A0E;
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  width: 100%;
  padding: 18px;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: auto;
  font-family: inherit;
}

.btn-primary-action:hover {
  background-color: #1a0f08;
}
</style>
