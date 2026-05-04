<script setup>
import { defineProps } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  store: { type: Object, required: true },
  index: { type: Number, default: 0 }
})

const staggerClass = `stagger-${(props.index % 3) + 1}`

const categoryIcons = {
  equipment: { label: 'Equipamento', svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>` },
  clothing:  { label: 'Vestuário',   svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/></svg>` },
  exchange:  { label: 'Trocas',      svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>` },
  sneakers:  { label: 'Sapatilhas',  svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12l4-4 4 4 4-4 4 4"/><path d="M4 20h16a2 2 0 0 0 2-2v-2H2v2a2 2 0 0 0 2 2z"/></svg>` },
  urban:     { label: 'Streetwear',  svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>` },
  delivery:  { label: 'Entrega',     svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.89 1.45l8 4A2 2 0 0 1 22 7.24v9.53a2 2 0 0 1-1.11 1.79l-8 4a2 2 0 0 1-1.78 0l-8-4a2 2 0 0 1-1.11-1.8V7.24a2 2 0 0 1 1.11-1.79l8-4a2 2 0 0 1 1.78 0z"/></svg>` },
  football:  { label: 'Futebol',     svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>` },
  fitness:   { label: 'Fitness',     svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>` },
}
</script>

<template>
  <div class="store-card animate-fade-up shadow-premium" :class="staggerClass">
    <div class="store-img-wrap">
      <img :src="store.image" :alt="store.name" class="store-img" />
    </div>

    <div class="store-body">
      <h2 class="store-name">{{ store.name }}</h2>

      <div class="store-cats">
        <span
          v-for="cat in store.categories"
          :key="cat"
          class="cat-tag"
          v-html="(categoryIcons[cat]?.svg ?? '') + '<span>' + (categoryIcons[cat]?.label ?? cat) + '</span>'"
        ></span>
      </div>

      <p class="store-desc">{{ store.description }}</p>

      <RouterLink :to="`/lojas/${store.id}`" class="store-cta">
        ENTRAR NA LOJA
        <svg class="cta-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.store-card {
  background: rgba(255,255,255,0.52);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border: 1px solid rgba(255,255,255,0.85);
  box-shadow: 0 8px 32px rgba(26,22,20,0.07), inset 0 1px 0 rgba(255,255,255,1);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease;
}
.store-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.16) 50%, transparent 65%);
  transform: translateX(-160%);
  transition: transform 0.75s ease;
  z-index: 5;
  pointer-events: none;
}
.store-card:hover::before { transform: translateX(160%); }
.store-card:hover {
  transform: translateY(-10px) scale(1.01);
  box-shadow: 0 28px 60px rgba(26,22,20,0.14), 0 0 0 1px rgba(255,255,255,0.9), 0 0 40px rgba(212,180,120,0.18);
}

.store-img-wrap {
  width: 100%;
  aspect-ratio: 16/10;
  overflow: hidden;
  background: #1a1614;
}

.store-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: scale(1.18);
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.store-card:hover .store-img {
  transform: scale(1.24);
}

.store-body {
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  background: linear-gradient(160deg, rgba(255,255,255,0.22) 0%, rgba(255,242,220,0.38) 100%);
  border-top: 1px solid rgba(255,255,255,0.85);
  position: relative;
  transition: background 0.4s ease;
}
.store-card:hover .store-body {
  background: linear-gradient(160deg, rgba(255,255,255,0.32) 0%, rgba(255,234,200,0.52) 100%);
}

.store-name {
  font-size: 1.375rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 0.75rem;
  background: linear-gradient(135deg, #1a1614 0%, #4a2e18 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.store-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.cat-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  background: rgba(26,22,20,0.07);
  backdrop-filter: blur(4px);
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.5);
}

.store-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  opacity: 0.55;
  margin-bottom: 1.5rem;
  flex: 1;
}

.store-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--color-text);
  text-decoration: none;
  text-transform: uppercase;
  padding: 0.6rem 1.1rem;
  background: rgba(26,22,20,0.06);
  border: 1px solid rgba(26,22,20,0.1);
  border-radius: 999px;
  align-self: flex-start;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
}
.store-card:hover .store-cta {
  background: #1a1614;
  color: #fff;
  border-color: #1a1614;
  transform: translateX(2px);
}

.cta-arrow {
  transition: transform 0.25s ease;
  flex-shrink: 0;
}

.store-card:hover .cta-arrow {
  transform: translateX(4px);
}
</style>
