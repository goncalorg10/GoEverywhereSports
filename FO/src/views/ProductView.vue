<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { addToCart } from '@/stores/cart'
import { products, stores } from '@/data/mockData'

const route = useRoute()
const router = useRouter()

const storeId = route.params.storeId
const productId = Number(route.params.productId)

const store = computed(() => stores.find(s => s.id === storeId))
const product = computed(() => products.find(p => p.id === productId) || products[0])

const sizes = [38, 39, 40, 41, 42, 43, 44]
const unavailableSizes = [43]
const selectedSize = ref(41)

const colors = [
  { name: 'Azul', value: '#a0ccc5' },
  { name: 'Preto', value: '#1a1614' },
  { name: 'Branco', value: '#ffffff' }
]
const selectedColor = ref(colors[0])

const quantity = ref(1)
const added = ref(false)

function decQty() { if (quantity.value > 1) quantity.value-- }
function incQty() { quantity.value++ }

function handleAddToCart() {
  addToCart({
    storeId,
    storeName: store.value?.name || storeId,
    productId: product.value.id,
    name: product.value.name,
    image: product.value.image,
    price: product.value.price,
    size: selectedSize.value,
    color: selectedColor.value.name,
    quantity: quantity.value
  })
  added.value = true
  setTimeout(() => { added.value = false }, 1500)
}
</script>

<template>
  <div class="product-view">
    <!-- Breadcrumbs -->
    <div class="container breadcrumbs">
      <RouterLink to="/lojas" class="bc-link">Lojas</RouterLink>
      <span class="bc-sep">›</span>
      <RouterLink :to="`/lojas/${storeId}`" class="bc-link">{{ store?.name || storeId }}</RouterLink>
      <span class="bc-sep">›</span>
      <span class="bc-current">{{ product.name }}</span>
    </div>

    <div class="container product-layout">
      <!-- Image Gallery -->
      <div class="gallery-side animate-fade-up stagger-1">
        <div class="main-img">
          <img :src="product.image" :alt="product.name" />
        </div>
        <div class="thumbs">
          <div class="thumb active"><img :src="product.image" :alt="product.name" /></div>
          <div class="thumb"><img :src="product.image" :alt="product.name" /></div>
          <div class="thumb"><img :src="product.image" :alt="product.name" /></div>
        </div>
      </div>

      <!-- Details Side -->
      <div class="details-side animate-fade-up stagger-2">
        <p class="store-tag">{{ store?.name || storeId }}</p>
        <h1 class="product-title">{{ product.name }}</h1>
        <div class="price">€{{ product.price.toFixed(2).replace('.', ',') }}</div>

        <!-- Tamanho -->
        <div class="option-block">
          <h4 class="option-label">TAMANHO</h4>
          <div class="size-grid">
            <button
              v-for="sz in sizes"
              :key="sz"
              class="size-btn"
              :class="{ active: selectedSize === sz, disabled: unavailableSizes.includes(sz) }"
              :disabled="unavailableSizes.includes(sz)"
              @click="selectedSize = sz"
            >{{ sz }}</button>
          </div>
        </div>

        <!-- Cor -->
        <div class="option-block">
          <h4 class="option-label">COR: {{ selectedColor.name.toUpperCase() }}</h4>
          <div class="color-options">
            <button
              v-for="c in colors"
              :key="c.name"
              class="color-btn"
              :class="{ active: selectedColor.name === c.name }"
              :style="{ backgroundColor: c.value }"
              :aria-label="c.name"
              @click="selectedColor = c"
            ></button>
          </div>
        </div>

        <!-- Add to Cart actions -->
        <div class="add-to-cart-wrapper">
          <div class="qty-selector">
            <button class="qty-btn" @click="decQty" aria-label="Diminuir">&minus;</button>
            <span class="qty-number">{{ quantity }}</span>
            <button class="qty-btn" @click="incQty" aria-label="Aumentar">&plus;</button>
          </div>

          <button class="btn-add-cart" :class="{ 'is-added': added }" @click="handleAddToCart">
            <svg v-if="!added" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span v-if="!added">Adicionar ao Carrinho</span>
            <span v-else>Adicionado!</span>
          </button>
        </div>

        <button class="btn-go-cart" @click="router.push('/carrinho')">Ver carrinho →</button>

        <div class="divider"></div>

        <!-- Descrição -->
        <div class="description-section">
          <h4 class="desc-title">Descrição</h4>
          <p class="desc-body">{{ product.description }}</p>

          <ul class="features-list">
            <li><span class="feat-icon">✓</span> Leves e respiráveis</li>
            <li><span class="feat-icon">✓</span> Materiais de alta qualidade</li>
            <li><span class="feat-icon">✓</span> Tecnologia de absorção de impacto</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Benefits -->
    <div class="benefits-bar">
      <div class="container benefits-inner">
        <div class="benefit-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
          ENTREGA RÁPIDA
        </div>
        <div class="benefit-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>
          TROCA NO MOMENTO
        </div>
        <div class="benefit-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
          PRIORIDADES 1 A 5
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-top: 1.5rem;
  padding-bottom: 1rem;
  font-size: 0.75rem;
  font-weight: 700;
  flex-wrap: wrap;
}
.bc-link {
  opacity: 0.5;
  text-decoration: none;
  color: var(--color-text);
  transition: opacity 0.2s;
}
.bc-link:hover { opacity: 1; }
.bc-sep { opacity: 0.3; }
.bc-current { opacity: 0.85; }

.product-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 4rem;
  padding-bottom: 4rem;
}

.store-tag {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  opacity: 0.55;
  margin-bottom: 0.75rem;
}

.product-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
}

.price {
  font-size: 1.75rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 2.5rem;
}

.gallery-side {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.main-img {
  background-color: #f8f4f0;
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.main-img img {
  width: 100%;
  aspect-ratio: 4/5;
  object-fit: cover;
  display: block;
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
  background-color: #f8f4f0;
  aspect-ratio: 1;
}
.thumb.active { border-color: var(--color-text); }
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.option-block { margin-bottom: 2rem; }

.option-label {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  margin-bottom: 1rem;
}

.size-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.size-btn {
  min-width: 2.75rem;
  height: 2.75rem;
  padding: 0 0.75rem;
  border-radius: 50%;
  border: 1px solid var(--color-gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  background-color: var(--color-white);
  transition: all 0.2s;
  cursor: pointer;
}
.size-btn:hover:not(:disabled):not(.active) { border-color: var(--color-text); }
.size-btn.active {
  background-color: var(--color-text);
  color: var(--color-white);
  border-color: var(--color-text);
}
.size-btn.disabled, .size-btn:disabled {
  opacity: 0.3;
  text-decoration: line-through;
  cursor: not-allowed;
}

.color-options {
  display: flex;
  gap: 0.75rem;
}

.color-btn {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: 2px solid var(--color-gray-light);
  cursor: pointer;
  transition: box-shadow 0.2s;
}
.color-btn.active {
  box-shadow: 0 0 0 2px var(--color-text);
  border-color: var(--color-white);
}

.add-to-cart-wrapper {
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.qty-selector {
  display: flex;
  align-items: center;
  border: 1px solid var(--color-gray-light);
  border-radius: var(--radius-full);
  padding: 0.25rem;
  background-color: var(--color-white);
  flex-shrink: 0;
}

.qty-btn {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 50%;
  transition: background-color 0.15s;
}
.qty-btn:hover { background-color: var(--color-surface); }

.qty-number {
  font-weight: 700;
  min-width: 2rem;
  text-align: center;
}

.btn-add-cart {
  flex: 1;
  min-width: 220px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 1rem 1.5rem;
  border-radius: var(--radius-full);
  background-color: var(--color-text);
  color: var(--color-white);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 800;
  border: none;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s, background-color 0.2s;
}
.btn-add-cart:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(26,22,20,0.25);
}
.btn-add-cart.is-added { background-color: #2a7a4f; }

.btn-go-cart {
  background: none;
  border: none;
  color: var(--color-text);
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  padding: 0;
  opacity: 0.7;
  transition: opacity 0.2s;
}
.btn-go-cart:hover { opacity: 1; }

.divider {
  border-top: 1px solid var(--color-gray-light);
  margin: 2rem 0;
}

.desc-title {
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 1rem;
}
.desc-body {
  font-size: 0.95rem;
  line-height: 1.6;
  opacity: 0.75;
  margin-bottom: 1.5rem;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  font-size: 0.9rem;
}
.features-list li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.feat-icon {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: #2a7a4f;
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  font-weight: 900;
  flex-shrink: 0;
}

/* Benefits bar */
.benefits-bar {
  background-color: var(--color-surface);
  padding: 1.25rem 0;
  border-top: 1px solid var(--color-gray-light);
}
.benefits-inner {
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}
.benefit-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
  opacity: 0.75;
}

@media (max-width: 900px) {
  .product-layout {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .price { font-size: 1.5rem; margin-bottom: 2rem; }
}
@media (max-width: 600px) {
  .benefits-inner { flex-direction: column; gap: 0.75rem; }
  .btn-add-cart { min-width: 0; width: 100%; }
}
</style>
