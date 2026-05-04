<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import ProductCard from '@/components/cards/ProductCard.vue'
import { storeService, productService } from '@/services/api'

const route = useRoute()
const storeSlug = route.params.storeId

const store = ref(null)
const products = ref([])
const loading = ref(true)

function normalizeProduct(item) {
  const imageUrl = item.image?.url
  return {
    id: item.documentId ?? item.id,
    name: item.name,
    description: item.description ?? '',
    price: item.price,
    image: imageUrl ? `http://localhost:1337${imageUrl}` : 'https://placehold.co/400x320/f0f0ec/1a1614?text=PRODUTO&font=Outfit',
    category: item.category
  }
}

onMounted(async () => {
  try {
    const storeRes = await storeService.getBySlug(storeSlug)
    const storeData = (storeRes.data ?? [])[0]
    if (!storeData) return
    store.value = storeData

    const productsRes = await productService.getByStore(storeData.documentId)
    products.value = (productsRes.data ?? []).map(normalizeProduct)
  } catch (e) {
    console.error('Erro loja detail:', e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="loja-detail-view">
    <div class="page-blobs" aria-hidden="true">
      <div class="blob b1"></div>
      <div class="blob b2"></div>
      <div class="blob b3"></div>
    </div>
    <!-- Breadcrumbs -->
    <div class="container breadcrumbs">
      <RouterLink to="/lojas" class="bc-link">Lojas</RouterLink>
      <span class="bc-sep">›</span>
      <span class="bc-current">{{ store?.name ?? '...' }}</span>
    </div>

    <!-- Store Banner -->
    <div class="store-banner">
      <div class="banner-bg"></div>
      <div class="container banner-inner">
        <h1 class="store-name-huge">{{ storeSlug.replace(/-/g, ' ').toUpperCase() }}</h1>
      </div>
    </div>

    <!-- Products -->
    <div class="container products-section">
      <h2 class="products-title">Todos os produtos</h2>

      <div v-if="loading" class="state-msg">A carregar produtos...</div>
      <div v-else-if="products.length === 0" class="state-msg">Sem produtos disponíveis.</div>
      <div v-else class="products-grid">
        <ProductCard
          v-for="(prod, index) in products"
          :key="prod.id"
          :product="prod"
          :storeId="storeSlug"
          :storeName="store?.name ?? ''"
          :index="index"
        />
      </div>
    </div>

    <!-- Footer Bar -->
    <div class="features-bar">
      <div class="container features-inner">
        <div class="feature-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
          ENTREGA RÁPIDA
        </div>
        <div class="feature-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>
          TROCA NO MOMENTO
        </div>
        <div class="feature-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
          PRIORIDADES 1 A 5
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.loja-detail-view {
  padding-bottom: 0;
  position: relative;
  overflow: hidden;
  background-image: radial-gradient(rgba(26,22,20,0.04) 1px, transparent 1px);
  background-size: 26px 26px;
}

.page-blobs { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
.blob { position: absolute; border-radius: 50%; filter: blur(90px); animation: blob-float 11s ease-in-out infinite; }
.b1 { width: 650px; height: 650px; background: radial-gradient(circle, #e0c890, transparent 70%); opacity: 0.45; top: 200px; left: -200px; animation-duration: 13s; }
.b2 { width: 600px; height: 600px; background: radial-gradient(circle, #90b8d8, transparent 70%); opacity: 0.35; top: 50%; right: -180px; animation-duration: 10s; animation-delay: -5s; }
.b3 { width: 500px; height: 500px; background: radial-gradient(circle, #b0d4a8, transparent 70%); opacity: 0.3; bottom: 100px; left: 35%; animation-duration: 15s; animation-delay: -8s; }

@keyframes blob-float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(24px, -18px) scale(1.04); }
  66% { transform: translate(-16px, 12px) scale(0.96); }
}

.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-top: 1.5rem;
  padding-bottom: 1rem;
  font-size: 0.75rem;
  font-weight: 700;
  position: relative;
  z-index: 1;
}

.bc-link {
  opacity: 0.5;
  text-decoration: none;
  color: var(--color-text);
  transition: opacity 0.2s;
}
.bc-link:hover { opacity: 1; }

.bc-sep {
  opacity: 0.3;
}

.bc-current {
  opacity: 0.85;
}

/* Store Banner */
.store-banner {
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.products-section { position: relative; z-index: 1; }

.banner-bg {
  position: absolute;
  inset: 0;
  background: #0c0806;
  overflow: hidden;
}
.banner-bg::before {
  content: '';
  position: absolute;
  width: 420px; height: 420px;
  background: radial-gradient(circle, #c44a10 0%, #7a1a04 40%, transparent 70%);
  border-radius: 50%;
  top: 50%; left: 20%;
  transform: translate(-50%, -50%);
  opacity: 0.75;
  filter: blur(45px);
  animation: orb-a 7s ease-in-out infinite;
}
.banner-bg::after {
  content: '';
  position: absolute;
  width: 380px; height: 380px;
  background: radial-gradient(circle, #1050a0 0%, #082040 40%, transparent 70%);
  border-radius: 50%;
  top: 50%; left: 65%;
  transform: translate(-50%, -50%);
  opacity: 0.7;
  filter: blur(45px);
  animation: orb-b 9s ease-in-out infinite;
  animation-delay: -3s;
}
@keyframes orb-a {
  0%   { top: 30%;  left: 15%; transform: scale(1); }
  25%  { top: 65%;  left: 40%; transform: scale(1.25); }
  50%  { top: 25%;  left: 60%; transform: scale(0.85); }
  75%  { top: 70%;  left: 25%; transform: scale(1.15); }
  100% { top: 30%;  left: 15%; transform: scale(1); }
}
@keyframes orb-b {
  0%   { top: 60%;  left: 70%; transform: scale(1); }
  25%  { top: 20%;  left: 55%; transform: scale(0.85); }
  50%  { top: 65%;  left: 30%; transform: scale(1.2); }
  75%  { top: 20%;  left: 75%; transform: scale(1); }
  100% { top: 60%;  left: 70%; transform: scale(1); }
}

.banner-inner {
  position: relative;
  z-index: 2;
  padding-top: 4rem;
  padding-bottom: 4rem;
  text-align: center;
}

.store-name-huge {
  font-size: clamp(4rem, 14vw, 11rem);
  font-weight: 900;
  line-height: 0.85;
  letter-spacing: -0.04em;
  color: rgba(255, 255, 255, 0.18);
}

/* Products */
.products-section {
  margin-top: 4rem;
  padding-bottom: 5rem;
}

.state-msg {
  text-align: center;
  padding: 4rem;
  opacity: 0.5;
  font-weight: 600;
}

.products-title {
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 2.5rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

/* Features Bar */
.features-bar {
  background-color: var(--color-surface);
  padding: 1.5rem 0;
  border-top: 1px solid var(--color-gray-light);
}

.features-inner {
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
  opacity: 0.75;
}

@media (max-width: 900px) {
  .products-grid { grid-template-columns: repeat(2, 1fr); gap: 1.25rem; }
  .banner-inner { padding-top: 3rem; padding-bottom: 3rem; }
  .products-section { margin-top: 2.5rem; padding-bottom: 3rem; }
  .products-title { font-size: 1.35rem; margin-bottom: 1.75rem; }
}
@media (max-width: 600px) {
  .breadcrumbs { flex-wrap: wrap; gap: 0.35rem; }
  .products-grid { grid-template-columns: 1fr; }
  .features-inner { flex-direction: column; gap: 1rem; align-items: flex-start; }
  .banner-inner { padding-top: 2rem; padding-bottom: 2rem; }
  .store-name-huge { line-height: 0.9; }
}
</style>
