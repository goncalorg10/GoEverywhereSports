<template>
  <div class="exchange-success-view">
    <main class="main-content">
      <!-- Área de sucesso -->
      <div class="success-area">
        <div class="success-icon-wrapper">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h1 class="success-title">Novo tamanho disponível</h1>
        <p class="success-subtitle">Nova recolha criada automaticamente.</p>
      </div>

      <!-- Card do produto -->
      <div class="product-card">
        <div class="product-image-container">
          <img v-if="productImage" :src="productImage" alt="Produto" class="product-image" />
          <div v-else class="image-placeholder"></div>
          <span class="badge">CONFIRMADO</span>
        </div>
        
        <div class="product-info">
          <span class="card-label">PRODUTO</span>
          <h2 class="product-name">{{ productName }}</h2>
          <div class="size-row">
            <svg class="size-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="7" width="20" height="10" rx="2" ry="2"/>
              <path d="M6 7v4"/>
              <path d="M10 7v4"/>
              <path d="M14 7v4"/>
              <path d="M18 7v4"/>
            </svg>
            <span class="size-text">Novo tamanho: <strong>{{ newSize }}</strong></span>
          </div>
        </div>
      </div>

      <!-- Texto informativo -->
      <p class="info-text">
        O estafeta deverá dirigir-se à loja para recolher o novo item.
      </p>

      <!-- CTA -->
      <button class="btn-primary-action" @click="handleStartNewPickup">
        Iniciar Nova Recolha
      </button>
    </main>

    <BottomNav active="entregas" @navigate="(tab) => $emit('navigate-tab', tab)" />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()

defineProps({
  productName: { type: String, default: 'Sapatilhas Running Pro X' },
  productImage: { type: String, default: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  newSize: { type: Number, default: 43 }
})

const emit = defineEmits(['start-new-pickup', 'navigate-tab'])

const handleStartNewPickup = () => {
  emit('start-new-pickup')
  // Avança para a loja novamente para recolher a nova sapatilha
  router.push('/navigate-store')
}
</script>

<style scoped>
.exchange-success-view {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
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

.product-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 24px;
}

.product-image-container {
  position: relative;
  width: 100%;
  height: 180px;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 16px;
  background-color: #FFFFFF;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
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

.size-icon {
  flex-shrink: 0;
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
}

.btn-primary-action:hover {
  background-color: #1a0f08;
}
</style>
