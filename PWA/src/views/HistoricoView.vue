<template>
  <div class="historico-view">

    <header class="app-header">
      <div class="header-content">
        <div class="user-info">
          <p class="greeting">Histórico</p>
          <h1 class="page-title">Entregas</h1>
        </div>
      </div>
    </header>

    <main class="main-content">

      <!-- Loading -->
      <div v-if="loading" class="empty-state">
        <p>A carregar histórico…</p>
      </div>

      <!-- Empty -->
      <div v-else-if="orders.length === 0" class="empty-state">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
          <rect x="9" y="3" width="6" height="4" rx="1"/>
          <path d="M9 12h6M9 16h4"/>
        </svg>
        <p>Sem entregas concluídas.</p>
      </div>

      <!-- List -->
      <div v-else class="orders-list">
        <div class="delivery-card" v-for="o in orders" :key="o.documentId">
          <div class="card-date">{{ formatDate(o.updatedAt) }}</div>

          <div class="card-body">
            <div class="card-left">
              <span class="store-name">{{ o.store?.name ?? '—' }}</span>
              <span class="store-addr">{{ o.store?.address ?? '—' }}</span>
            </div>
            <div class="card-right">
              <span class="order-total" v-if="o.total != null">€{{ o.total.toFixed(2) }}</span>
            </div>
          </div>

          <div class="card-items" v-if="o.items?.length">
            <span class="item-chip" v-for="(item, i) in o.items.slice(0, 3)" :key="i">
              {{ item.quantity }}× {{ item.product?.name ?? '—' }}
            </span>
            <span class="item-chip item-chip--more" v-if="o.items.length > 3">+{{ o.items.length - 3 }}</span>
          </div>

          <div class="card-footer">
            <span class="status-badge">Concluída</span>
            <span class="order-num">#{{ o.orderNumber }}</span>
          </div>
        </div>
      </div>

    </main>

    <BottomNav active="historico" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import BottomNav from '../components/BottomNav.vue'
import { orderService } from '../services/api'

const orders  = ref([])
const loading = ref(true)

function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const day   = d.getDate().toString().padStart(2, '0')
  const month = d.toLocaleString('pt-PT', { month: 'short' }).toUpperCase()
  const time  = `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`
  return `${day} ${month} · ${time}`
}

onMounted(async () => {
  try {
    const res = await orderService.getHistory()
    orders.value = (res.data ?? []).filter(o => o.orderStatus === 'entregue')
  } catch (e) {
    console.error('Erro ao carregar histórico:', e)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.historico-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: var(--cor-fundo);
  padding-bottom: 100px;
}

/* ── Header ─────────────────────────────────────────────── */
.app-header {
  position: sticky;
  top: 0;
  background: var(--cor-fundo);
  padding: 52px 24px 16px;
  z-index: 50;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.greeting {
  font-size: 13px;
  color: var(--cor-texto-secundario);
  font-weight: 500;
  margin-bottom: 2px;
}

.page-title {
  font-size: 28px;
  font-weight: 900;
  color: var(--cor-texto-principal);
  letter-spacing: -0.5px;
}

/* ── Main ───────────────────────────────────────────────── */
.main-content { padding: 16px 24px 0; }

/* ── Empty ──────────────────────────────────────────────── */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 60px 24px;
  color: var(--cor-texto-secundario);
  font-size: 14px;
  font-weight: 600;
  text-align: center;
}

/* ── List ───────────────────────────────────────────────── */
.orders-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.delivery-card {
  background: #fff;
  border-radius: 20px;
  padding: 18px 20px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.card-date {
  font-size: 10px;
  font-weight: 800;
  color: var(--cor-texto-secundario);
  letter-spacing: 0.5px;
}

.card-body {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.card-left {
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex: 1;
}

.store-name {
  font-size: 16px;
  font-weight: 900;
  color: var(--cor-texto-principal);
  letter-spacing: -0.3px;
}

.store-addr {
  font-size: 12px;
  color: var(--cor-texto-secundario);
  line-height: 1.4;
}

.card-right { flex-shrink: 0; }

.order-total {
  font-size: 18px;
  font-weight: 900;
  color: var(--cor-texto-principal);
}

.card-items {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.item-chip {
  font-size: 11px;
  font-weight: 700;
  background: #F0EDE8;
  color: var(--cor-texto-secundario);
  padding: 4px 10px;
  border-radius: 99px;
}

.item-chip--more {
  background: var(--cor-primaria);
  color: #EACFA8;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 4px;
  border-top: 1px solid rgba(26,18,8,0.05);
}

.status-badge {
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  background: #ECFDF5;
  color: #059669;
  padding: 4px 10px;
  border-radius: 99px;
}

.order-num {
  font-size: 11px;
  font-weight: 700;
  color: var(--cor-texto-secundario);
}
</style>
