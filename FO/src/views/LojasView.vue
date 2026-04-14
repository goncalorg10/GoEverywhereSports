<script setup>
import StoreCard from '@/components/cards/StoreCard.vue'
import { stores } from '@/data/mockData'
</script>

<template>
  <div class="lojas-view pb-large">
    <div class="container pb-4">
      <div class="hero-banner-store">
        <div class="banner-content">
          <h1 class="title-medium text-white text-center">Escolhe a tua loja.</h1>
          <p class="text-body text-white mt-2 text-center opacity-90">Compra nas melhores lojas desportivas. Nós tratamos da entrega rápida.</p>
        </div>
        <img src="https://placehold.co/1200x400/1a1614/ffffff?text=STOREFRONT&font=Outfit" class="banner-img" />
      </div>

      <div class="section-title mt-lg">
        <h2 class="title-small">As nossas lojas parceiras</h2>
        <p class="text-small opacity-70">Selecionamos os melhores para garantir a máxima performance.</p>
      </div>

      <div class="lojas-grid">
        <StoreCard v-for="(store, index) in stores" :key="store.id" :store="store" :index="index" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.pb-large { padding-bottom: 6rem; }
.pb-4 { padding-bottom: 2rem; }
.mt-2 { margin-top: 0.5rem; }
.mt-4 { margin-top: 2rem; }
.mt-lg { margin-top: 4rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-8 { margin-bottom: 2rem; }
.text-center { text-align: center; }
.text-white { color: var(--color-white); }
.opacity-50 { opacity: 0.5; }
.opacity-70 { opacity: 0.7; }
.opacity-90 { opacity: 0.9; }
.flex { display: flex; }
.gap-2 { gap: 1rem; }
.font-bold { font-weight: 700; }

.hero-banner-store {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-banner-store::after {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.4);
}

.banner-img {
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-content {
  position: relative;
  z-index: 2;
  max-width: 600px;
}

.lojas-grid {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.loja-card-large {
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.loja-cover img {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.loja-info {
  padding: 2rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.loja-action {
  margin-top: auto;
  text-transform: uppercase;
}
.loja-action:hover {
  text-decoration: underline;
}
</style>
