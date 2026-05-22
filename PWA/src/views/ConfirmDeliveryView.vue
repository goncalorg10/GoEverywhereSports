<template>
  <div class="confirm-delivery-view">
    <!-- Header -->
    <header class="detail-header">
      <button @click="handleGoBack" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <h1 class="header-title">CONFIRMAR ENTREGA</h1>
      <div class="header-right-spacer"></div>
    </header>

    <main class="main-content">
      <div v-if="loading" style="padding:40px;text-align:center;color:#8C867E;font-size:14px;font-weight:600;">A carregar…</div>

      <template v-else>
        <!-- Indicador de Estado -->
        <div class="state-indicator">
          <span class="dot"></span>
          <span class="state-text">CHEGADA AO DESTINO</span>
        </div>

        <!-- Card do Cliente -->
        <div class="client-card">
          <div class="card-top">
            <div class="info-block">
              <span class="label-text">CLIENTE</span>
              <h2 class="name-text">{{ clientName }}</h2>
              <p class="address-text">{{ clientAddress }}</p>
            </div>
            <div class="icon-circle">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
          </div>

          <div class="divider"></div>

          <div class="card-bottom">
            <span class="label-text">LOCALIZAÇÃO CONFIRMADA</span>
            <svg class="check-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
        </div>

        <!-- Card do Item -->
        <div class="item-card">
          <div class="item-image-wrapper">
            <div class="image-placeholder"></div>
          </div>
          <div class="item-info">
            <span class="label-text">ITEM DA ENTREGA</span>
            <h3 class="product-name">{{ productName }}</h3>
            <div class="pills-row" v-if="productSize">
              <span class="pill">TAM {{ productSize }}</span>
            </div>
          </div>
        </div>

        <h2 class="confirmation-title">O produto serviu ao cliente?</h2>

        <div class="actions-wrapper">
          <button class="btn-primary" :disabled="confirmLoading" @click="handleConfirm">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            {{ confirmLoading ? 'A processar…' : 'CONCLUIR ENTREGA' }}
          </button>
          <button class="btn-secondary" @click="handleSwap">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 3h5v5"/>
              <path d="M8 3H3v5"/>
              <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/>
              <path d="m15 9 6-6"/>
            </svg>
            TROCAR TAMANHO
          </button>
        </div>

        <p class="footer-note">*Ao confirmar a entrega, o pagamento será processado automaticamente.</p>
      </template>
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

const order          = ref(null)
const loading        = ref(true)
const confirmLoading = ref(false)

const clientName = computed(() => {
  const u = order.value?.user
  return u?.username ?? u?.email ?? 'Cliente'
})

const clientAddress = computed(() => {
  const a = order.value?.deliveryAddress
  if (!a) return '—'
  return [a.address, a.city, a.postalCode].filter(Boolean).join(', ')
})

const firstItem   = computed(() => order.value?.items?.[0] ?? null)
const productName = computed(() => firstItem.value?.product?.name ?? '—')
const productSize = computed(() => firstItem.value?.variant?.size ?? null)

onMounted(async () => {
  try {
    const res = await orderService.getOne(route.params.id)
    order.value = res.data ?? res ?? null
  } catch (e) {
    console.error('Erro ao carregar encomenda:', e)
  } finally {
    loading.value = false
  }
})

const handleGoBack = () => router.push('/deliveries')

const handleConfirm = async () => {
  if (!order.value || confirmLoading.value) return
  confirmLoading.value = true
  try {
    await orderService.updateStatus(order.value.documentId, 'entregue')
    router.push(`/delivery-success?order=${order.value.documentId}`)
  } catch (e) {
    console.error('Erro ao confirmar entrega:', e)
  } finally {
    confirmLoading.value = false
  }
}

const handleSwap = () => router.push(`/exchange-size?order=${route.params.id}`)
</script>

<style scoped>
.confirm-delivery-view {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--cor-fundo);
}

.detail-header {
  position: sticky;
  top: 0;
  background-color: var(--cor-fundo);
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 50;
  flex-shrink: 0;
}

.detail-header .btn-back {
  padding: 0; /* script */
  width: 44px;
  height: 44px;
  background-color: #FFFFFF;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  color: var(--cor-texto-principal);
  transition: background-color 0.2s;
}

.detail-header .btn-back:hover {
  background-color: #f9f9f9;
}

.detail-header .header-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  letter-spacing: 0.5px;
}

.detail-header .header-right-spacer {
  width: 44px;
}

.main-content {
  flex: 1;
  padding: 8px 24px 100px;
  display: flex;
  flex-direction: column;
}

.state-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
}

.state-indicator .dot {
  width: 8px;
  height: 8px;
  background-color: #1A1208;
  border-radius: 50%;
}

.state-indicator .state-text {
  font-size: 12px;
  font-weight: 800;
  color: #7A756D;
  letter-spacing: 0.5px;
}

.client-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 20px;
}

.client-card .card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.client-card .info-block {
  flex: 1;
  padding-right: 12px;
}

.client-card .label-text {
  font-size: 11px;
  font-weight: 800;
  color: #8C867E;
  display: block;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
}

.client-card .name-text {
  font-size: 20px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 4px;
}

.client-card .address-text {
  font-size: 14px;
  color: var(--cor-texto-secundario);
  line-height: 1.4;
}

.client-card .icon-circle {
  width: 40px;
  height: 40px;
  background-color: #EAE6DF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
}

.client-card .divider {
  height: 1px;
  background-color: rgba(26, 18, 8, 0.06);
  margin: 16px 0;
}

.client-card .card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.client-card .card-bottom .label-text {
  margin-bottom: 0;
  color: #5C5852;
}

.item-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
}

.item-card .item-image-wrapper {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.item-card .item-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-card .image-placeholder {
  width: 100%;
  height: 100%;
  background-color: #C8C3BB;
}

.item-card .item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.item-card .item-info .label-text {
  font-size: 10px;
  font-weight: 800;
  color: #8C867E;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
}

.item-card .item-info .product-name {
  font-size: 16px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 12px;
}

.item-card .pills-row {
  display: flex;
  gap: 8px;
}

.item-card .pill {
  background-color: #FFFFFF;
  color: var(--cor-texto-principal);
  font-size: 12px;
  font-weight: 800;
  padding: 6px 14px;
  border-radius: 20px;
}

.confirmation-title {
  font-size: 24px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 24px;
  text-align: center;
  line-height: 1.2;
}

.actions-wrapper {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.btn-primary {
  background-color: #2C1A0E;
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  width: 100%;
  padding: 18px;
  font-size: 16px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-primary:hover {
  background-color: #1a0f08;
}

.btn-secondary {
  background-color: transparent;
  color: var(--cor-texto-principal);
  border: 1.5px solid #2C1A0E;
  border-radius: 50px;
  width: 100%;
  padding: 17px;
  font-size: 16px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-secondary:hover {
  background-color: rgba(44, 26, 14, 0.05);
}

.footer-note {
  font-size: 12px;
  color: #8C867E;
  text-align: center;
  line-height: 1.4;
  margin-top: auto;
}
</style>
