<template>
  <div class="exchange-size-view">
    <header class="detail-header">
      <button @click="router.push('/deliveries')" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <h1 class="header-title">Trocar Tamanho</h1>
      <div class="header-right-spacer"></div>
    </header>

    <main class="main-content">
      <div v-if="loading" class="state-msg">A carregar artigos…</div>

      <template v-else-if="items.length">
        <div v-for="item in items" :key="item.id" class="item-block">
          <!-- Card do produto -->
          <div class="product-card">
            <div class="product-info">
              <span class="label-small">ARTIGO</span>
              <h2 class="product-name">{{ item.productName }}</h2>
              <p class="current-size-text">Tamanho atual: <strong>{{ item.currentSize ?? '—' }}</strong></p>
            </div>
            <div class="product-image-wrapper">
              <div class="image-placeholder"></div>
            </div>
          </div>

          <!-- Grelha de tamanhos -->
          <h3 class="section-title">Selecionar novo tamanho</h3>
          <div v-if="item.variants.length" class="sizes-grid">
            <div
              v-for="v in item.variants"
              :key="v.documentId"
              class="size-item"
              :class="{
                selected: item.selectedVariantId === v.documentId,
                'out-of-stock': v.stock === 0
              }"
              @click="v.stock > 0 && (item.selectedVariantId = v.documentId)"
            >
              {{ v.size }}
              <span v-if="v.stock === 0" class="sold-out-label">Esgotado</span>
            </div>
          </div>
          <p v-else class="state-msg state-msg--small">Sem outros tamanhos disponíveis.</p>
        </div>

        <p v-if="error" class="error-msg">{{ error }}</p>

        <button
          class="btn-primary-action"
          :disabled="!canSubmit || submitting"
          @click="handleConfirm"
        >
          {{ submitting ? 'A criar troca…' : 'Confirmar Troca' }}
        </button>
      </template>

      <div v-else class="state-msg">Nenhum artigo encontrado na encomenda.</div>
    </main>

    <BottomNav active="entregas" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'
import { orderService, productService } from '../services/api'

const route  = useRoute()
const router = useRouter()

const loading   = ref(true)
const submitting = ref(false)
const error     = ref('')
const order     = ref(null)
const items     = ref([])  // [{ id, productName, productDocumentId, variantDocumentId, currentSize, unitPrice, quantity, selectedVariantId, variants }]

onMounted(async () => {
  const orderId = route.query.order
  if (!orderId) { router.push('/deliveries'); return }

  try {
    const res = await orderService.getOne(orderId)
    order.value = res.data ?? res ?? null
    if (!order.value) { router.push('/deliveries'); return }

    // Para cada item, carregar as variantes disponíveis do produto
    const orderItems = order.value.items ?? []
    const loaded = await Promise.all(orderItems.map(async (oi) => {
      const productDocumentId = oi.product?.documentId
      let variants = []
      if (productDocumentId) {
        try {
          const vRes = await productService.getVariants(productDocumentId)
          variants = (vRes.data ?? []).filter(v => v.stock > 0 || v.documentId === oi.variant?.documentId)
        } catch {}
      }
      return {
        id: oi.documentId ?? Math.random(),
        productName: oi.product?.name ?? '—',
        productDocumentId,
        variantDocumentId: oi.variant?.documentId ?? null,
        currentSize: oi.variant?.size ?? null,
        unitPrice: oi.unitPrice ?? 0,
        quantity: oi.quantity ?? 1,
        selectedVariantId: oi.variant?.documentId ?? null,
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

const canSubmit = computed(() =>
  items.value.length > 0 &&
  items.value.every(i => i.selectedVariantId && i.selectedVariantId !== i.variantDocumentId)
)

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
    // distanceKm e distanceMin copiados da original (loja → destino, igual)
    const origDistanceKm  = order.value?.distanceKm  ?? 0
    const origDistanceMin = order.value?.distanceMin  ?? 0

    // Calcular troço estafeta → loja via OSRM
    let routeData = {
      distanceKm:     origDistanceKm,
      distanceMin:    origDistanceMin,
      totalDistanceKm: origDistanceKm,
      etaMinutes:      origDistanceMin + 2
    }
    try {
      const profile = JSON.parse(localStorage.getItem('pwa_courier_profile') || '{}')
      const cLat = parseFloat(profile.latitude),  cLng = parseFloat(profile.longitude)
      const sLat = parseFloat(order.value?.store?.latitude), sLng = parseFloat(order.value?.store?.longitude)
      if (cLat && cLng && sLat && sLng) {
        const leg = await calcCourierToStore(cLat, cLng, sLat, sLng)
        if (leg) {
          routeData.totalDistanceKm = parseFloat((leg.distanceKm + origDistanceKm).toFixed(1))
          routeData.etaMinutes      = leg.durationMin + 2 + origDistanceMin
        }
      }
    } catch {}

    const exchangeItems = items.value.map(i => ({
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
.exchange-size-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background-color: var(--cor-fundo);
  padding-bottom: 100px;
}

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

.btn-back {
  width: 44px; height: 44px;
  background: #fff; border: none; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.header-title {
  font-size: 16px; font-weight: 800; color: var(--cor-texto-principal);
}

.header-right-spacer { width: 44px; }

.main-content {
  flex: 1;
  padding: 8px 24px 32px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.state-msg {
  text-align: center;
  color: var(--cor-texto-secundario);
  font-size: 14px;
  font-weight: 600;
  padding: 40px 0;
}

.state-msg--small { padding: 8px 0; }

.item-block {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.product-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-info { flex: 1; padding-right: 12px; }

.label-small {
  font-size: 10px; font-weight: 800; color: #8C867E;
  display: block; margin-bottom: 4px; letter-spacing: 0.5px;
}

.product-name {
  font-size: 16px; font-weight: 800;
  color: var(--cor-texto-principal); margin-bottom: 8px; line-height: 1.2;
}

.current-size-text { font-size: 13px; color: #5C5852; }
.current-size-text strong { font-weight: 800; color: var(--cor-texto-principal); }

.product-image-wrapper {
  width: 80px; height: 80px; border-radius: 8px;
  overflow: hidden; flex-shrink: 0; background-color: #fff;
}

.image-placeholder { width: 100%; height: 100%; background-color: #C8C3BB; }

.section-title {
  font-size: 14px; font-weight: 800;
  color: var(--cor-texto-principal);
}

.sizes-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.size-item {
  background-color: #fff;
  border-radius: 12px;
  padding: 16px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  cursor: pointer;
  transition: all 0.18s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  gap: 4px;
}

.size-item.selected {
  background-color: #2C1A0E;
  color: #fff;
  box-shadow: 0 0 0 2px #EAE6DF, 0 0 0 3.5px #2C1A0E;
  transform: scale(0.96);
}

.size-item.out-of-stock {
  opacity: 0.4;
  cursor: not-allowed;
}

.sold-out-label {
  font-size: 8px; font-weight: 800; letter-spacing: 0.5px;
  color: #B91C1C; text-transform: uppercase;
}

.error-msg {
  font-size: 13px; color: #B91C1C;
  text-align: center; font-weight: 600;
}

.btn-primary-action {
  background-color: #2C1A0E;
  color: #fff;
  border: none;
  border-radius: 50px;
  width: 100%;
  padding: 18px;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s;
  font-family: inherit;
}

.btn-primary-action:hover:not(:disabled) { background-color: #1a0f08; }
.btn-primary-action:disabled { opacity: 0.45; cursor: not-allowed; }
</style>
