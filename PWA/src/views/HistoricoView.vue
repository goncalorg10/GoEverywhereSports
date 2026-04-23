<template>
  <div class="historico-container">
    <header class="header">
      <h1 class="header-title">HISTÓRICO</h1>
    </header>

    <main class="content-scroll">
      <div class="deliveries-list">
        <div 
          v-for="(delivery, index) in deliveries" 
          :key="index" 
          class="delivery-card"
          @click="onDeliveryClick(delivery)"
        >
          <div class="card-header">
            <span class="datetime">{{ delivery.date }}</span>
          </div>
          
          <div class="store-info">
            <span class="store-name">{{ delivery.storeName }}</span>
            <span class="store-address">{{ delivery.storeAddress }}</span>
          </div>
          
          <div class="product-info">
            {{ delivery.productName }}
          </div>
          
          <div class="badge-container">
            <span class="status-badge">{{ delivery.status }}</span>
          </div>
        </div>
      </div>
    </main>

    <BottomNav active="historico" />
  </div>
</template>

<script setup>
import BottomNav from '../components/BottomNav.vue'

const props = defineProps({
  deliveries: {
    type: Array,
    default: () => [
      {
        date: '14 MAR • 15:20',
        storeName: 'JD Sports',
        storeAddress: 'Av. Dom João II 40, Lisboa',
        productName: 'Nike Caneleiras Mercurial Lite',
        status: 'CONCLUÍDA'
      },
      {
        date: '13 MAR • 11:10',
        storeName: 'Decathlon',
        storeAddress: 'Av. Arq.º Fernando Távora nº 1343, Porto',
        productName: 'Kit Halteres 5kg Iron',
        status: 'CONCLUÍDA'
      },
      {
        date: '12 MAR • 18:45',
        storeName: 'Sports Direct',
        storeAddress: 'R. Quinta de Passos 133, Braga',
        productName: 'Asics Superblast 3',
        status: 'CONCLUÍDA'
      },
      {
        date: '10 MAR • 09:30',
        storeName: 'Decathlon',
        storeAddress: 'Rua Capitão Salgueiro Maia, Guimarães',
        productName: 'Garrafa Térmica 1L Ultra',
        status: 'CONCLUÍDA'
      }
    ]
  }
})

const emit = defineEmits(['delivery-click'])

const onDeliveryClick = (delivery) => {
  emit('delivery-click', delivery)
}
</script>

<style scoped>
.historico-container {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background-color: #EAE6DF;
  font-family: sans-serif;
  padding-bottom: 110px; /* espaço para o bottom-nav */
}

/* Header */
.header {
  padding: 24px 20px 16px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.header-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #2C1A0E;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Content */
.content-scroll {
  flex: 1;
  padding: 0 20px 20px;
}

.deliveries-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Card */
.delivery-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 0.1s ease;
}

.delivery-card:active {
  transform: scale(0.98);
}

.card-header {
  margin-bottom: 8px;
}

.datetime {
  font-size: 11px;
  color: #8C867C;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.store-info {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
  gap: 16px;
}

.store-name {
  font-weight: 700;
  color: #2C1A0E;
  font-size: 18px;
  line-height: 1.2;
}

.store-address {
  font-size: 11px;
  color: #8C867C;
  text-align: right;
  line-height: 1.3;
  flex-shrink: 1;
  max-width: 50%;
}

.product-info {
  color: #5C554D;
  font-size: 16px;
  line-height: 1.3;
  font-weight: 600;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Badge */
.badge-container {
  display: flex;
}

.status-badge {
  background-color: #FFFFFF;
  border: 1px solid #D0CBC4;
  border-radius: 20px;
  padding: 4px 14px;
  color: #2C1A0E;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
}
</style>
