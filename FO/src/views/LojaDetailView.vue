<script setup>
import { useRoute } from 'vue-router'
import ProductCard from '@/components/cards/ProductCard.vue'
import { products } from '@/data/mockData'

const route = useRoute()
const storeId = route.params.storeId
</script>

<template>
  <div class="loja-detail-view pb-large">
    <!-- Breadcrumbs -->
    <div class="container pt-4 pb-2 text-xs opacity-50">
      Lojas > <span class="uppercase">{{ storeId }}</span>
    </div>

    <!-- Store Banner -->
    <div class="store-banner">
      <div class="banner-overlay"></div>
      <div class="container relative z-10 text-center text-white py-xl">
        <h1 class="store-huge-text uppercase">{{ storeId }}</h1>
      </div>
    </div>

    <!-- Products Section -->
    <div class="container mt-lg">
      <h2 class="title-small mb-6">Todos os produtos</h2>
      
      <div class="products-grid">
        <ProductCard v-for="(prod, index) in products" :key="prod.id" :product="prod" :storeId="storeId" :index="index" />
      </div>
    </div>
    
  </div>
</template>

<style scoped>
.pb-large { padding-bottom: 6rem; }
.pt-4 { padding-top: 2rem; }
.pb-2 { padding-bottom: 1rem; }
.py-xl { padding-top: 6rem; padding-bottom: 6rem; }
.mt-lg { margin-top: 4rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-6 { margin-bottom: 2rem; }
.text-xs { font-size: 0.75rem; font-weight: 700; }
.text-body { font-size: 1.125rem; }
.font-bold { font-weight: 700; }
.uppercase { text-transform: uppercase; }
.opacity-50 { opacity: 0.5; }
.opacity-70 { opacity: 0.7; }
.text-center { text-align: center; }
.text-white { color: var(--color-white); }
.relative { position: relative; }
.z-10 { z-index: 10; }

.store-banner {
  background: linear-gradient(180deg, #1a1614 0%, #4a3e38 100%);
  position: relative;
  overflow: hidden;
}

.store-huge-text {
  font-size: clamp(4rem, 15vw, 12rem);
  font-weight: 900;
  line-height: 0.8;
  letter-spacing: -0.05em;
  opacity: 0.9;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

@media(max-width: 900px) {
  .products-grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media(max-width: 600px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>
