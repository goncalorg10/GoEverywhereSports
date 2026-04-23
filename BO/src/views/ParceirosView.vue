<template>
  <div class="parceiros">

    <!-- Header -->
    <header class="page-header">
      <h1 class="page-title">Gestão de Parceiros</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <!-- Lojas Parceiras -->
    <section>
      <div class="section-head">
        <h2 class="section-title">Lojas Parceiras</h2>
        <button class="btn-add">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
          Adicionar Nova Loja
        </button>
      </div>
      <div class="stores-wrap">
        <div v-for="s in stores" :key="s.id"
             class="store-card"
             :class="{ 'store-card--selected': selectedStore === s.id }"
             @click="selectedStore = s.id">
          <div class="store-logo-wrap">
            <img :src="s.logo" :alt="s.name" :class="['store-logo', s.id === 'sportsdirect' ? 'store-logo--large' : '']" />
          </div>
          <span class="store-category" :class="selectedStore !== s.id ? 'store-category--dim' : ''">{{ s.category }}</span>
        </div>
      </div>
    </section>

    <!-- Catálogo -->
    <section class="catalog-section">
      <div class="catalog-head">
        <div>
          <h2 class="section-title">Catálogo de Produtos e Inventário</h2>
          <span class="catalog-subtitle">Loja selecionada : <span class="catalog-store">{{ currentStore.name }}</span></span>
        </div>
        <div class="catalog-actions">
          <button class="icon-btn"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg></button>
          <button class="icon-btn"><svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg></button>
        </div>
      </div>

      <!-- Search -->
      <div class="search-bar">
        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <input type="text" placeholder="Nome do produto" />
      </div>

      <!-- Produtos Decathlon -->
      <template v-if="selectedStore === 'decathlon'">
        <div class="product-card">
          <div class="product-img product-img--teal">
            <svg class="product-img-icon" style="color:#8ab4af" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 12l-4-4-6 6-3-3-4 4"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 17h18a1 1 0 001-1v-1H2v1a1 1 0 001 1z"/></svg>
          </div>
          <div class="product-body">
            <div class="product-top">
              <div>
                <h3 class="product-name">Sapatilhas Running Pro X</h3>
                <span class="product-cat">Categoria - Calçado</span>
              </div>
              <span class="product-price">€89,99</span>
            </div>
            <div class="product-stock">
              <span class="stock-label">Stock</span>
              <div class="stock-sizes">
                <span class="size-badge">38: 4</span><span class="size-badge">39: 12</span><span class="size-badge">40: 8</span><span class="size-badge">41: 2</span><span class="size-badge">42: 1</span><span class="size-badge">43: 0</span><span class="size-badge">44: 6</span>
              </div>
            </div>
            <div class="product-actions">
              <button class="btn-edit"><svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>Editar</button>
              <button class="btn-delete"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>Apagar</button>
            </div>
          </div>
        </div>
        <div class="product-card">
          <div class="product-img product-img--gray">
            <svg class="product-img-icon" style="color:#a0a09a" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 2v6m0 0c-3.3 0-6 2.7-6 6v8h12v-8c0-3.3-2.7-6-6-6zm-3 6h6"/></svg>
          </div>
          <div class="product-body">
            <div class="product-top">
              <div>
                <h3 class="product-name">Garrafa Térmica 1L Ultra</h3>
                <span class="product-cat">Categoria - Equipamento</span>
              </div>
              <span class="product-price">€19,50</span>
            </div>
            <div class="product-stock">
              <span class="stock-label">Stock</span>
              <div><span class="product-stock-qty">45 Unidades</span></div>
            </div>
            <div class="product-actions">
              <button class="btn-edit"><svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>Editar</button>
              <button class="btn-delete"><svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>Apagar</button>
            </div>
          </div>
        </div>
        <div class="pagination">
          <span class="pagination-info">A mostrar 2 de 20 produtos ativos</span>
          <div class="pagination-btns">
            <button class="page-btn page-btn--disabled">Anterior</button>
            <button class="page-btn">Seguinte</button>
          </div>
        </div>
      </template>

      <!-- Sem produtos para JD / Sports Direct -->
      <div v-else class="empty-catalog">
        <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color:#d1d5db"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
        <p class="empty-title">Sem produtos registados</p>
        <p class="empty-sub">O catálogo da {{ currentStore.name }} ainda não foi configurado.</p>
        <button class="btn-add" style="margin-top:1.25rem">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
          Adicionar Produto
        </button>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const stores = [
  { id: 'decathlon',     name: 'Decathlon',     logo: '/images/logos/logo-decathlon.png',     category: 'Desporto & Outdoor' },
  { id: 'jd',           name: 'JD Sports',      logo: '/images/logos/logo-jd.png',            category: 'Sneakers & Streetwear' },
  { id: 'sportsdirect', name: 'Sports Direct',  logo: '/images/logos/logo-sports_direct.png', category: 'Equipamento & Vestuário' },
]

const selectedStore = ref('decathlon')
const currentStore  = computed(() => stores.find(s => s.id === selectedStore.value))
</script>

<style scoped>
.parceiros { display: flex; flex-direction: column; gap: 2.5rem; padding-bottom: 2.5rem; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }
.section-title { font-size: 1.5rem; font-weight: 700; color: #111; }

/* Stores */
.section-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
.btn-add { display: flex; align-items: center; gap: 0.5rem; background: #2D241C; color: #fff; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.875rem 1.5rem; border-radius: 0.75rem; transition: background 0.2s; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
.btn-add:hover { background: #111; }
.stores-wrap { background: #fff; padding: 1.25rem; border-radius: 2.5rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; gap: 1.25rem; overflow: hidden; }
.store-card { flex: 1; background: #fff; border-radius: 2rem; padding: 2rem; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.5rem; cursor: pointer; border: 2px solid transparent; transition: all 0.2s; min-height: 220px; position: relative; }
.store-card--selected { background: #F5F2EC; }
.store-card:not(.store-card--selected) { border-color: #f3f4f6; }
.store-card:not(.store-card--selected):hover { border-color: #e5e7eb; background: #f9fafb; }
.store-logo-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.store-logo { height: 4.5rem; width: auto; object-fit: contain; max-width: 160px; }
.store-logo--large { height: 6rem; max-width: 200px; }
.store-category { font-size: 0.5625rem; font-weight: 800; color: #6b7280; text-transform: uppercase; letter-spacing: 0.2em; margin-top: auto; border-top: 1px solid #d1d5db; width: 100%; text-align: center; padding-top: 1.25rem; }
.store-category--dim { color: #9ca3af; border-top-color: #f3f4f6; }

/* Catalog */
.catalog-section { display: flex; flex-direction: column; gap: 1.5rem; margin-top: 1rem; }
.catalog-head { display: flex; align-items: flex-end; justify-content: space-between; border-bottom: 1px solid #e5e7eb; padding-bottom: 1rem; }
.catalog-subtitle { font-size: 1.125rem; color: #6b7280; font-weight: 500; }
.catalog-store { color: #1f2937; }
.catalog-actions { display: flex; align-items: center; gap: 1rem; color: #2D241C; }
.icon-btn { padding: 0.5rem; border-radius: 0.5rem; transition: background 0.15s; color: #2D241C; background: none; border: none; cursor: pointer; }
.icon-btn:hover { background: #e5e7eb; }
.search-bar { background: #fff; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; align-items: center; padding: 1rem 1.25rem; gap: 0.75rem; color: #9ca3af; }
.search-bar input { background: transparent; border: none; outline: none; font-size: 0.875rem; font-weight: 500; width: 100%; color: #1f2937; }
.search-bar input::placeholder { color: #9ca3af; }

/* Product Cards */
.product-card { background: #fff; border-radius: 2rem; padding: 1.5rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; flex-direction: row; align-items: stretch; gap: 2rem; transition: box-shadow 0.2s; }
.product-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
.product-img { width: 14rem; height: 12rem; border-radius: 1rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; position: relative; overflow: hidden; }
.product-img--teal { background: linear-gradient(135deg, #E6F0EE, #D5E5E2); }
.product-img--gray { background: linear-gradient(135deg, #EAEAE8, #D5D5D1); }
.product-img-icon { width: 5rem; height: 5rem; opacity: 0.6; }
.product-body { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 0.5rem 0; }
.product-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
.product-name { font-size: 1.25rem; font-weight: 900; color: #111; text-transform: uppercase; letter-spacing: 0.03em; }
.product-cat  { font-size: 0.75rem; font-weight: 700; color: #9ca3af; margin-top: 0.25rem; display: block; }
.product-price { font-size: 1.5rem; font-weight: 900; color: #111; line-height: 1; }
.product-stock { margin-bottom: 1rem; }
.stock-label { font-size: 0.5625rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; display: block; margin-bottom: 0.625rem; }
.stock-sizes { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.size-badge { background: #F5F3EF; color: #1f2937; font-size: 0.625rem; font-weight: 800; padding: 0.375rem 0.875rem; border-radius: 9999px; border: 1px solid #e5e7eb; }
.product-stock-qty { font-size: 0.75rem; font-weight: 900; color: #111; }
.product-actions { display: flex; justify-content: flex-end; align-items: center; gap: 1rem; margin-top: auto; border-top: 1px solid #f9fafb; padding-top: 1.25rem; }
.btn-edit { display: flex; align-items: center; gap: 0.5rem; border: 1px solid #2D241C; color: #2D241C; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.625rem 1.5rem; border-radius: 9999px; transition: background 0.15s; background: none; cursor: pointer; }
.btn-edit:hover { background: #f9fafb; }
.btn-delete { display: flex; align-items: center; gap: 0.5rem; color: #B02828; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.625rem 1rem; border-radius: 9999px; transition: background 0.15s; background: none; border: none; cursor: pointer; }
.btn-delete:hover { background: #fef2f2; }

/* Pagination */
.pagination { display: flex; align-items: center; justify-content: space-between; margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px solid #DFDACF; }
.pagination-info { font-size: 0.625rem; font-weight: 800; color: #6b7280; text-transform: uppercase; letter-spacing: 0.06em; }
.pagination-btns { display: flex; align-items: center; gap: 0.5rem; }
.page-btn { font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #111; background: #fff; padding: 0.625rem 1.25rem; border-radius: 0.5rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; transition: background 0.15s; cursor: pointer; }
.page-btn:hover { background: #f9fafb; }
.page-btn--disabled { color: #9ca3af; cursor: not-allowed; background: transparent; box-shadow: none; border-color: transparent; }

.empty-catalog { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 4rem 2rem; gap: 0.75rem; text-align: center; }
.empty-title { font-size: 1rem; font-weight: 800; color: #374151; }
.empty-sub   { font-size: 0.8125rem; color: #9ca3af; font-weight: 500; }
</style>
