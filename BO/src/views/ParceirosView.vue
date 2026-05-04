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
        <span class="store-count">{{ stores.length }} parceiros ativos</span>
      </div>

      <div v-if="loadingStores" class="loading-row">A carregar lojas…</div>

      <div v-else class="stores-wrap">
        <div
          v-for="s in stores" :key="s.documentId"
          class="store-card"
          :class="{ 'store-card--selected': selectedDocId === s.documentId }"
          @click="selectStore(s)"
        >
          <div class="store-logo-wrap">
            <img v-if="s.logo?.url" :src="imgUrl(s.logo.url)" :alt="s.name" class="store-logo" />
            <span v-else class="store-initial">{{ s.name?.[0] }}</span>
          </div>
          <span class="store-name">{{ s.name }}</span>
          <span class="store-category" :class="selectedDocId !== s.documentId ? 'store-category--dim' : ''">
            {{ s.category ?? '—' }}
          </span>
        </div>
      </div>
    </section>

    <!-- Catálogo -->
    <section v-if="selectedStore" class="catalog-section">
      <div class="catalog-head">
        <div>
          <h2 class="section-title">Catálogo de Produtos e Inventário</h2>
          <span class="catalog-subtitle">Loja selecionada: <span class="catalog-store">{{ selectedStore.name }}</span></span>
        </div>
      </div>

      <!-- Search -->
      <div class="search-bar">
        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <input v-model="search" type="text" placeholder="Pesquisar produto…" />
      </div>

      <!-- Loading -->
      <div v-if="loadingProducts" class="loading-row">A carregar produtos…</div>

      <!-- Sem produtos -->
      <div v-else-if="filteredProducts.length === 0" class="empty-catalog">
        <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color:#d1d5db"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
        <p class="empty-title">Sem produtos registados</p>
        <p class="empty-sub">O catálogo da {{ selectedStore.name }} ainda não foi configurado.</p>
      </div>

      <!-- Lista de produtos -->
      <template v-else>
        <div v-for="p in filteredProducts" :key="p.documentId" class="product-card">
          <div class="product-img">
            <img v-if="p.image?.url" :src="imgUrl(p.image.url)" :alt="p.name" class="product-img-photo" />
            <svg v-else class="product-img-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
            </svg>
          </div>
          <div class="product-body">
            <div class="product-top">
              <div>
                <h3 class="product-name">{{ p.name }}</h3>
                <span class="product-cat">{{ p.category ?? '—' }}</span>
              </div>
              <span class="product-price">€{{ Number(p.price ?? 0).toFixed(2) }}</span>
            </div>
            <div v-if="p.variants?.length" class="product-stock">
              <span class="stock-label">Stock por tamanho</span>
              <div class="stock-sizes">
                <span v-for="v in p.variants" :key="v.id" class="size-badge">
                  {{ v.size }}: {{ v.stock }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="pagination">
          <span class="pagination-info">{{ filteredProducts.length }} produto{{ filteredProducts.length !== 1 ? 's' : '' }}</span>
        </div>
      </template>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { storeService, productService } from '../services/api'

const STRAPI = 'http://localhost:1337'
function imgUrl(url) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${STRAPI}${url}`
}

const stores        = ref([])
const selectedStore = ref(null)
const selectedDocId = ref(null)
const products      = ref([])
const search        = ref('')
const loadingStores   = ref(false)
const loadingProducts = ref(false)

const filteredProducts = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return products.value
  return products.value.filter(p => p.name?.toLowerCase().includes(q))
})

async function fetchStores() {
  loadingStores.value = true
  try {
    const res = await storeService.getAll()
    stores.value = res.data ?? []
    if (stores.value.length) selectStore(stores.value[0])
  } catch (e) {
    console.error('Erro ao carregar lojas:', e)
  } finally {
    loadingStores.value = false
  }
}

async function fetchProducts(docId) {
  loadingProducts.value = true
  products.value = []
  try {
    const res = await productService.getByStore(docId)
    products.value = res.data ?? []
  } catch (e) {
    console.error('Erro ao carregar produtos:', e)
  } finally {
    loadingProducts.value = false
  }
}

function selectStore(store) {
  selectedStore.value = store
  selectedDocId.value = store.documentId
  search.value = ''
  fetchProducts(store.documentId)
}

onMounted(fetchStores)
</script>

<style scoped>
.parceiros { display: flex; flex-direction: column; gap: 2.5rem; padding-bottom: 2.5rem; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }
.section-title { font-size: 1.5rem; font-weight: 700; color: #111; }

.section-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
.store-count { font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #9ca3af; }

.loading-row { padding: 2rem; text-align: center; color: #9ca3af; font-size: 0.875rem; font-weight: 600; }

.stores-wrap { background: #fff; padding: 1.25rem; border-radius: 2.5rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; gap: 1.25rem; overflow-x: auto; }
.store-card { flex: 1; min-width: 160px; background: #fff; border-radius: 2rem; padding: 2rem; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; cursor: pointer; border: 2px solid transparent; transition: all 0.2s; min-height: 220px; }
.store-card--selected { background: #F5F2EC; }
.store-card:not(.store-card--selected) { border-color: #f3f4f6; }
.store-card:not(.store-card--selected):hover { border-color: #e5e7eb; background: #f9fafb; }
.store-logo-wrap { flex: 1; display: flex; align-items: center; justify-content: center; }
.store-logo { height: 4.5rem; width: auto; object-fit: contain; max-width: 160px; }
.store-initial { width: 4rem; height: 4rem; border-radius: 50%; background: #e5e7eb; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 800; color: #6b7280; }
.store-name { font-size: 0.875rem; font-weight: 700; color: #111; text-align: center; }
.store-category { font-size: 0.5625rem; font-weight: 800; color: #6b7280; text-transform: uppercase; letter-spacing: 0.2em; border-top: 1px solid #d1d5db; width: 100%; text-align: center; padding-top: 1rem; }
.store-category--dim { color: #9ca3af; border-top-color: #f3f4f6; }

.catalog-section { display: flex; flex-direction: column; gap: 1.5rem; }
.catalog-head { border-bottom: 1px solid #e5e7eb; padding-bottom: 1rem; }
.catalog-subtitle { font-size: 1.125rem; color: #6b7280; font-weight: 500; }
.catalog-store { color: #1f2937; }

.search-bar { background: #fff; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; align-items: center; padding: 1rem 1.25rem; gap: 0.75rem; color: #9ca3af; }
.search-bar input { background: transparent; border: none; outline: none; font-size: 0.875rem; font-weight: 500; width: 100%; color: #1f2937; }
.search-bar input::placeholder { color: #9ca3af; }

.product-card { background: #fff; border-radius: 2rem; padding: 1.5rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; flex-direction: row; align-items: stretch; gap: 2rem; }
.product-img { width: 14rem; height: 12rem; border-radius: 1rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden; background: linear-gradient(135deg, #EAEAE8, #D5D5D1); }
.product-img-photo { width: 100%; height: 100%; object-fit: cover; }
.product-img-icon { width: 5rem; height: 5rem; opacity: 0.4; color: #9ca3af; }
.product-body { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 0.5rem 0; }
.product-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
.product-name { font-size: 1.25rem; font-weight: 900; color: #111; text-transform: uppercase; letter-spacing: 0.03em; }
.product-cat  { font-size: 0.75rem; font-weight: 700; color: #9ca3af; margin-top: 0.25rem; display: block; }
.product-price { font-size: 1.5rem; font-weight: 900; color: #111; line-height: 1; white-space: nowrap; }
.product-stock { margin-bottom: 1rem; }
.stock-label { font-size: 0.5625rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; display: block; margin-bottom: 0.625rem; }
.stock-sizes { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.size-badge { background: #F5F3EF; color: #1f2937; font-size: 0.625rem; font-weight: 800; padding: 0.375rem 0.875rem; border-radius: 9999px; border: 1px solid #e5e7eb; }

.pagination { display: flex; align-items: center; justify-content: flex-start; padding-top: 0.5rem; border-top: 1px solid #DFDACF; }
.pagination-info { font-size: 0.625rem; font-weight: 800; color: #6b7280; text-transform: uppercase; letter-spacing: 0.06em; }

.empty-catalog { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 4rem 2rem; gap: 0.75rem; text-align: center; }
.empty-title { font-size: 1rem; font-weight: 800; color: #374151; }
.empty-sub   { font-size: 0.8125rem; color: #9ca3af; font-weight: 500; }
</style>
