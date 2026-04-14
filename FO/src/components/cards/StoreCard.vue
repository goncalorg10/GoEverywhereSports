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
  <div class="loja-card-large animate-fade-up shadow-premium" :class="staggerClass">
    <div class="loja-img">
      <img :src="store.image" :alt="store.name" />
      <div class="loja-logo">
        <img :src="store.logo" :alt="`${store.name} Logo`" />
      </div>
    </div>
    
    <div class="loja-info">
      <div class="loja-info-inner">
        <h2 class="title-medium">{{ store.name }}</h2>
        <div class="loja-tags mb-4">
          <span v-for="cat in store.categories" :key="cat">{{ cat }}</span>
        </div>
        <p class="text-small opacity-70 mb-8">{{ store.description }}</p>
        <RouterLink :to="`/lojas/${store.id}`" class="loja-action font-bold text-small">
          <span class="action-text">ENTRAR NA LOJA</span> 
          <span class="action-arrow">&rarr;</span>
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.loja-card-large {
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: 480px;
  background-color: var(--color-surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.loja-img {
  position: relative;
  overflow: hidden;
}

.loja-img > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.loja-card-large:hover .loja-img > img {
  transform: scale(1.05);
}

.loja-logo {
  position: absolute;
  bottom: 2rem;
  left: 2rem;
  width: 80px;
  height: 80px;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  transform: translateY(20px);
  opacity: 0;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: 0.1s;
}

.loja-card-large:hover .loja-logo {
  transform: translateY(0);
  opacity: 1;
}

.loja-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.loja-info {
  display: flex;
  align-items: center;
  padding: 4rem;
}

.loja-info-inner {
  max-width: 400px;
}

.loja-tags {
  display: flex;
  gap: 0.5rem;
  font-size: 1.25rem;
  margin-top: 0.5rem;
}

.loja-action {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text);
  text-decoration: none;
}

.action-arrow {
  transition: transform 0.3s ease;
}
.loja-card-large:hover .action-arrow {
  transform: translateX(5px);
}

.mb-4 { margin-bottom: 1rem; }
.mb-8 { margin-bottom: 2rem; }
.text-small { font-size: 0.875rem; }
.opacity-70 { opacity: 0.7; }
.font-bold { font-weight: 700; }

@media(max-width: 900px) {
  .loja-card-large {
    grid-template-columns: 1fr;
    height: auto;
  }
  .loja-img {
    height: 250px;
  }
  .loja-logo {
    opacity: 1;
    transform: translateY(0);
  }
  .loja-info {
    padding: 2rem;
  }
}
</style>
