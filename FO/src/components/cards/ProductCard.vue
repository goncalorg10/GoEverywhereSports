<script setup>
import { RouterLink } from 'vue-router'
import { defineProps } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  storeId: {
    type: String,
    required: true
  },
  index: {
    type: Number,
    default: 0
  }
})

// Adicionar um delay de animação escalonado dependendo do index.
const staggerClass = `stagger-${(props.index % 5) + 1}`
</script>

<template>
  <div class="product-card animate-fade-up shadow-premium" :class="staggerClass">
    <RouterLink :to="`/lojas/${storeId}/produto/${product.id}`" class="product-card-inner">
      <div class="product-img">
        <img :src="product.image" :alt="product.name" />
      </div>
      <div class="product-info">
        <h3 class="font-bold text-body mb-2">{{ product.name }}</h3>
        <p class="text-xs opacity-70 clamp-2">{{ product.description }}</p>
        <div class="product-footer">
          <span class="price title-small">€{{ product.price.toFixed(2).replace('.', ',') }}</span>
          <button class="add-btn" aria-label="Adicionar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          </button>
        </div>
      </div>
    </RouterLink>
  </div>
</template>

<style scoped>
.product-card {
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
  color: inherit;
}

.product-img {
  background-color: #fcf9f5;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.product-img img {
  width: 100%;
  aspect-ratio: 1.2;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.product-card:hover .product-img img {
  transform: scale(1.08); /* Efeito muito sharp na imagem */
}

.product-info {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 2rem;
}

.product-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.add-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--color-gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  color: var(--color-text);
  border: none;
  cursor: pointer;
}

.product-card:hover .add-btn {
  background-color: var(--color-text);
  color: var(--color-white);
  transform: scale(1.1);
}

.text-xs { font-size: 0.75rem; font-weight: 700; }
.text-body { font-size: 1.125rem; }
.font-bold { font-weight: 700; }
.mb-2 { margin-bottom: 0.5rem; }
.opacity-70 { opacity: 0.7; }
</style>
