<template>
  <div class="confirm-view">
    <header class="detail-header">
      <button @click="handleGoBack" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <h1 class="header-title">CONFIRMAR ENTREGA</h1>
      <button @click="router.push('/deliveries')" class="btn-home">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      </button>
    </header>

    <div v-if="loading" class="loading-state">A carregar…</div>

    <template v-else>
      <!-- Hero dark card -->
      <div class="hero-card">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          CHEGADA AO DESTINO
        </div>
        <p class="hero-order-num">ENCOMENDA #{{ order?.orderNumber }}</p>

        <div class="hero-divider"></div>

        <div class="hero-client">
          <div class="client-avatar">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <div class="client-info">
            <span class="client-label">CLIENTE</span>
            <span class="client-name">{{ clientName }}</span>
            <span class="client-address">{{ clientAddress }}</span>
          </div>
          <div class="client-check">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <span>Localização confirmada</span>
          </div>
        </div>
      </div>

      <!-- Items -->
      <div class="items-section">
        <p class="section-label">ARTIGOS DA ENTREGA</p>
        <div class="items-list">
          <div v-for="(item, i) in order.items" :key="i" class="item-row">
            <div class="item-img-wrap">
              <img
                v-if="item.product?.image?.url"
                :src="mediaUrl(item.product.image.url)"
                :alt="item.product?.name"
                class="item-img"
              />
              <div v-else class="item-img-placeholder">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8C867E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
              </div>
            </div>
            <div class="item-details">
              <span class="item-name">{{ item.product?.name || 'Produto' }}</span>
              <div class="item-pills">
                <span v-if="item.variant?.size" class="pill">TAM {{ item.variant.size }}</span>
                <span class="pill pill-qty">×{{ item.quantity }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Signature section -->
      <div class="sig-section">
        <div class="sig-header">
          <p class="section-label">ASSINATURA DO CLIENTE</p>
          <button v-if="hasSig" class="sig-clear-btn" @click="clearSig">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
            </svg>
            LIMPAR
          </button>
        </div>
        <div class="sig-pad-wrap" :class="{ signed: hasSig }">
          <canvas
            ref="sigCanvas"
            class="sig-canvas"
            width="800"
            height="200"
            @mousedown="sigStart"
            @mousemove="sigMove"
            @mouseup="sigEnd"
            @mouseleave="sigEnd"
            @touchstart.prevent="sigStart"
            @touchmove.prevent="sigMove"
            @touchend.prevent="sigEnd"
          ></canvas>
          <div v-if="!hasSig" class="sig-hint">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8C867E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
            <span>O cliente assina aqui</span>
          </div>
        </div>
      </div>

      <!-- Confirmation -->
      <div class="confirm-section">
        <h2 class="confirm-title">O produto serviu<br>ao cliente?</h2>

        <div class="actions">
          <button
            class="btn-confirm"
            :disabled="confirmLoading || !hasSig"
            :class="{ 'needs-sig': !hasSig }"
            @click="handleConfirm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            {{ confirmLoading ? 'A processar…' : hasSig ? 'CONCLUIR ENTREGA' : 'AGUARDA ASSINATURA' }}
          </button>
          <button class="btn-swap" @click="handleSwap">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 3h5v5"/>
              <path d="M8 3H3v5"/>
              <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/>
              <path d="m15 9 6-6"/>
            </svg>
            TROCAR TAMANHO
          </button>
        </div>

        <p class="footer-note">*Ao confirmar a entrega, o pagamento será processado automaticamente.</p>
      </div>
    </template>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { orderService, courierService, productService, mediaUrl } from '../services/api'

const route  = useRoute()
const router = useRouter()

const order          = ref(null)
const loading        = ref(true)
const confirmLoading = ref(false)

// ── Signature ────────────────────────────────────────────
const sigCanvas  = ref(null)
const isSigning  = ref(false)
const hasSig     = ref(false)

function getSigPos(e) {
  const canvas = sigCanvas.value
  const rect   = canvas.getBoundingClientRect()
  const src    = e.touches?.[0] ?? e
  return {
    x: (src.clientX - rect.left) * (canvas.width  / rect.width),
    y: (src.clientY - rect.top)  * (canvas.height / rect.height)
  }
}

function sigStart(e) {
  isSigning.value = true
  const ctx = sigCanvas.value.getContext('2d')
  const pos = getSigPos(e)
  ctx.beginPath()
  ctx.moveTo(pos.x, pos.y)
}

function sigMove(e) {
  if (!isSigning.value) return
  const ctx = sigCanvas.value.getContext('2d')
  ctx.lineWidth   = 3.5
  ctx.lineCap     = 'round'
  ctx.lineJoin    = 'round'
  ctx.strokeStyle = '#2C1A0E'
  const pos = getSigPos(e)
  ctx.lineTo(pos.x, pos.y)
  ctx.stroke()
  hasSig.value = true
}

function sigEnd() { isSigning.value = false }

function clearSig() {
  const c = sigCanvas.value
  c.getContext('2d').clearRect(0, 0, c.width, c.height)
  hasSig.value = false
}

// ── Data ──────────────────────────────────────────────────
const clientName = computed(() => {
  const u = order.value?.user
  return u?.username ?? u?.email ?? 'Cliente'
})

const clientAddress = computed(() => {
  const a = order.value?.deliveryAddress
  if (!a) return '—'
  return [a.address, a.city, a.postalCode].filter(Boolean).join(', ')
})

onMounted(async () => {
  try {
    const res = await orderService.getOne(route.params.id)
    order.value = res.data ?? res ?? null

    const items = order.value?.items ?? []
    const ids = [...new Set(items.map(i => i.product?.documentId).filter(Boolean))]
    if (ids.length) {
      const imgMap = {}
      await Promise.all(ids.map(async id => {
        try {
          const r = await productService.getOne(id)
          const p = r.data ?? r
          if (p?.documentId) imgMap[p.documentId] = p.image ?? null
        } catch {}
      }))
      order.value = {
        ...order.value,
        items: items.map(item => ({
          ...item,
          product: item.product
            ? { ...item.product, image: imgMap[item.product.documentId] ?? null }
            : item.product
        }))
      }
    }
  } catch (e) {
    console.error('Erro ao carregar encomenda:', e)
  } finally {
    loading.value = false
  }
})

// ── Actions ───────────────────────────────────────────────
const handleGoBack = () => router.push(`/deliveries/${route.params.id}`)

const handleConfirm = async () => {
  if (!order.value || confirmLoading.value || !hasSig.value) return
  confirmLoading.value = true
  try {
    await orderService.updateStatus(order.value.documentId, 'entregue')
    try {
      const p = JSON.parse(localStorage.getItem('pwa_courier_profile') || '{}')
      if (p.documentId) {
        const totalDeliveries = (typeof p.totalDeliveries === 'number' ? p.totalDeliveries : 0) + 1
        courierService.updateProfile(p.documentId, { courierStatus: 'disponivel', totalDeliveries }).catch(() => {})
        localStorage.setItem('pwa_courier_profile', JSON.stringify({ ...p, totalDeliveries }))
      }
    } catch {}
    router.push(`/delivery-success?order=${order.value.documentId}`)
  } catch (e) {
    console.error('Erro ao confirmar entrega:', e)
  } finally {
    confirmLoading.value = false
  }
}

const handleSwap = () => router.push(`/exchange-size?order=${route.params.id}`)
</script>

<style scoped>
.confirm-view {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--cor-fundo);
}

/* ── Header ─────────────────────────────────────────────── */
.detail-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background-color: var(--cor-fundo);
  padding: 52px 24px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-back, .btn-home {
  width: 44px;
  height: 44px;
  padding: 0;
  background: #fff;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.header-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  letter-spacing: 0.5px;
}

/* ── Loading ────────────────────────────────────────────── */
.loading-state {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #8C867E;
}

/* ── Hero card ──────────────────────────────────────────── */
.hero-card {
  margin: 0 20px 24px;
  background: #2C1A0E;
  border-radius: 24px;
  padding: 24px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(234,207,168,0.15);
  border: 1px solid rgba(234,207,168,0.25);
  border-radius: 99px;
  padding: 5px 12px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: #EACFA8;
  margin-bottom: 14px;
}
.badge-dot {
  width: 6px;
  height: 6px;
  background: #EACFA8;
  border-radius: 50%;
  flex-shrink: 0;
}

.hero-order-num {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: rgba(234,207,168,0.45);
  margin-bottom: 0;
}

.hero-divider {
  height: 1px;
  background: rgba(234,207,168,0.12);
  margin: 18px 0;
}

.hero-client {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.client-avatar {
  width: 46px;
  height: 46px;
  background: rgba(234,207,168,0.12);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.client-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.client-label {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: rgba(234,207,168,0.45);
}
.client-name {
  font-size: 18px;
  font-weight: 800;
  color: #EACFA8;
  line-height: 1.2;
}
.client-address {
  font-size: 12px;
  color: rgba(234,207,168,0.55);
  line-height: 1.4;
  margin-top: 2px;
}

.client-check {
  display: flex;
  align-items: center;
  gap: 5px;
  background: rgba(234,207,168,0.1);
  border-radius: 99px;
  padding: 5px 10px;
  flex-shrink: 0;
  align-self: flex-end;
}
.client-check span {
  font-size: 10px;
  font-weight: 700;
  color: rgba(234,207,168,0.6);
  white-space: nowrap;
}

/* ── Items section ──────────────────────────────────────── */
.items-section {
  padding: 0 20px 24px;
}

.section-label {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: #8C867E;
  margin-bottom: 12px;
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.item-row {
  background: #E0DDD6;
  border-radius: 18px;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.item-img-wrap {
  width: 80px;
  height: 80px;
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  background: #C8C3BB;
}
.item-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.item-img-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #C8C3BB;
}

.item-details { flex: 1; min-width: 0; }
.item-name {
  display: block;
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 10px;
  line-height: 1.3;
}

.item-pills { display: flex; flex-wrap: wrap; gap: 6px; }
.pill {
  background: #fff;
  color: var(--cor-texto-principal);
  font-size: 11px;
  font-weight: 800;
  padding: 5px 12px;
  border-radius: 20px;
}
.pill-qty { background: #2C1A0E; color: #EACFA8; }

/* ── Signature section ──────────────────────────────────── */
.sig-section {
  padding: 0 20px 24px;
}

.sig-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.sig-header .section-label { margin-bottom: 0; }

.sig-clear-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: none;
  border: 1px solid rgba(44,26,14,0.2);
  border-radius: 99px;
  padding: 4px 12px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: #8C867E;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.sig-clear-btn:hover { background: rgba(44,26,14,0.06); color: #2C1A0E; }

.sig-pad-wrap {
  position: relative;
  background: #E0DDD6;
  border-radius: 18px;
  overflow: hidden;
  border: 2px dashed rgba(44,26,14,0.18);
  transition: border-color 0.2s;
}
.sig-pad-wrap.signed {
  border-style: solid;
  border-color: rgba(44,26,14,0.25);
}

.sig-canvas {
  display: block;
  width: 100%;
  height: 160px;
  cursor: crosshair;
  touch-action: none;
}

.sig-hint {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  pointer-events: none;
}
.sig-hint span {
  font-size: 13px;
  font-weight: 600;
  color: #8C867E;
}

/* ── Confirm section ────────────────────────────────────── */
.confirm-section {
  padding: 0 20px 100px;
}

.confirm-title {
  font-size: 26px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  text-align: center;
  line-height: 1.25;
  margin-bottom: 28px;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.btn-confirm {
  background: #2C1A0E;
  color: #EACFA8;
  border: none;
  border-radius: 50px;
  width: 100%;
  padding: 18px;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: background 0.2s, opacity 0.2s;
}
.btn-confirm:hover:not(:disabled) { background: #1a0f08; }
.btn-confirm:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.btn-confirm.needs-sig {
  background: #8C867E;
}

.btn-swap {
  background: transparent;
  color: var(--cor-texto-principal);
  border: 1.5px solid rgba(44,26,14,0.3);
  border-radius: 50px;
  width: 100%;
  padding: 17px;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}
.btn-swap:hover {
  background: rgba(44,26,14,0.05);
  border-color: rgba(44,26,14,0.5);
}

.footer-note {
  font-size: 12px;
  color: #8C867E;
  text-align: center;
  line-height: 1.5;
}
</style>
