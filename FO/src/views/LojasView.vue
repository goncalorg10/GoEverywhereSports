<script setup>
import { ref, onMounted } from 'vue'
import StoreCard from '@/components/cards/StoreCard.vue'
import { storeService } from '@/services/api'

const stores = ref([])
const loading = ref(true)
const erro = ref(null)

const STORE_IMAGES = {
  'decathlon':     '/images/lojas/store-decathlon.png',
  'jd-sports':     '/images/lojas/store-jd.png',
  'sports-direct': '/images/lojas/store-sports_direct.png',
}

function normalizeStore(item) {
  const logoUrl = item.logo?.url
  return {
    id: item.slug ?? item.documentId ?? item.id,
    name: item.name,
    description: item.address,
    logo: logoUrl ? `http://localhost:1337${logoUrl}` : null,
    image: STORE_IMAGES[item.slug] ?? '/images/lojas/store-goeverywhere.png',
    categories: [],
    isActive: item.isActive
  }
}

onMounted(async () => {
  try {
    const res = await storeService.getAll()
    stores.value = res.data.map(normalizeStore)
  } catch (e) {
    console.error('Erro lojas:', e)
    erro.value = 'Erro ao carregar lojas.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="lojas-view">
    <div class="page-blobs" aria-hidden="true">
      <div class="blob b1"></div>
      <div class="blob b2"></div>
      <div class="blob b3"></div>
    </div>
    <!-- Hero Banner -->
    <div class="container">
      <div class="hero-banner">
        <img src="/images/lojas/store-goeverywhere.png" class="banner-img" alt="Lojas" />
        <div class="banner-overlay"></div>
        <div class="banner-content">
          <h1 class="banner-title">Escolhe a tua loja.</h1>
          <p class="banner-sub">Compra nas melhores lojas desportivas. Nós tratamos da entrega rápida.</p>
        </div>
      </div>
    </div>

    <!-- Stores Grid -->
    <div class="container stores-section">
      <div class="section-header">
        <h2 class="section-title">As nossas lojas parceiras</h2>
        <p class="section-sub">Selecionamos os melhores para garantir a máxima performance.</p>
      </div>

      <div v-if="loading" class="state-msg">A carregar lojas...</div>
      <div v-else-if="erro" class="state-msg">{{ erro }}</div>
      <div v-else class="stores-grid">
        <StoreCard v-for="(store, index) in stores" :key="store.id" :store="store" :index="index" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.lojas-view {
  padding-bottom: 6rem;
  position: relative;
  overflow: hidden;
  background-image: radial-gradient(rgba(26,22,20,0.04) 1px, transparent 1px);
  background-size: 26px 26px;
}

.page-blobs { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
.blob { position: absolute; border-radius: 50%; filter: blur(90px); animation: blob-float 10s ease-in-out infinite; }
.b1 { width: 750px; height: 750px; background: radial-gradient(circle, #e8c88a, transparent 70%); opacity: 0.5; top: -100px; left: -250px; animation-duration: 12s; }
.b2 { width: 650px; height: 650px; background: radial-gradient(circle, #88b4d8, transparent 70%); opacity: 0.4; top: 25%; right: -200px; animation-duration: 9s; animation-delay: -4s; }
.b3 { width: 550px; height: 550px; background: radial-gradient(circle, #a8d4b0, transparent 70%); opacity: 0.35; bottom: -50px; left: 25%; animation-duration: 14s; animation-delay: -7s; }

@keyframes blob-float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(28px, -20px) scale(1.04); }
  66% { transform: translate(-18px, 14px) scale(0.96); }
}

.container { position: relative; z-index: 1; }

.hero-banner {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.45);
}

.banner-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: var(--color-white);
  max-width: 600px;
  padding: 2rem;
}

.banner-title {
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 0.75rem;
}

.banner-sub {
  font-size: 1rem;
  opacity: 0.85;
}

.stores-section {
  margin-top: 4rem;
}

.section-header {
  margin-bottom: 2.5rem;
}

.section-title {
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 0.4rem;
}

.section-sub {
  font-size: 0.9rem;
  opacity: 0.6;
}

.state-msg {
  text-align: center;
  padding: 4rem;
  opacity: 0.5;
  font-weight: 600;
}

.stores-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

@media (max-width: 900px) {
  .stores-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .stores-grid {
    grid-template-columns: 1fr;
  }
  .hero-banner {
    height: 280px;
  }
}
</style>
