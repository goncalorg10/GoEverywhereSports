<template>
  <div class="exchange-view">

    <header class="detail-header">
      <button @click="router.push(`/confirm-delivery/${route.query.order}`)" class="btn-back">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <h1 class="header-title">TROCA DE TAMANHO</h1>
      <button @click="router.push('/deliveries')" class="btn-home">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      </button>
    </header>

    <div v-if="loading" class="loading-wrap">
      <div class="spinner"></div>
    </div>

    <template v-else-if="items.length">
      <div class="items-container">
        <div v-for="item in items" :key="item.id" class="item-section">

          <!-- Dark product hero card -->
          <div class="product-hero">
            <div class="product-hero-left">
              <span class="product-badge">ARTIGO</span>
              <h2 class="product-hero-name">{{ item.productName }}</h2>
              <div class="size-current-row">
                <span class="size-current-label">TAMANHO ATUAL</span>
                <span v-if="item.currentSize" class="size-current-tag">{{ item.currentSize }}</span>
                <span v-else class="size-current-tag size-current-tag--none">sem tamanho</span>
              </div>
            </div>
            <div class="product-hero-img-wrap">
              <img v-if="item.imageUrl" :src="item.imageUrl" :alt="item.productName" class="product-hero-img" />
              <div v-else class="product-hero-img-fallback">
                <svg width="36" height="36" fill="none" stroke="rgba(234,207,168,0.35)" stroke-width="1.5" viewBox="2 1.5 20 20" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- No size warning -->
          <div v-if="item.isSizeless" class="notice-no-size">
            <div class="notice-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#92400E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <circle cx="12" cy="16" r="0.5" fill="#92400E"/>
              </svg>
            </div>
            <p class="notice-text">Não é possível selecionar outro tamanho para este produto.</p>
          </div>

          <!-- Size selector -->
          <template v-else>
            <p class="sizes-heading">SELECIONAR NOVO TAMANHO</p>
            <div class="sizes-grid">
              <button
                v-for="v in item.variants"
                :key="v.documentId"
                class="size-btn"
                :class="{
                  'size-btn--selected': item.selectedVariantId === v.documentId,
                  'size-btn--current': v.documentId === item.variantDocumentId,
                  'size-btn--oos': v.stock === 0
                }"
                :disabled="v.stock === 0 || v.documentId === item.variantDocumentId"
                @click="v.stock > 0 && v.documentId !== item.variantDocumentId && (item.selectedVariantId = v.documentId)"
              >
                <span class="size-btn-val">{{ v.size }}</span>
                <span v-if="v.documentId === item.variantDocumentId" class="size-btn-sub">atual</span>
                <span v-else-if="v.stock === 0" class="size-btn-sub">esgotado</span>
              </button>
            </div>
          </template>

        </div>
      </div>

      <p v-if="error" class="error-msg">{{ error }}</p>

      <div class="action-wrap">
        <button class="btn-confirm" :disabled="!canSubmit || submitting" @click="handleConfirm">
          {{ submitting ? 'A criar troca…' : 'Confirmar Troca' }}
          <svg v-if="!submitting" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
          </svg>
        </button>
      </div>
    </template>

    <div v-else-if="!loading" class="empty-state">
      <p>Nenhum artigo encontrado na encomenda.</p>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { orderService, productService, mediaUrl } from '../services/api'

const route  = useRoute()
const router = useRouter()

const loading    = ref(true)
const submitting = ref(false)
const error      = ref('')
const order      = ref(null)
const items      = ref([])

onMounted(async () => {
  const orderId = route.query.order
  if (!orderId) { router.push('/deliveries'); return }

  try {
    const res = await orderService.getOne(orderId)
    order.value = res.data ?? res ?? null
    if (!order.value) { router.push('/deliveries'); return }

    const orderItems = order.value.items ?? []
    const loaded = await Promise.all(orderItems.map(async (oi) => {
      const productDocumentId = oi.product?.documentId
      let variants = []
      let imageUrl = null

      if (productDocumentId) {
        const [productRes, vRes] = await Promise.all([
          productService.getOne(productDocumentId).catch(() => null),
          productService.getVariants(productDocumentId).catch(() => ({ data: [] }))
        ])

        // extract image
        if (productRes) {
          const pd = productRes.data ?? productRes
          const fmt = pd?.image?.formats
          const raw = fmt?.small?.url ?? fmt?.thumbnail?.url ?? pd?.image?.url ?? null
          imageUrl = raw ? mediaUrl(raw) : null
        }

        // extract variants
        const rawVariants = vRes?.data ?? []
        variants = rawVariants.filter(v => v.stock > 0 || v.documentId === oi.variant?.documentId)
      }

      const isSizeless = !oi.variant?.size && !variants.some(v => v.size)

      return {
        id: oi.documentId ?? Math.random(),
        productName: oi.product?.name ?? '—',
        productDocumentId,
        variantDocumentId: oi.variant?.documentId ?? null,
        currentSize: oi.variant?.size ?? null,
        unitPrice: oi.unitPrice ?? 0,
        quantity: oi.quantity ?? 1,
        selectedVariantId: oi.variant?.documentId ?? null,
        imageUrl,
        isSizeless,
        variants
      }
    }))
    items.value = loaded
  } catch (e) {
    error.value = 'Erro ao carregar encomenda.'
    console.error(e)
  } finally {
    loading.value = false
  }
})

const canSubmit = computed(() => {
  const sizeable = items.value.filter(i => !i.isSizeless)
  return sizeable.length > 0 &&
    sizeable.every(i => i.selectedVariantId && i.selectedVariantId !== i.variantDocumentId)
})

async function calcCourierToStore(courierLat, courierLng, storeLat, storeLng) {
  try {
    const url  = `https://router.project-osrm.org/route/v1/driving/${courierLng},${courierLat};${storeLng},${storeLat}?overview=false`
    const data = await fetch(url).then(r => r.json())
    const leg  = data.routes?.[0]
    if (!leg) return null
    return {
      distanceKm: parseFloat((leg.distance / 1000).toFixed(1)),
      durationMin: Math.round(leg.duration / 60)
    }
  } catch {
    return null
  }
}

async function handleConfirm() {
  if (!canSubmit.value || submitting.value) return
  submitting.value = true
  error.value = ''
  try {
    const origDistanceKm  = order.value?.distanceKm  ?? 0
    const origDistanceMin = order.value?.distanceMin  ?? 0

    let routeData = {
      distanceKm:      origDistanceKm,
      distanceMin:     origDistanceMin,
      totalDistanceKm: origDistanceKm,
      etaMinutes:      origDistanceMin + 2
    }
    try {
      const profile = JSON.parse(localStorage.getItem('pwa_courier_profile') || '{}')
      const cLat = parseFloat(profile.latitude), cLng = parseFloat(profile.longitude)
      const sLat = parseFloat(order.value?.store?.latitude), sLng = parseFloat(order.value?.store?.longitude)
      if (cLat && cLng && sLat && sLng) {
        const leg = await calcCourierToStore(cLat, cLng, sLat, sLng)
        if (leg) {
          routeData.totalDistanceKm = parseFloat((leg.distanceKm + origDistanceKm).toFixed(1))
          routeData.etaMinutes      = leg.durationMin + 2 + origDistanceMin
        }
      }
    } catch {}

    const exchangeItems = items.value
      .filter(i => !i.isSizeless)
      .map(i => ({
        productDocumentId: i.productDocumentId,
        variantDocumentId: i.selectedVariantId,
        quantity: i.quantity,
        unitPrice: i.unitPrice
      }))

    const res = await orderService.createExchange(route.query.order, exchangeItems, routeData)
    const newOrderId = (res.data ?? res)?.documentId
    router.push(`/exchange-success?newOrder=${newOrderId}`)
  } catch (e) {
    error.value = 'Erro ao criar troca. Tenta novamente.'
    console.error(e)
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.exchange-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background-color: var(--cor-fundo);
  padding-bottom: 120px;
}

/* ── Header ── */
.detail-header {
  position: sticky;
  top: 0;
  background-color: var(--cor-fundo);
  padding: 52px 24px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 50;
}

.btn-back, .btn-home {
  width: 44px; height: 44px; padding: 0;
  background: #fff; border: none; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.header-title {
  font-size: 15px; font-weight: 800;
  color: var(--cor-texto-principal); letter-spacing: 0.5px;
}

/* ── Loading ── */
.loading-wrap {
  flex: 1; display: flex; align-items: center; justify-content: center; padding: 60px 0;
}

.spinner {
  width: 36px; height: 36px; border: 3px solid #E0DDD6;
  border-top-color: #2C1A0E; border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

/* ── Item sections ── */
.items-container {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 4px 20px 0;
}

.item-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* ── Product hero card ── */
.product-hero {
  background: #2C1A0E;
  border-radius: 20px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.product-hero-left {
  flex: 1;
  min-width: 0;
}

.product-badge {
  display: inline-block;
  font-size: 9px; font-weight: 800; letter-spacing: 1px;
  color: rgba(234,207,168,0.5);
  margin-bottom: 6px;
}

.product-hero-name {
  font-size: 18px; font-weight: 800; line-height: 1.2;
  color: #EACFA8;
  margin-bottom: 12px;
  word-break: break-word;
}

.size-current-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.size-current-label {
  font-size: 9px; font-weight: 700; letter-spacing: 0.8px;
  color: rgba(234,207,168,0.45);
}

.size-current-tag {
  background: rgba(234,207,168,0.12);
  border: 1px solid rgba(234,207,168,0.2);
  color: #EACFA8;
  font-size: 12px; font-weight: 800;
  padding: 3px 10px;
  border-radius: 20px;
}

.size-current-tag--none {
  color: rgba(234,207,168,0.4);
  border-color: rgba(234,207,168,0.1);
  font-size: 10px;
}

.product-hero-img-wrap {
  width: 96px; height: 96px;
  border-radius: 14px;
  overflow: hidden;
  flex-shrink: 0;
  background: rgba(234,207,168,0.06);
  border: 1px solid rgba(234,207,168,0.1);
}

.product-hero-img {
  width: 100%; height: 100%;
  object-fit: cover;
}

.product-hero-img-fallback {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
}

/* ── No size notice ── */
.notice-no-size {
  background: #FFFBEB;
  border: 1px solid #FDE68A;
  border-radius: 14px;
  padding: 14px 16px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.notice-icon {
  flex-shrink: 0;
  margin-top: 1px;
}

.notice-text {
  font-size: 13px; font-weight: 600;
  color: #92400E;
  line-height: 1.4;
}

/* ── Sizes ── */
.sizes-heading {
  font-size: 10px; font-weight: 800; letter-spacing: 0.8px;
  color: var(--cor-texto-secundario);
  padding: 0 2px;
}

.sizes-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.size-btn {
  background: #fff;
  border: 2px solid transparent;
  border-radius: 14px;
  padding: 14px 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.15s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  font-family: inherit;
}

.size-btn-val {
  font-size: 15px; font-weight: 800;
  color: var(--cor-texto-principal);
}

.size-btn-sub {
  font-size: 8px; font-weight: 700; letter-spacing: 0.4px;
  text-transform: uppercase;
  color: #9B8B7A;
}

.size-btn--selected {
  background: #2C1A0E;
  border-color: #2C1A0E;
  transform: scale(0.96);
  box-shadow: 0 4px 12px rgba(44,26,14,0.25);
}

.size-btn--selected .size-btn-val { color: #EACFA8; }
.size-btn--selected .size-btn-sub { color: rgba(234,207,168,0.55); }

.size-btn--current {
  background: #F5F2EE;
  cursor: default;
  opacity: 0.7;
}

.size-btn--current .size-btn-sub { color: #6B4226; }

.size-btn--oos {
  opacity: 0.35;
  cursor: not-allowed;
}

/* ── Action area ── */
.action-wrap {
  padding: 24px 20px 0;
}

.btn-confirm {
  width: 100%;
  background: #2C1A0E;
  color: #EACFA8;
  border: none;
  border-radius: 50px;
  padding: 18px 24px;
  font-size: 15px; font-weight: 800;
  cursor: pointer;
  transition: background 0.2s;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-confirm:hover:not(:disabled) { background: #1a0f08; }
.btn-confirm:disabled { opacity: 0.4; cursor: not-allowed; }

/* ── States ── */
.error-msg {
  font-size: 13px; color: #B91C1C;
  text-align: center; font-weight: 600;
  padding: 0 20px;
}

.empty-state {
  flex: 1; display: flex; align-items: center; justify-content: center;
  padding: 60px 24px;
  font-size: 14px; font-weight: 600;
  color: var(--cor-texto-secundario);
  text-align: center;
}
</style>
