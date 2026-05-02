<script setup>
import { RouterLink } from 'vue-router'
import { defineProps, ref } from 'vue'
import { addToCart } from '@/stores/cart'

const props = defineProps({
  product: { type: Object, required: true },
  storeId: { type: String, required: true },
  storeName: { type: String, default: '' },
  index: { type: Number, default: 0 }
})

const staggerClass = `stagger-${(props.index % 5) + 1}`
const justAdded = ref(false)

function handleAdd(e) {
  e.preventDefault()
  e.stopPropagation()
  addToCart({
    storeId: props.storeId,
    storeName: props.storeName || props.storeId,
    productId: props.product.id,
    name: props.product.name,
    image: props.product.image,
    price: props.product.price,
    quantity: 1
  })
  justAdded.value = true
  setTimeout(() => { justAdded.value = false }, 1200)
}
</script>

<template>
  <div class="product-card animate-fade-up" :class="staggerClass">
    <RouterLink :to="`/lojas/${storeId}/produto/${product.id}`" class="product-card-inner">
      <div class="product-img">
        <img :src="product.image" :alt="product.name" />
      </div>
      <div class="product-info">
        <h3 class="product-name">{{ product.name }}</h3>
        <p class="product-desc">{{ product.description }}</p>
        <div class="product-footer">
          <span class="product-price">€{{ product.price.toFixed(2).replace('.', ',') }}</span>
          <button class="add-btn" :class="{ 'just-added': justAdded }" aria-label="Adicionar ao carrinho" @click="handleAdd">
            <svg v-if="!justAdded" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </button>
        </div>
      </div>
    </RouterLink>
  </div>
</template>

<style scoped>
.product-card {
  background: rgba(255,255,255,0.55);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255,255,255,0.8);
  box-shadow: 0 4px 24px rgba(26,22,20,0.07), inset 0 1px 0 rgba(255,255,255,0.9);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 16px 40px rgba(26,22,20,0.12), inset 0 1px 0 rgba(255,255,255,0.9);
}

.product-card-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
  color: inherit;
}

.product-img {
  aspect-ratio: 1/1;
  overflow: hidden;
}

.product-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.product-card:hover .product-img img {
  transform: scale(1.06);
}

.product-info {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-name {
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 0.5rem;
}

.product-desc {
  font-size: 0.8rem;
  line-height: 1.5;
  opacity: 0.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 1.5rem;
  flex: 1;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.add-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-color: var(--color-surface);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  color: var(--color-text);
  border: none;
  cursor: pointer;
  flex-shrink: 0;
}

.product-card:hover .add-btn {
  background-color: var(--color-text);
  color: var(--color-white);
  transform: scale(1.1);
}

.add-btn.just-added {
  background-color: #2a7a4f;
  color: var(--color-white);
  transform: scale(1.1);
}
</style>
