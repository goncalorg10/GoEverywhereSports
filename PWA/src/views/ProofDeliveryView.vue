<template>
  <div class="proof-delivery-view">
    <!-- Header -->
    <header class="detail-header">
      <button @click="handleGoBack" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <h1 class="header-title">Prova de Entrega</h1>
      <div class="header-right-spacer"></div>
    </header>

    <main class="main-content">
      <!-- Card do Cliente -->
      <div class="info-card">
        <div class="card-label-row">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="label-icon">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span class="label-text">CLIENTE</span>
        </div>
        <h2 class="name-text">{{ clientName }}</h2>
        <div class="address-row">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="address-icon">
            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <span class="address-text">{{ clientAddress }}</span>
        </div>
      </div>

      <!-- Card do Item -->
      <div class="info-card item-card">
        <div class="item-content">
          <div class="card-label-row">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="label-icon">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
              <path d="m3.3 7 8.7 5 8.7-5"/>
              <path d="M12 22V12"/>
            </svg>
            <span class="label-text">ITEM DA ENTREGA</span>
          </div>
          <h3 class="product-name">{{ productName }}</h3>
          <p class="product-detail">Tamanho {{ productSize }}</p>
          <p class="product-detail">Cor: {{ productColor }}</p>
        </div>
        <div class="item-image-wrapper">
          <img v-if="productImage" :src="productImage" alt="Produto" class="item-image" />
          <div v-else class="image-placeholder"></div>
        </div>
      </div>

      <h2 class="section-title">Confirmar entrega</h2>

      <!-- Bloco de Foto -->
      <div class="photo-block" @click="handleTakePhoto">
        <div class="camera-circle">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
            <circle cx="12" cy="13" r="3"/>
          </svg>
        </div>
        <span class="photo-title">Tirar foto da entrega</span>
        <span class="photo-subtitle">Obrigatório para finalizar</span>
      </div>

      <!-- Bloco Assinatura -->
      <div class="input-block">
        <div class="input-header">
          <span class="input-label">ASSINATURA DO CLIENTE</span>
          <button class="btn-clear" @click="handleClearSignature">LIMPAR</button>
        </div>
        <div class="canvas-wrapper">
          <!-- Placeholder ícone de assinatura se vazio (simulado aqui com CSS) -->
          <svg class="signature-placeholder" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#E0DDD6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>
            <path d="m15 5 4 4"/>
          </svg>
        </div>
      </div>

      <!-- Bloco Observações -->
      <div class="input-block">
        <div class="input-header">
          <span class="input-label">OBSERVAÇÕES (OPCIONAL)</span>
        </div>
        <textarea 
          class="notes-textarea" 
          placeholder="Adicionar notas sobre a entrega..."
          v-model="notes"
        ></textarea>
      </div>

      <!-- CTA -->
      <button class="btn-primary-action" @click="handleConfirmDelivery">
        Confirmar Entrega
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

defineProps({
  clientName: { type: String, default: 'João Costa' },
  clientAddress: { type: String, default: 'Av. Liberdade 190, Lisboa' },
  productName: { type: String, default: 'Sapatilhas Running Pro X' },
  productSize: { type: String, default: '42' },
  productColor: { type: String, default: 'Preto' },
  productImage: { type: String, default: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' }
})

const emit = defineEmits(['confirm-delivery', 'take-photo', 'clear-signature', 'go-back', 'navigate-tab'])

const notes = ref('')

const handleGoBack = () => {
  emit('go-back')
  router.go(-1)
}

const handleTakePhoto = () => {
  emit('take-photo')
}

const handleClearSignature = () => {
  emit('clear-signature')
}

const handleConfirmDelivery = () => {
  emit('confirm-delivery', {
    photo: null, // placeholder
    signature: null, // placeholder
    notes: notes.value
  })
  router.push('/delivery-success')
}
</script>

<style scoped>
.proof-delivery-view {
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

.info-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 16px;
}

.card-label-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  color: #7A756D;
}

.card-label-row .label-text {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.5px;
}

.name-text {
  font-size: 18px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 8px;
}

.address-row {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #5C5852;
}

.address-row .address-text {
  font-size: 14px;
}

.item-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.item-content {
  flex: 1;
  padding-right: 16px;
}

.product-name {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 6px;
  line-height: 1.3;
}

.product-detail {
  font-size: 13px;
  color: #5C5852;
  margin-bottom: 2px;
}

.item-image-wrapper {
  width: 70px;
  height: 70px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  background-color: #FFFFFF;
}

.item-image {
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
  font-size: 20px;
  font-weight: 800;
  color: #1A1208;
  margin-bottom: 16px;
}

.photo-block {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 24px;
  border: 1.5px dashed #B0AA9F;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-bottom: 24px;
  transition: background-color 0.2s;
}

.photo-block:hover {
  background-color: #d9d4cc;
}

.camera-circle {
  width: 48px;
  height: 48px;
  background-color: #2C1A0E;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  margin-bottom: 12px;
}

.photo-title {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 4px;
}

.photo-subtitle {
  font-size: 13px;
  color: #7A756D;
}

.input-block {
  background-color: #FFFFFF;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.03);
}

.input-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.input-label {
  font-size: 11px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  letter-spacing: 0.5px;
}

.btn-clear {
  background: none;
  border: none;
  font-size: 11px;
  font-weight: 800;
  color: #8C867E;
  cursor: pointer;
  letter-spacing: 0.5px;
}

.btn-clear:hover {
  text-decoration: underline;
}

.canvas-wrapper {
  background-color: #F8F6F3;
  height: 120px;
  border-radius: 8px;
  border: 1px solid #E0DDD6;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.signature-placeholder {
  position: absolute;
  opacity: 0.5;
  pointer-events: none;
}

.notes-textarea {
  width: 100%;
  min-height: 100px;
  border: none;
  background-color: transparent;
  font-size: 14px;
  color: var(--cor-texto-principal);
  resize: none;
  font-family: inherit;
}

.notes-textarea:focus {
  outline: none;
}

.notes-textarea::placeholder {
  color: #B0AA9F;
}

.btn-primary-action {
  background-color: #2C1A0E;
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  width: 100%;
  padding: 18px;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 24px;
}

.btn-primary-action:hover {
  background-color: #1a0f08;
}
</style>
