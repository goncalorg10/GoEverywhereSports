<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { addToCart } from '@/stores/cart'
import { productService, storeService } from '@/services/api'
const route = useRoute()
const router = useRouter()

const storeSlug = route.params.storeId
const productId = route.params.productId

const store = ref(null)
const product = ref(null)
const loading = ref(true)

const variants = computed(() => product.value?.variants ?? [])
const hasSizes = computed(() => variants.value.some(v => v.size !== null && v.size !== ''))

const selectedVariant = ref(null)
const quantity = ref(1)
const added = ref(false)

onMounted(async () => {
  try {
    const [productRes, storeRes] = await Promise.all([
      productService.getOne(productId),
      storeService.getBySlug(storeSlug)
    ])
    product.value = productRes.data ?? productRes
    store.value = (storeRes.data ?? [])[0] ?? null

    if (variants.value.length > 0) {
      selectedVariant.value = variants.value.find(v => v.stock > 0) ?? variants.value[0]
    }
  } catch (e) {
    console.error('Erro produto:', e)
  } finally {
    loading.value = false
  }
})

const imageUrl = computed(() => {
  const url = product.value?.image?.url
  return url ? `http://localhost:1337${url}` : 'https://placehold.co/600x600/f0f0ec/1a1614?text=PRODUTO&font=Outfit'
})

function decQty() { if (quantity.value > 1) quantity.value-- }
function incQty() { quantity.value++ }

function handleAddToCart() {
  if (!product.value) return
  if (hasSizes.value && !selectedVariant.value) return alert('Seleciona um tamanho.')

  addToCart({
    storeId: storeSlug,
    storeName: store.value?.name ?? storeSlug,
    productId: product.value.documentId ?? product.value.id,
    name: product.value.name,
    image: imageUrl.value,
    price: product.value.price,
    size: selectedVariant.value?.size ?? null,
    variantId: selectedVariant.value?.documentId ?? null,
    quantity: quantity.value
  })
  added.value = true
  setTimeout(() => { added.value = false }, 1500)
}
</script>

<template>
  <div class="product-view">

    <div v-if="loading" class="state-msg">A carregar produto...</div>
    <div v-else-if="!product" class="state-msg">Produto não encontrado.</div>

    <div v-else class="page-wrapper">

      <!-- Background blur blobs -->
      <div class="bg-blob blob-1"></div>
      <div class="bg-blob blob-2"></div>

      <div class="container inner">

        <!-- Breadcrumbs -->
        <div class="breadcrumbs">
          <RouterLink to="/lojas" class="bc-link">Lojas</RouterLink>
          <span class="bc-sep">›</span>
          <RouterLink :to="`/lojas/${storeSlug}`" class="bc-link">{{ store?.name ?? storeSlug }}</RouterLink>
          <span class="bc-sep">›</span>
          <span class="bc-current">{{ product.name }}</span>
        </div>

        <div class="product-layout">

          <!-- Image card -->
          <div class="image-card">
            <span class="cat-badge">{{ product.category?.toUpperCase() }}</span>
            <img :src="imageUrl" :alt="product.name" class="product-img" />
          </div>

          <!-- Details glass card -->
          <div class="details-card">
            <p class="store-tag">{{ store?.name ?? storeSlug }}</p>
            <h1 class="product-title">{{ product.name }}</h1>
            <p class="price">€{{ Number(product.price).toFixed(2).replace('.', ',') }}</p>

            <div class="divider"></div>

            <!-- Tamanhos -->
            <div class="option-block" v-if="hasSizes">
              <div class="option-row">
                <span class="option-label">TAMANHO</span>
                <span class="option-value" v-if="selectedVariant">{{ selectedVariant.size }}</span>
              </div>
              <div class="size-grid">
                <button
                  v-for="v in variants"
                  :key="v.id"
                  class="size-btn"
                  :class="{ active: selectedVariant?.id === v.id, out: v.stock === 0 }"
                  :disabled="v.stock === 0"
                  @click="selectedVariant = v"
                >{{ v.size }}</button>
              </div>
            </div>

            <!-- Stock geral -->
            <div class="stock-row" v-else-if="variants.length > 0">
              <span class="stock-dot" :class="{ low: variants[0].stock < 5 }"></span>
              <span class="stock-label">{{ variants[0].stock > 0 ? `${variants[0].stock} unidades em stock` : 'Sem stock' }}</span>
            </div>

            <!-- Qty + Add -->
            <div class="actions-row">
              <div class="qty-selector">
                <button class="qty-btn" @click="decQty">&minus;</button>
                <span class="qty-num">{{ quantity }}</span>
                <button class="qty-btn" @click="incQty">&plus;</button>
              </div>
              <button class="btn-cart" :class="{ added }" @click="handleAddToCart">
                <svg v-if="!added" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {{ added ? 'Adicionado!' : 'Adicionar ao Carrinho' }}
              </button>
            </div>

            <button class="btn-ver-carrinho" @click="router.push('/carrinho')">
              Ver carrinho
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </button>

            <div class="divider"></div>

            <div class="pills">
              <div class="pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                Entrega rápida
              </div>
              <div class="pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
                Troca no momento
              </div>
              <div class="pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                Prioridade 1 a 5
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-view {
  min-height: 80vh;
}

.state-msg {
  text-align: center;
  padding: 6rem;
  opacity: 0.5;
  font-weight: 600;
}

/* Page wrapper com background */
.page-wrapper {
  position: relative;
  overflow: hidden;
  padding-bottom: 5rem;
  background-image: radial-gradient(rgba(26,22,20,0.04) 1px, transparent 1px);
  background-size: 26px 26px;
}

/* Blobs de background */
.bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
  animation: blob-float 12s ease-in-out infinite;
}
.blob-1 {
  width: 650px;
  height: 650px;
  background: radial-gradient(circle, #e8c47a, transparent 70%);
  opacity: 0.45;
  top: -100px;
  left: -150px;
  animation-duration: 11s;
}
.blob-2 {
  width: 580px;
  height: 580px;
  background: radial-gradient(circle, #80b8d8, transparent 70%);
  opacity: 0.38;
  bottom: -50px;
  right: -100px;
  animation-duration: 9s;
  animation-delay: -5s;
}

@keyframes blob-float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(26px, -18px) scale(1.05); }
  66% { transform: translate(-16px, 12px) scale(0.95); }
}

.inner {
  position: relative;
  z-index: 1;
}

/* Breadcrumbs */
.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-top: 1.75rem;
  padding-bottom: 2rem;
  font-size: 0.7rem;
  font-weight: 700;
  flex-wrap: wrap;
}
.bc-link { opacity: 0.4; text-decoration: none; color: var(--color-text); transition: opacity 0.2s; }
.bc-link:hover { opacity: 0.9; }
.bc-sep { opacity: 0.2; }
.bc-current { opacity: 0.75; }

/* Layout */
.product-layout {
  display: grid;
  grid-template-columns: 520px 1fr;
  gap: 2.5rem;
  align-items: start;
}

/* Image card */
.image-card {
  position: relative;
  border-radius: 28px;
  overflow: hidden;
  width: 520px;
  height: 520px;
  cursor: zoom-in;
}
.image-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%);
  transform: translateX(-100%);
  transition: transform 0.65s ease;
  pointer-events: none;
  z-index: 2;
}
.image-card:hover::after {
  transform: translateX(150%);
}
.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
}
.image-card:hover .product-img {
  transform: scale(1.07);
}
.cat-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(255,255,255,0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.8);
  color: #1a1614;
  font-size: 0.5rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  padding: 0.35rem 0.85rem;
  border-radius: 100px;
  z-index: 3;
}

/* Details glass card */
.details-card {
  background: rgba(255,252,248,0.58);
  backdrop-filter: blur(32px);
  -webkit-backdrop-filter: blur(32px);
  border: 1px solid rgba(255,255,255,0.85);
  border-radius: 28px;
  padding: 2rem 2.5rem;
  box-shadow: 0 8px 40px rgba(26,22,20,0.08), inset 0 1px 0 rgba(255,255,255,1), inset 0 0 60px rgba(255,230,180,0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  overflow-y: auto;
  height: 520px;
  justify-content: center;
}

.store-tag {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  opacity: 0.4;
  margin-bottom: 0.4rem;
}

.product-title {
  font-size: 1.5rem;
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 0.6rem;
  color: #1a1614;
}

.price {
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  color: #1a1614;
  margin-bottom: 0;
}

.divider {
  border: none;
  border-top: 1px solid rgba(26,22,20,0.08);
  margin: 1.4rem 0;
  width: 100%;
}

/* Sizes */
.option-block { margin-bottom: 1.4rem; width: 100%; }
.option-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}
.option-label { font-size: 0.6rem; font-weight: 800; letter-spacing: 1.5px; opacity: 0.4; }
.option-value { font-size: 0.85rem; font-weight: 800; color: #1a1614; }

.size-grid { display: flex; flex-wrap: wrap; gap: 0.45rem; justify-content: center; }
.size-btn {
  min-width: 2.75rem;
  height: 2.75rem;
  padding: 0 0.6rem;
  border-radius: 50%;
  border: 1.5px solid rgba(26,22,20,0.12);
  background: rgba(255,255,255,0.6);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  color: #1a1614;
  font-weight: 700;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.size-btn:hover:not(:disabled):not(.active) {
  border-color: #1a1614;
  background: rgba(26,22,20,0.06);
}
.size-btn.active {
  background: #1a1614;
  color: #fff;
  border-color: #1a1614;
}
.size-btn.out, .size-btn:disabled {
  opacity: 0.2;
  text-decoration: line-through;
  cursor: not-allowed;
}

/* Stock row */
.stock-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1.4rem;
  width: 100%;
}
.stock-dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; }
.stock-dot.low { background: #f59e0b; }
.stock-label { font-size: 0.78rem; font-weight: 600; opacity: 0.6; }

/* Actions */
.actions-row {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
  width: 100%;
  justify-content: center;
}

.qty-selector {
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.5);
  border: 1.5px solid rgba(26,22,20,0.1);
  border-radius: 100px;
  padding: 0.2rem;
  flex-shrink: 0;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
.qty-btn {
  width: 2.4rem;
  height: 2.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 50%;
  color: #1a1614;
  transition: background 0.15s;
}
.qty-btn:hover { background: rgba(26,22,20,0.06); }
.qty-num { font-weight: 800; min-width: 1.75rem; text-align: center; font-size: 0.9rem; }

.btn-cart {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 2.85rem;
  padding: 0 1.5rem;
  border-radius: 100px;
  background: #1a1614;
  color: #fff;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 800;
  border: none;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s, background 0.2s;
  white-space: nowrap;
}
.btn-cart:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(26,22,20,0.25); }
.btn-cart.added { background: #2a7a4f; }

.btn-ver-carrinho {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: none;
  border: none;
  color: #1a1614;
  font-weight: 700;
  font-size: 0.78rem;
  cursor: pointer;
  opacity: 0.45;
  padding: 0;
  transition: opacity 0.2s;
  margin-bottom: 0;
}
.btn-ver-carrinho:hover { opacity: 0.9; }

/* Pills */
.pills { display: flex; flex-direction: column; gap: 0.65rem; align-items: center; width: 100%; }
.pill {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.72rem;
  font-weight: 700;
  opacity: 0.45;
  color: #1a1614;
}

@media (max-width: 900px) {
  .product-layout { grid-template-columns: 1fr; gap: 1.75rem; }
  .image-card { width: 100%; height: 340px; }
  .details-card { height: auto; }
}
@media (max-width: 480px) {
  .btn-cart { width: 100%; }
  .details-card { padding: 1.75rem; }
  .blob-1, .blob-2 { display: none; }
}
</style>
