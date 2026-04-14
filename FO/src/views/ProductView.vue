<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const storeId = route.params.storeId
</script>

<template>
  <div class="product-view">
    <!-- Breadcrumbs -->
    <div class="container pt-4 pb-4 text-xs opacity-50 animate-fade-up">
      Lojas > <span class="uppercase">{{ storeId }}</span> > Sapatilhas Running Pro X
    </div>

    <div class="container product-layout">
      <!-- Image Gallery -->
      <div class="gallery-side animate-fade-up stagger-1">
        <div class="main-img">
          <img src="https://placehold.co/600x800/fdfaf6/1a1614?text=RUNNING+PRO+X&font=Outfit" alt="Sapatilhas" />
        </div>
        <div class="thumbs">
          <div class="thumb active"><img src="https://placehold.co/150x150/fdfaf6/1a1614?text=THUMB+1&font=Outfit" /></div>
          <div class="thumb"><img src="https://placehold.co/150x150/fdfaf6/1a1614?text=THUMB+2&font=Outfit" /></div>
          <div class="thumb"><img src="https://placehold.co/150x150/fdfaf6/1a1614?text=THUMB+3&font=Outfit" /></div>
        </div>
      </div>

      <!-- Details Side -->
      <div class="details-side animate-fade-up stagger-2">
        <p class="text-small uppercase opacity-50 mb-2 font-bold">{{ storeId }}</p>
        <h1 class="title-medium product-title">Sapatilhas Running Pro X</h1>
        <div class="price title-small mt-4">€89,99</div>

        <!-- Tamanho -->
        <div class="mt-8">
          <h4 class="text-small uppercase font-bold mb-4">TAMANHO</h4>
          <div class="size-grid">
            <button class="size-btn">38</button>
            <button class="size-btn">39</button>
            <button class="size-btn">40</button>
            <button class="size-btn active">41</button>
            <button class="size-btn">42</button>
            <button class="size-btn disabled">43</button>
            <button class="size-btn">44</button>
          </div>
        </div>

        <!-- Cor -->
        <div class="mt-8">
          <h4 class="text-small uppercase font-bold mb-4">COR: AZUL</h4>
          <div class="color-options">
            <button class="color-btn active" style="background-color: #a0ccc5;"></button>
            <button class="color-btn" style="background-color: #1a1614;"></button>
            <button class="color-btn" style="background-color: #ffffff;"></button>
          </div>
        </div>

        <!-- Add to Cart actions -->
        <div class="add-to-cart-wrapper mt-8">
          <div class="qty-selector">
            <button class="qty-btn">&minus;</button>
            <span class="qty-number">1</span>
            <button class="qty-btn">&plus;</button>
          </div>
          
          <button class="btn-primary w-full shadow-dark">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            Adicionar ao Carrinho
          </button>
        </div>

        <div class="divider mt-8 mb-8"></div>

        <!-- Descrição -->
        <div class="description-section">
          <h4 class="text-small font-bold mb-4">Descrição</h4>
          <p class="text-body opacity-70 mb-6">Sapatilhas ideais para corrida e treino intensivo, com conforto e desempenho. Desenhadas para atletas que procuram superar os seus limites com estilo.</p>
          
          <ul class="features-list text-small">
            <li><span class="feat-icon">✔️</span> Leves e respiráveis</li>
            <li><span class="feat-icon">✔️</span> Sola antiderrapante</li>
            <li><span class="feat-icon">✔️</span> Tecnologia de absorção de impacto</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Product Footer Banner -->
    <div class="product-footer-bar mt-large text-center text-xs opacity-70">
      Vendido por <span class="uppercase">{{ storeId }}</span> | Entrega gerida pela <span class="font-bold text-dark">GoEverywhere</span>
    </div>
    
    <div class="benefits-bar">
      <div class="container flex justify-between">
        <div class="benefit-item font-bold text-small">🚚 ENTREGA RÁPIDA</div>
        <div class="benefit-item font-bold text-small">🔄 TROCA NO MOMENTO</div>
        <div class="benefit-item font-bold text-small">❗ PRIORIDADES 1 A 5</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pt-4 { padding-top: 2rem; }
.pb-4 { padding-bottom: 2rem; }
.mt-4 { margin-top: 1.5rem; }
.mt-8 { margin-top: 3rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 2rem; }
.mb-8 { margin-bottom: 3rem; }
.mt-large { margin-top: 6rem; }
.text-xs { font-size: 0.75rem; font-weight: 700; }
.text-small { font-size: 0.875rem; }
.text-body { font-size: 1rem; }
.font-bold { font-weight: 700; }
.uppercase { text-transform: uppercase; }
.opacity-50 { opacity: 0.5; }
.opacity-70 { opacity: 0.7; }
.text-center { text-align: center; }
.w-full { width: 100%; display: flex; justify-content: center; background-color: var(--color-accent); color: white; }
.text-dark { color: var(--color-text); }
.flex { display: flex; }
.justify-between { justify-content: space-between; }

.product-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 4rem;
}

.product-title {
  line-height: 1.1;
  letter-spacing: -1px;
}

.gallery-side {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.main-img img {
  width: 100%;
  border-radius: var(--radius-lg);
  object-fit: cover;
}

.thumbs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.thumb {
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
}
.thumb.active {
  border-color: var(--color-accent);
}
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.size-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.size-btn {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  border: 1px solid var(--color-gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.875rem;
  transition: all 0.2s;
}
.size-btn:hover {
  border-color: var(--color-text);
}
.size-btn.active {
  background-color: var(--color-text);
  color: var(--color-white);
  border-color: var(--color-text);
}
.size-btn.disabled {
  opacity: 0.3;
  text-decoration: line-through;
  cursor: not-allowed;
}

.color-options {
  display: flex;
  gap: 1rem;
}

.color-btn {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 2px solid var(--color-gray-light);
  box-shadow: 0 0 0 2px transparent;
}
.color-btn.active {
  box-shadow: 0 0 0 2px var(--color-text);
}

.add-to-cart-wrapper {
  display: flex;
  gap: 1rem;
}

.qty-selector {
  display: flex;
  align-items: center;
  border: 1px solid var(--color-gray-light);
  border-radius: var(--radius-full);
  padding: 0.25rem;
  background-color: var(--color-white);
}

.qty-btn {
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
}

.qty-number {
  font-weight: 700;
  width: 2rem;
  text-align: center;
}

.divider {
  border-bottom: 1px solid var(--color-gray-light);
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.feat-icon {
  margin-right: 0.5rem;
}

.benefits-bar {
  background-color: var(--color-surface);
  padding: 1.5rem 0;
  margin-top: 1.5rem;
}

.benefit-item {
  opacity: 0.8;
}
</style>
