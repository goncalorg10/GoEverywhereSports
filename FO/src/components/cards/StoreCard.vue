<script setup>
import { defineProps } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  store: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    default: 0
  }
})

const staggerClass = `stagger-${(props.index % 3) + 1}`
</script>

<template>
  <div class="store-card animate-fade-up shadow-premium" :class="staggerClass">
    <div class="store-img-wrap">
      <img :src="store.image" :alt="store.name" class="store-img" />
    </div>

    <div class="store-body">
      <h2 class="store-name">{{ store.name }}</h2>

      <div class="store-cats">
        <span v-for="cat in store.categories" :key="cat" class="cat-icon">{{ cat }}</span>
      </div>

      <p class="store-desc">{{ store.description }}</p>

      <RouterLink :to="`/lojas/${store.id}`" class="store-cta">
        ENTRAR NA LOJA <span class="cta-arrow">→</span>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.store-card {
  background-color: var(--color-surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.store-card:hover {
  transform: translateY(-6px);
}

.store-img-wrap {
  width: 100%;
  aspect-ratio: 4/3;
  overflow: hidden;
}

.store-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.store-card:hover .store-img {
  transform: scale(1.04);
}

.store-body {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.store-name {
  font-size: 1.375rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.store-cats {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.cat-icon {
  font-size: 1.1rem;
}

.store-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  opacity: 0.65;
  margin-bottom: 1.5rem;
  flex: 1;
}

.store-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--color-text);
  text-decoration: none;
  text-transform: uppercase;
}

.cta-arrow {
  transition: transform 0.25s ease;
}

.store-card:hover .cta-arrow {
  transform: translateX(4px);
}
</style>
