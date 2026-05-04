<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const API = 'http://localhost:1337/api'
const getToken = () => localStorage.getItem('jwt')
const authHeaders = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {})
})

const SIZES_BY_CATEGORY = {
  'Calçado':     [36, 37, 38, 39, 40, 41, 42, 43, 44, 45],
  'Vestuário':   ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  'Equipamento': [],
  'Nutrição':    []
}

const route = useRoute()
const storeSlug = route.params.storeId

const storeDocumentId = ref(null)
const storeInfo = ref(null)

const form = ref({ name: '', description: '', price: '', category: 'Calçado' })
const imageFile = ref(null)
const previewUrl = ref(null)
const isSubmitting = ref(false)
const myProducts = ref([])

const sizes = ref([])
const totalStock = ref(0)

function buildSizes(category) {
  return SIZES_BY_CATEGORY[category]?.map(s => ({ size: s, stock: 0 })) ?? []
}

watch(() => form.value.category, (cat) => {
  sizes.value = buildSizes(cat)
  totalStock.value = 0
}, { immediate: true })

const hasSizes = computed(() => sizes.value.length > 0)

const handleFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    imageFile.value = file
    previewUrl.value = URL.createObjectURL(file)
  }
}

const fetchStoreInfo = async () => {
  try {
    const res = await fetch(`${API}/stores?filters[slug][$eq]=${storeSlug}&populate[0]=logo`, {
      headers: authHeaders()
    })
    const json = await res.json()
    const data = json?.data?.[0]
    if (data) {
      storeInfo.value = data
      storeDocumentId.value = data.documentId
    }
  } catch(e) { console.error('Erro loja:', e) }
}

const fetchProducts = async () => {
  if (!storeDocumentId.value) return
  try {
    const res = await fetch(
      `${API}/products?filters[store][documentId][$eq]=${storeDocumentId.value}&populate[0]=image&populate[1]=variants`,
      { headers: authHeaders() }
    )
    const json = await res.json()
    if (json?.data) {
      myProducts.value = json.data.map(p => ({
        id: p.id,
        documentId: p.documentId,
        name: p.name,
        description: p.description || '',
        price: p.price,
        category: p.category,
        image: p.image?.url ? `http://localhost:1337${p.image.url}` : 'https://placehold.co/400x500/1a1614/ffffff?text=Produto',
        variants: p.variants || []
      }))
    }
  } catch (e) { console.error('Erro produtos:', e) }
}

onMounted(async () => {
  await fetchStoreInfo()
  await fetchProducts()
})

const clearForm = () => {
  form.value = { name: '', description: '', price: '', category: 'Calçado' }
  sizes.value = buildSizes('Calçado')
  totalStock.value = 0
  imageFile.value = null
  previewUrl.value = null
}

const submitForm = async () => {
  if (!form.value.name || !form.value.price) return alert('Preenche pelo menos nome e preço.')
  if (!storeDocumentId.value) return alert('Loja não encontrada.')

  isSubmitting.value = true
  try {
    let imageId = null
    if (imageFile.value) {
      const formData = new FormData()
      formData.append('files', imageFile.value)
      const uploadRes = await fetch(`${API}/upload`, {
        method: 'POST',
        headers: { ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}) },
        body: formData
      })
      const uploadJson = await uploadRes.json()
      if (!uploadRes.ok) throw new Error(uploadJson.error?.message || 'Erro no upload da imagem')
      imageId = uploadJson[0]?.id
    }

    const pPrice = typeof form.value.price === 'string'
      ? parseFloat(form.value.price.replace(',', '.'))
      : form.value.price

    const categorySlug = form.value.category.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

    const productRes = await fetch(`${API}/products`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        data: {
          name: form.value.name,
          description: form.value.description,
          price: pPrice,
          category: categorySlug,
          store: storeDocumentId.value,
          ...(imageId && { image: imageId })
        }
      })
    })
    const productJson = await productRes.json()
    if (!productRes.ok) throw new Error(productJson.error?.message || 'Erro ao criar produto')
    const newProductDocId = productJson.data.documentId

    if (hasSizes.value) {
      for (const s of sizes.value) {
        if (s.stock > 0) {
          const variantRes = await fetch(`${API}/product-variants`, {
            method: 'POST',
            headers: authHeaders(),
            body: JSON.stringify({ data: { product: newProductDocId, size: s.size.toString(), stock: s.stock } })
          })
          if (!variantRes.ok) {
            const varJson = await variantRes.json()
            throw new Error(varJson.error?.message || 'Erro ao criar variante')
          }
        }
      }
    } else {
      const variantRes = await fetch(`${API}/product-variants`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ data: { product: newProductDocId, size: null, stock: totalStock.value } })
      })
      if (!variantRes.ok) {
        const varJson = await variantRes.json()
        throw new Error(varJson.error?.message || 'Erro ao criar variante')
      }
    }

    alert('Produto adicionado com sucesso!')
    clearForm()
    await fetchProducts()
  } catch (error) {
    console.error('Submit Error:', error)
    alert(`Erro ao guardar o produto: ${error.message}`)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="partner-page">
    <div class="page-blobs" aria-hidden="true">
      <div class="blob b1"></div>
      <div class="blob b2"></div>
      <div class="blob b3"></div>
    </div>
    <div class="container">

      <!-- HEADER -->
      <header class="partner-header">
        <div class="ph-left">
          <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="ph-logo" />
        </div>
        <div class="ph-right">
          <h2 class="ph-store">{{ storeInfo?.name ? storeInfo.name.toUpperCase() : 'A CARREGAR...' }}</h2>
        </div>
      </header>

      <!-- TITLE AREA -->
      <div class="partner-title-area">
        <span class="badge-dark">PARTNER PORTAL</span>
        <h1 class="pt-title">Painel do Parceiro</h1>
        <p class="pt-subtitle">Gere o inventário da tua loja com precisão e elegância.</p>
      </div>

      <!-- MAIN CONTENT -->
      <div class="partner-grid">

        <!-- LEFT: ADD PRODUCT -->
        <div class="panel-card form-panel">
          <h3 class="panel-heading">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            ADICIONAR PRODUTO
          </h3>

          <div class="form-group">
            <label>NOME DO ARTIGO</label>
            <input type="text" v-model="form.name" placeholder="ex: Sapatilhas Running Pro X" />
          </div>

          <div class="form-group">
            <label>DESCRIÇÃO</label>
            <textarea v-model="form.description" rows="2" placeholder="Detalhes técnicos e benefícios..."></textarea>
          </div>

          <div class="form-row">
            <div class="form-group half">
              <label>PREÇO (€)</label>
              <input type="number" step="0.01" v-model="form.price" placeholder="00.00" />
            </div>
            <div class="form-group half">
              <label>CATEGORIA</label>
              <div class="custom-select">
                <select v-model="form.category">
                  <option>Calçado</option>
                  <option>Vestuário</option>
                  <option>Equipamento</option>
                  <option>Nutrição</option>
                </select>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </div>
            </div>
          </div>

          <div class="sizes-box" v-if="hasSizes">
            <label>STOCK POR TAMANHO</label>
            <div class="sizes-grid">
              <div class="size-item" v-for="(s, idx) in sizes" :key="idx">
                <span class="s-label">{{ s.size }}</span>
                <input type="number" min="0" v-model="s.stock" />
              </div>
            </div>
          </div>

          <div class="form-group" v-else>
            <label>STOCK TOTAL</label>
            <input type="number" min="0" v-model="totalStock" placeholder="0" />
          </div>

          <div class="form-group row-group">
            <div class="input-wrap">
              <label>IMAGEM DO PRODUTO</label>
              <input type="file" accept="image/*" @change="handleFileChange" style="padding: 0.5rem;" />
              <div v-if="previewUrl" style="margin-top: 1rem;">
                <img :src="previewUrl" alt="Preview" style="max-height: 80px; border-radius: 8px;" />
              </div>
            </div>
          </div>

          <div class="form-actions">
            <button class="btn-primary" @click="submitForm" :disabled="isSubmitting">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              {{ isSubmitting ? 'A GUARDAR...' : 'ADICIONAR PRODUTO' }}
            </button>
            <button class="btn-outline" @click="clearForm" :disabled="isSubmitting">LIMPAR</button>
          </div>
        </div>

        <!-- RIGHT: MY PRODUCTS -->
        <div class="products-panel">
          <div class="pp-header">
            <h3 class="panel-heading outline">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
              OS MEUS PRODUTOS
            </h3>
            <div class="search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Procurar stock..." />
            </div>
          </div>

          <div class="products-list">
            <div class="product-card" v-for="p in myProducts" :key="p.id">
              <div class="pc-image">
                <span class="pc-cat">{{ p.category }}</span>
                <img :src="p.image" :alt="p.name" />
              </div>
              <div class="pc-content">
                <div class="pc-header">
                  <div>
                    <h4 class="pc-name">{{ p.name }}</h4>
                    <p class="pc-desc">{{ p.description }}</p>
                  </div>
                  <div class="pc-price">€{{ p.price }}</div>
                </div>

                <div class="pc-stock-area">
                  <label>STOCK {{ p.variants && p.variants.length > 0 ? 'POR TAMANHO' : 'TOTAL' }}</label>

                  <div class="pc-sizes" v-if="p.variants && p.variants.length > 0">
                    <span class="pc-sz" v-for="(v, i) in p.variants" :key="v.id || i">
                      <strong>{{ v.size }}:</strong> {{ v.stock }}
                    </span>
                  </div>

                  <div class="pc-total-stock" v-else>
                    <span class="dot"></span> Sem variantes
                  </div>
                </div>

                <div class="pc-actions">
                  <button class="pc-btn edit">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    EDITAR
                  </button>
                  <button class="pc-btn delete">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                    APAGAR
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.partner-page {
  background-color: var(--color-background);
  background-image: radial-gradient(rgba(26,22,20,0.04) 1px, transparent 1px);
  background-size: 26px 26px;
  min-height: 100vh;
  padding-bottom: 5rem;
  position: relative;
  overflow: hidden;
}

/* Blobs */
.page-blobs { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
.blob { position: absolute; border-radius: 50%; filter: blur(90px); animation: blob-float 11s ease-in-out infinite; }
.b1 { width: 700px; height: 700px; background: radial-gradient(circle, #e0c890, transparent 70%); opacity: 0.4; top: -100px; left: -200px; animation-duration: 13s; }
.b2 { width: 600px; height: 600px; background: radial-gradient(circle, #90b8d8, transparent 70%); opacity: 0.3; top: 40%; right: -180px; animation-duration: 10s; animation-delay: -5s; }
.b3 { width: 500px; height: 500px; background: radial-gradient(circle, #b0d4a8, transparent 70%); opacity: 0.25; bottom: 0; left: 30%; animation-duration: 15s; animation-delay: -8s; }
@keyframes blob-float {
  0%, 100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(24px,-18px) scale(1.04); }
  66% { transform: translate(-16px,12px) scale(0.96); }
}

.container { position: relative; z-index: 1; }

/* Header */
.partner-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 2rem;
  background: rgba(255,255,255,0.45);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.85);
  box-shadow: 0 4px 24px rgba(26,22,20,0.06), inset 0 1px 0 rgba(255,255,255,1);
  border-radius: 100px;
  margin-top: 1.5rem;
  margin-bottom: 3rem;
  position: relative;
  overflow: hidden;
}
.partner-header::before {
  content: '';
  position: absolute;
  width: 300px; height: 300px;
  background: radial-gradient(circle, #e8c870 0%, #c47820 50%, transparent 70%);
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.22;
  top: 50%; left: 20%;
  transform: translate(-50%, -50%);
  animation: ph-orb-a 8s ease-in-out infinite;
  pointer-events: none;
}
.partner-header::after {
  content: '';
  position: absolute;
  width: 260px; height: 260px;
  background: radial-gradient(circle, #7ab0d8 0%, #2060a0 50%, transparent 70%);
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.18;
  top: 50%; left: 70%;
  transform: translate(-50%, -50%);
  animation: ph-orb-b 10s ease-in-out infinite;
  animation-delay: -4s;
  pointer-events: none;
}
@keyframes ph-orb-a {
  0%, 100% { left: 15%; top: 30%; transform: scale(1); }
  40%  { left: 45%; top: 70%; transform: scale(1.3); }
  70%  { left: 25%; top: 60%; transform: scale(0.8); }
}
@keyframes ph-orb-b {
  0%, 100% { left: 75%; top: 50%; transform: scale(1); }
  35%  { left: 55%; top: 20%; transform: scale(0.85); }
  70%  { left: 85%; top: 70%; transform: scale(1.2); }
}
.ph-logo { height: 28px; width: auto; filter: contrast(1.2); position: relative; z-index: 1; }
.ph-store { font-size: 1.1rem; font-weight: 900; letter-spacing: 1px; color: #1a1614; margin: 0; position: relative; z-index: 1; }

/* Title Area */
.partner-title-area { margin-bottom: 3rem; }
.badge-dark {
  display: inline-block; background: #1a1614; color: #fff;
  font-size: 0.6rem; font-weight: 800; letter-spacing: 2px;
  padding: 0.4rem 1rem; border-radius: 100px; margin-bottom: 1rem;
}
.pt-title {
  font-size: clamp(2.5rem, 6vw, 4rem); font-weight: 900; color: #2d1a10;
  letter-spacing: -0.04em; line-height: 1; margin-bottom: 0.5rem;
}
.pt-subtitle { font-size: 1.05rem; font-weight: 500; color: rgba(45,26,16,0.6); }

/* Grid Layout */
.partner-grid {
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 2.5rem;
  align-items: start;
}

/* Left Panel */
.panel-card {
  background: rgba(255,255,255,0.55);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border: 1px solid rgba(255,255,255,0.85);
  box-shadow: 0 8px 32px rgba(26,22,20,0.07), inset 0 1px 0 rgba(255,255,255,1);
  border-radius: 28px;
  padding: 2.5rem;
}
.panel-heading {
  display: flex; align-items: center; gap: 0.75rem;
  font-size: 1.1rem; font-weight: 900; letter-spacing: 0.5px;
  color: #2d1a10; margin-bottom: 2rem;
}
.panel-heading.outline { margin-bottom: 0; }

/* Forms */
.form-group { margin-bottom: 1.5rem; }
.form-group label {
  display: block; font-size: 0.55rem; font-weight: 800; letter-spacing: 1.5px;
  color: rgba(45,26,16,0.5); margin-bottom: 0.5rem; text-transform: uppercase;
}
input[type="text"], input[type="number"], textarea, select {
  width: 100%;
  background: rgba(255,255,255,0.7);
  border: 1px solid rgba(255,255,255,0.9);
  border-radius: 12px;
  padding: 1rem 1.25rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem; font-weight: 500; color: #1a1614;
  outline: none; transition: background 0.2s, border-color 0.2s;
  backdrop-filter: blur(8px);
}
input:focus, textarea:focus, select:focus {
  background: rgba(255,255,255,0.9);
  border-color: rgba(26,22,20,0.2);
}
textarea { resize: vertical; min-height: 80px; }

.form-row { display: flex; gap: 1rem; }
.form-group.half { flex: 1; }

.custom-select { position: relative; }
.custom-select select { appearance: none; padding-right: 2.5rem; cursor: pointer; }
.custom-select svg {
  position: absolute; right: 1rem; top: 50%; transform: translateY(-50%);
  color: #1a1614; opacity: 0.4; pointer-events: none;
}

/* Sizes */
.sizes-box {
  background: rgba(26,22,20,0.04); padding: 1.25rem; border-radius: 16px; margin-bottom: 1.5rem;
}
.sizes-box label {
  display: block; font-size: 0.55rem; font-weight: 800; letter-spacing: 1.5px;
  color: rgba(45,26,16,0.5); margin-bottom: 1rem;
}
.sizes-grid { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.size-item {
  display: flex; align-items: center; background: rgba(255,255,255,0.8);
  border-radius: 100px; padding: 0.2rem 0.2rem 0.2rem 1rem;
}
.s-label { font-size: 0.75rem; font-weight: 800; color: #1a1614; margin-right: 0.5rem; }
.size-item input {
  width: 44px; padding: 0.5rem 0; text-align: center; font-size: 0.85rem;
  background: transparent; border-radius: 100px;
}

.row-group { display: flex; align-items: flex-end; gap: 1rem; }
.input-wrap { flex: 1; }

/* Actions */
.form-actions { display: flex; gap: 1rem; margin-top: 2.5rem; }
.btn-primary {
  flex: 1; background: #2d1a10; color: #fff; border: none;
  padding: 1rem; border-radius: 100px; font-size: 0.75rem; font-weight: 800;
  letter-spacing: 0.5px; display: flex; justify-content: center; align-items: center; gap: 0.5rem;
  cursor: pointer; transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
}
.btn-primary:hover:not(:disabled) {
  background: #1a1614;
  transform: translateY(-1px);
  box-shadow: 0 8px 24px rgba(26,22,20,0.3);
}
.btn-outline {
  background: transparent; border: 1.5px solid rgba(45,26,16,0.3); color: #2d1a10;
  padding: 1rem 1.5rem; border-radius: 100px; font-size: 0.7rem; font-weight: 800;
  letter-spacing: 0.5px; cursor: pointer; transition: 0.2s;
}
.btn-outline:hover { background: #2d1a10; color: #fff; border-color: #2d1a10; }

/* Right Panel */
.pp-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
.search-box {
  background: rgba(255,255,255,0.55);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.85);
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.6rem 1rem; border-radius: 100px;
}
.search-box svg { color: rgba(45,26,16,0.4); }
.search-box input {
  background: transparent; border: none; padding: 0; font-size: 0.8rem; font-weight: 500;
  color: #1a1614; width: 140px; outline: none;
}

.products-list { display: flex; flex-direction: column; gap: 1.25rem; }

.product-card {
  background: rgba(255,255,255,0.52);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255,255,255,0.85);
  box-shadow: 0 4px 24px rgba(26,22,20,0.06), inset 0 1px 0 rgba(255,255,255,1);
  border-radius: 24px;
  display: flex;
  overflow: hidden;
  padding-right: 2rem;
  height: 250px;
}

.pc-image {
  width: 250px;
  height: 250px;
  flex-shrink: 0;
  position: relative;
  background: #e8e3dc;
  overflow: hidden;
  border-radius: 0 16px 16px 0;
}
.pc-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.pc-cat {
  position: absolute; top: 0.75rem; left: 0.75rem;
  background: rgba(255,255,255,0.75);
  backdrop-filter: blur(8px);
  font-size: 0.5rem; font-weight: 800; letter-spacing: 1px; color: #1a1614;
  padding: 0.3rem 0.6rem; border-radius: 100px;
  z-index: 2;
}

.pc-content { flex: 1; padding: 1.75rem 0 1.75rem 2.25rem; display: flex; flex-direction: column; }
.pc-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; }
.pc-name {
  font-size: 1.05rem; font-weight: 900; letter-spacing: 0.3px; margin-bottom: 0.2rem;
  background: linear-gradient(135deg, #1a1614 0%, #4a2e18 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.pc-desc { font-size: 0.75rem; color: rgba(45,26,16,0.5); font-weight: 500; }
.pc-price {
  font-size: 1.35rem; font-weight: 900; letter-spacing: -0.5px;
  background: linear-gradient(135deg, #1a1614 0%, #5a3820 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  white-space: nowrap;
}

.pc-stock-area { margin-bottom: 1.75rem; }
.pc-stock-area label {
  display: block; font-size: 0.5rem; font-weight: 800; letter-spacing: 1.5px;
  color: rgba(45,26,16,0.4); margin-bottom: 0.75rem;
}
.pc-sizes { display: flex; gap: 0.4rem; flex-wrap: wrap; }
.pc-sz {
  font-size: 0.65rem;
  background: rgba(255,255,255,0.7);
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255,255,255,0.9);
  padding: 0.35rem 0.75rem; border-radius: 100px;
  font-weight: 600; color: #1a1614;
}
.pc-sz strong { font-weight: 800; opacity: 0.6; margin-right: 2px; }

.pc-total-stock { font-size: 0.8rem; font-weight: 700; display: flex; align-items: center; gap: 0.5rem; }
.dot { width: 8px; height: 8px; background: #22c55e; border-radius: 50%; }

.pc-actions { display: flex; justify-content: flex-end; gap: 1rem; margin-top: auto; }
.pc-btn {
  display: flex; align-items: center; gap: 0.4rem; font-size: 0.6rem; font-weight: 800;
  letter-spacing: 1px; padding: 0.5rem 1rem; border-radius: 100px; cursor: pointer; transition: 0.2s;
}
.pc-btn.edit { background: transparent; border: 1.5px solid rgba(26,22,20,0.2); color: #1a1614; }
.pc-btn.edit:hover { background: #1a1614; color: #fff; border-color: #1a1614; }
.pc-btn.delete { background: transparent; border: none; color: #dc2626; padding-right: 0; }
.pc-btn.delete:hover { opacity: 0.7; }

/* Responsive */
@media (max-width: 1100px) {
  .partner-grid { grid-template-columns: 1fr; }
  .form-panel { max-width: 600px; margin: 0 auto; }
  .products-panel { margin-top: 2rem; }
}
@media (max-width: 768px) {
  .product-card { flex-direction: column; padding-right: 0; padding-bottom: 1.5rem; }
  .pc-image { width: 100%; height: 220px; }
  .pc-content { padding: 1.5rem; }
  .pc-actions { justify-content: flex-start; margin-top: 1.5rem; }
}
</style>
