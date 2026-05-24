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
        <span class="badge-count">{{ stores.length }} ativo{{ stores.length !== 1 ? 's' : '' }}</span>
      </div>

      <div v-if="loadingStores" class="loading-row">A carregar lojas…</div>

      <div v-else class="stores-wrap">
        <button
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
          <span v-if="s.category" class="store-cat-chip">{{ s.category }}</span>
        </button>
      </div>
    </section>

    <!-- Catálogo -->
    <section v-if="selectedStore" class="catalog-section">

      <!-- Catalog header -->
      <div class="catalog-head">
        <div class="catalog-head-left">
          <div class="catalog-logo-wrap">
            <img v-if="selectedStore.logo?.url" :src="imgUrl(selectedStore.logo.url)" :alt="selectedStore.name" class="catalog-logo" />
            <span v-else class="catalog-initial">{{ selectedStore.name?.[0] }}</span>
          </div>
          <div class="catalog-info">
            <h2 class="catalog-name">{{ selectedStore.name }}</h2>
            <span class="catalog-cat">{{ selectedStore.category ?? '' }}</span>
          </div>
        </div>
        <div class="catalog-stat-box">
          <span class="catalog-stat-value">{{ products.length }}</span>
          <span class="catalog-stat-label">Produtos</span>
        </div>
      </div>

      <!-- Search -->
      <div class="search-bar">
        <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <input v-model="search" type="text" placeholder="Pesquisar produto…" />
        <button v-if="search" class="search-clear" @click="search = ''">
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <!-- Loading -->
      <div v-if="loadingProducts" class="loading-row">A carregar produtos…</div>

      <!-- Sem produtos -->
      <div v-else-if="filteredProducts.length === 0" class="empty-catalog">
        <div class="empty-icon-wrap">
          <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
        </div>
        <p class="empty-title">Sem produtos registados</p>
        <p class="empty-sub">O catálogo da {{ selectedStore.name }} ainda não foi configurado.</p>
      </div>

      <!-- Grid de produtos -->
      <template v-else>
        <div class="products-grid">
          <div v-for="p in filteredProducts" :key="p.documentId" class="product-card">
            <div class="product-img">
              <img v-if="p.image?.url" :src="imgUrl(p.image.url)" :alt="p.name" class="product-img-photo" />
              <svg v-else class="product-img-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
              </svg>
            </div>
            <div class="product-body">
              <div class="product-header">
                <h3 class="product-name">{{ p.name }}</h3>
                <span class="product-price">€{{ Number(p.price ?? 0).toFixed(2) }}</span>
              </div>
              <span class="product-cat">{{ p.category ?? '—' }}</span>
              <div v-if="p.variants?.length" class="product-stock">
                <span class="stock-label">Stock por tamanho</span>
                <div class="stock-sizes">
                  <span
                    v-for="v in p.variants" :key="v.id"
                    class="size-badge"
                    :class="v.stock === 0 ? 'size-badge--out' : v.stock < 5 ? 'size-badge--low' : 'size-badge--ok'"
                  >
                    <span class="sz">{{ v.size }}</span>
                    <span class="sz-count">{{ v.stock }}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="results-footer">
          <span class="results-count">{{ filteredProducts.length }} produto{{ filteredProducts.length !== 1 ? 's' : '' }}</span>
        </div>
      </template>
    </section>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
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
/* ── Layout ────────────────────────────────────────────── */
.parceiros { display: flex; flex-direction: column; gap: 2.5rem; padding-bottom: 3rem; }

/* ── Page header ───────────────────────────────────────── */
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }

/* ── Section title row ─────────────────────────────────── */
.section-title { font-size: 1.5rem; font-weight: 700; color: #111; }
.section-head  { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
.badge-count   { font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; background: #F5F3EF; color: #9B7250; padding: 0.3rem 0.75rem; border-radius: 9999px; border: 1px solid #E8DDD0; }

/* ── Loading ───────────────────────────────────────────── */
.loading-row { padding: 2rem; text-align: center; color: #9ca3af; font-size: 0.875rem; font-weight: 600; }

/* ── Store cards row ───────────────────────────────────── */
.stores-wrap {
  display: flex;
  gap: 1rem;
  padding: 0.25rem 0.25rem 0.5rem;
}

.store-card {
  flex: 1;
  background: #fff;
  border-radius: 1.5rem;
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  border: 2px solid #f3f4f6;
  transition: border-color 0.15s, background 0.15s, box-shadow 0.15s;
  text-align: center;
}
.store-card:hover:not(.store-card--selected) {
  border-color: #E8DDD0;
  background: #FDFCFB;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}
.store-card--selected {
  background: #F8F4EF;
  border-color: #9B7250;
  box-shadow: 0 4px 12px rgba(155,114,80,0.15);
}

.store-logo-wrap {
  width: 7rem;
  height: 7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f9fafb;
  border-radius: 1rem;
  overflow: hidden;
}
.store-card--selected .store-logo-wrap { background: #fff; }
.store-logo   { width: 100%; height: 100%; object-fit: contain; padding: 0.25rem; }
.store-initial {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  font-weight: 900;
  color: #9B7250;
  background: #F5F3EF;
}

.store-name  { font-size: 0.8125rem; font-weight: 700; color: #111; line-height: 1.3; }
.store-cat-chip {
  font-size: 0.5625rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #9ca3af;
  background: #f3f4f6;
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
}
.store-card--selected .store-cat-chip {
  color: #9B7250;
  background: #EDE5DA;
}

/* ── Catalog header ────────────────────────────────────── */
.catalog-section { display: flex; flex-direction: column; gap: 1.5rem; }

.catalog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-radius: 1.5rem;
  padding: 1.5rem 2rem;
  border: 1px solid #f3f4f6;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}
.catalog-head-left { display: flex; align-items: center; gap: 1.25rem; }

.catalog-logo-wrap {
  width: 4rem;
  height: 4rem;
  border-radius: 0.875rem;
  background: #F5F3EF;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  border: 1px solid #E8DDD0;
}
.catalog-logo    { width: 100%; height: 100%; object-fit: contain; padding: 0.2rem; }
.catalog-initial { font-size: 1.5rem; font-weight: 900; color: #9B7250; }

.catalog-info { display: flex; flex-direction: column; gap: 0.2rem; }
.catalog-name { font-size: 1.375rem; font-weight: 800; color: #111; line-height: 1.2; }
.catalog-cat  { font-size: 0.75rem; font-weight: 600; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.08em; }

.catalog-stat-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #F8F4EF;
  border-radius: 1rem;
  padding: 0.75rem 1.5rem;
  border: 1px solid #E8DDD0;
}
.catalog-stat-value { font-size: 1.75rem; font-weight: 900; color: #9B7250; line-height: 1; }
.catalog-stat-label { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #B89878; margin-top: 0.2rem; }

/* ── Search bar ────────────────────────────────────────── */
.search-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: #fff;
  border: 1.5px solid #e5e7eb;
  border-radius: 0.875rem;
  padding: 0.875rem 1.25rem;
  color: #9ca3af;
  transition: border-color 0.15s;
}
.search-bar:focus-within { border-color: #9B7250; }
.search-bar input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-size: 0.875rem;
  font-weight: 500;
  color: #1f2937;
}
.search-bar input::placeholder { color: #9ca3af; }
.search-clear {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f3f4f6;
  border: none;
  border-radius: 9999px;
  width: 1.375rem;
  height: 1.375rem;
  cursor: pointer;
  color: #6b7280;
  transition: background 0.15s;
  padding: 0;
}
.search-clear:hover { background: #e5e7eb; }

/* ── Products grid ─────────────────────────────────────── */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));
  gap: 1rem;
}

.product-card {
  background: #fff;
  border-radius: 1.5rem;
  border: 1px solid #f3f4f6;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.875rem;
  transition: box-shadow 0.15s;
}
.product-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); }

.product-img {
  width: 9rem;
  height: 9rem;
  flex-shrink: 0;
  border-radius: 1rem;
  overflow: hidden;
  background: linear-gradient(135deg, #EAEAE8, #D5D5D1);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.product-img-photo { width: 100%; height: 100%; object-fit: cover; }
.product-img-icon  { width: 3rem; height: 3rem; opacity: 0.3; color: #9ca3af; }

.product-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.product-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}
.product-name  { font-size: 1rem; font-weight: 800; color: #111; text-transform: uppercase; letter-spacing: 0.02em; line-height: 1.3; }
.product-price { font-size: 1.25rem; font-weight: 900; color: #111; white-space: nowrap; flex-shrink: 0; }
.product-cat   { font-size: 0.6875rem; font-weight: 700; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.08em; }

.product-stock { margin-top: auto; padding-top: 0.75rem; }
.stock-label   { font-size: 0.5625rem; font-weight: 800; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.1em; display: block; margin-bottom: 0.5rem; }
.stock-sizes   { display: flex; flex-wrap: wrap; gap: 0.375rem; }

.size-badge {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.6rem;
  border-radius: 9999px;
  font-size: 0.625rem;
  font-weight: 800;
  border: 1px solid transparent;
}
.size-badge--ok  { background: #F0FDF4; color: #166534; border-color: #BBF7D0; }
.size-badge--low { background: #FFFBEB; color: #92400E; border-color: #FDE68A; }
.size-badge--out { background: #FEF2F2; color: #991B1B; border-color: #FECACA; }

.sz       { opacity: 0.7; }
.sz-count { font-weight: 900; }

/* ── Empty state ───────────────────────────────────────── */
.empty-catalog {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  gap: 0.75rem;
  text-align: center;
}
.empty-icon-wrap {
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  background: #f9fafb;
  border: 1px solid #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #d1d5db;
  margin-bottom: 0.5rem;
}
.empty-title { font-size: 1rem; font-weight: 800; color: #374151; }
.empty-sub   { font-size: 0.8125rem; color: #9ca3af; font-weight: 500; }

/* ── Results footer ────────────────────────────────────── */
.results-footer {
  display: flex;
  align-items: center;
}
.results-count { font-size: 0.625rem; font-weight: 800; color: #6b7280; text-transform: uppercase; letter-spacing: 0.06em; }
</style>
