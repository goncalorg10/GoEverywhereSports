<template>
  <div class="exchange-size-view">
    <!-- Header -->
    <header class="detail-header">
      <button @click="handleGoBack" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <h1 class="header-title">Trocar Tamanho</h1>
      <div class="header-right-spacer"></div>
    </header>

    <main class="main-content">
      <!-- Card do Produto -->
      <div class="product-card">
        <div class="product-info">
          <span class="color-label">COR: {{ productColor.toUpperCase() }}</span>
          <h2 class="product-name">{{ productName }}</h2>
          <p class="current-size-text">Tamanho atual: <strong>{{ currentSize }}</strong></p>
        </div>
        <div class="product-image-wrapper">
          <img v-if="productImage" :src="productImage" alt="Produto" class="product-image" />
          <div v-else class="image-placeholder"></div>
        </div>
      </div>

      <h2 class="section-title">Selecionar novo tamanho</h2>

      <!-- Grelha de Tamanhos -->
      <div class="sizes-grid">
        <div 
          v-for="size in availableSizes" 
          :key="size" 
          class="size-item"
          :class="{ selected: selectedSize === size }"
          @click="selectedSize = size"
        >
          {{ size }}
        </div>
      </div>

      <!-- CTA -->
      <button class="btn-primary-action" @click="handleCheckAvailability">
        Verificar Disponibilidade
      </button>
    </main>

    <BottomNav active="entregas" @navigate="(tab) => $emit('navigate-tab', tab)" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()

const props = defineProps({
  productName: { type: String, default: 'Sapatilhas Running Pro X' },
  productColor: { type: String, default: 'Preto' },
  productImage: { type: String, default: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
  currentSize: { type: Number, default: 42 },
  availableSizes: { type: Array, default: () => [38, 39, 40, 41, 42, 43, 44] }
})

const emit = defineEmits(['check-availability', 'go-back', 'navigate-tab'])

const selectedSize = ref(props.currentSize)

const handleGoBack = () => {
  emit('go-back')
  router.go(-1)
}

const handleCheckAvailability = () => {
  emit('check-availability', selectedSize.value)
  // Avança para o sucesso da troca de tamanho
  router.push('/exchange-success')
}
</script>

<style scoped>
.exchange-size-view {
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
  background-color: transparent; /* Sem fundo circular */
  border: none;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  cursor: pointer;
  color: var(--cor-texto-principal);
}

.detail-header .header-title {
  font-size: 17px;
  font-weight: 800;
  color: var(--cor-texto-principal);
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

.product-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-right: 12px;
}

.color-label {
  font-size: 11px;
  font-weight: 800;
  color: #8C867E;
  margin-bottom: 6px;
  letter-spacing: 0.5px;
}

.product-name {
  font-size: 16px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 12px;
  line-height: 1.2;
}

.current-size-text {
  font-size: 13px;
  color: #5C5852;
}

.current-size-text strong {
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.product-image-wrapper {
  width: 90px;
  height: 90px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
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

.section-title {
  font-size: 16px;
  font-weight: 800;
  color: #1A1208;
  margin-bottom: 16px;
}

.sizes-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 32px;
}

.size-item {
  background-color: #FFFFFF;
  border-radius: 12px;
  padding: 18px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 12px rgba(0,0,0,0.03);
}

.size-item.selected {
  background-color: #2C1A0E;
  color: #FFFFFF;
  /* Duplo rebordo criado através de box-shadow:
     - 2px transparent/fundo (cria o gap visual)
     - 4px cor escura (cria o border exterior) */
  box-shadow: 0 0 0 2px #EAE6DF, 0 0 0 3.5px #2C1A0E;
  transform: scale(0.96); /* Um pequeno detalhe interativo */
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
