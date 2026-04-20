<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { cartItems, cartSubtotal, clearCart } from '@/stores/cart'

const router = useRouter()

onMounted(() => {
  if (cartItems.value.length === 0) {
    router.replace('/carrinho')
  }
})

const form = ref({
  name: 'Ricardo Silva',
  address: 'Avenida da Liberdade, 120, 3º Esq',
  postalCode: '1250-146',
  city: 'Lisboa',
  phone: '+351 912 345 678',
  saveAddress: true
})

const priorities = [
  { id: 'economica', label: 'ECONÓMICA', time: '48h', price: '€0 + €0.40/km', fixed: 0, perKm: 0.4, style: 'eco' },
  { id: 'standard', label: 'STANDARD', time: '24h', price: '€3.00 + €0.50/km', fixed: 3, perKm: 0.5, style: 'std' },
  { id: 'express', label: 'EXPRESS', time: '6h', price: '€10.00 + €0.65/km', fixed: 10, perKm: 0.65, style: 'exp' },
  { id: 'flash', label: 'FLASH', time: '2h', price: '€15.00 + €0.80/km', fixed: 15, perKm: 0.8, style: 'flash' },
  { id: 'ultra', label: 'ULTRA', time: '<60min', price: '€20.00 + €1/km', fixed: 20, perKm: 1, style: 'ultra' }
]
const selectedPriority = ref('ultra')
const distanceKm = 5.2

const currentPriority = computed(() => priorities.find(p => p.id === selectedPriority.value) || priorities[0])
const deliveryCost = computed(() => currentPriority.value.fixed + currentPriority.value.perKm * distanceKm)
const totalCost = computed(() => cartSubtotal.value + deliveryCost.value)

const payment = ref('card')

function fmt(n) { return '€' + n.toFixed(2).replace('.', ',') }

function confirmOrder() {
  alert('Encomenda confirmada! (Ainda sem backend — a ligar em breve.)')
  clearCart()
  router.push('/encomendas')
}
</script>

<template>
  <div class="checkout-view container">
    <div class="checkout-header animate-fade-up stagger-1">
      <h1 class="checkout-title">CHECKOUT</h1>
      <p class="checkout-sub">Finaliza a tua encomenda e recebe onde estiveres.</p>
    </div>

    <div class="checkout-layout">
      <!-- Left -->
      <div class="checkout-left animate-fade-up stagger-2">
        <!-- Morada -->
        <section class="checkout-section">
          <h2 class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            Morada de entrega
          </h2>

          <div class="form-grid">
            <div class="form-group full">
              <label class="field-label">NOME COMPLETO</label>
              <input v-model="form.name" type="text" class="form-input" />
            </div>

            <div class="form-group full">
              <label class="field-label">MORADA</label>
              <input v-model="form.address" type="text" class="form-input" />
            </div>

            <div class="form-group">
              <label class="field-label">CÓDIGO POSTAL</label>
              <input v-model="form.postalCode" type="text" class="form-input" />
            </div>

            <div class="form-group">
              <label class="field-label">CIDADE</label>
              <input v-model="form.city" type="text" class="form-input" />
            </div>

            <div class="form-group full">
              <label class="field-label">TELEFONE</label>
              <input v-model="form.phone" type="text" class="form-input" />
            </div>
          </div>

          <label class="checkbox-label">
            <input v-model="form.saveAddress" type="checkbox" />
            <span>Guardar morada para compras futuras</span>
          </label>
        </section>

        <!-- Map placeholder -->
        <section class="checkout-section">
          <h2 class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
            Rota de entrega
          </h2>
          <div class="map-placeholder">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" opacity="0.3"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
            <p>O mapa de rota estará disponível em breve</p>
          </div>
        </section>

        <!-- Prioridades -->
        <section class="checkout-section">
          <h2 class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            Prioridade de entrega
          </h2>

          <div class="priority-grid">
            <button
              v-for="p in priorities"
              :key="p.id"
              class="priority-card"
              :class="[p.style, { active: selectedPriority === p.id }]"
              @click="selectedPriority = p.id"
            >
              <span class="p-label">{{ p.label }}</span>
              <span class="p-time">{{ p.time }}</span>
              <span class="p-price">{{ p.price }}</span>
            </button>
          </div>

          <div v-if="selectedPriority === 'ultra'" class="info-alert">
            <strong>⚠️ A prioridade Ultra está disponível apenas num raio de 10km.</strong> (Distância atual: {{ distanceKm }}km)
          </div>
        </section>

        <!-- Pagamento -->
        <section class="checkout-section">
          <h2 class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            Pagamento
          </h2>

          <div class="payment-methods">
            <label class="pay-method" :class="{ active: payment === 'card' }">
              <input v-model="payment" type="radio" value="card" name="pay" />
              <span class="pay-title">Cartão de Crédito / Débito</span>
              <span class="pay-icons">
                <span class="pay-icon">VISA</span>
                <span class="pay-icon">MC</span>
              </span>
            </label>
            <label class="pay-method" :class="{ active: payment === 'mbway' }">
              <input v-model="payment" type="radio" value="mbway" name="pay" />
              <span class="pay-title">MB Way</span>
              <span class="pay-icons">
                <span class="pay-icon mbway">MBW</span>
              </span>
            </label>
            <label class="pay-method" :class="{ active: payment === 'paypal' }">
              <input v-model="payment" type="radio" value="paypal" name="pay" />
              <span class="pay-title">PayPal</span>
              <span class="pay-icons">
                <span class="pay-icon paypal">PP</span>
              </span>
            </label>
          </div>
        </section>
      </div>

      <!-- Right Summary -->
      <aside class="checkout-right animate-fade-up stagger-3">
        <div class="summary-card">
          <h2 class="summary-title">Resumo do pedido</h2>

          <div class="summary-items">
            <div v-for="item in cartItems" :key="item.key" class="s-item">
              <img :src="item.image" :alt="item.name" class="s-img" />
              <div class="s-details">
                <h4 class="s-name">{{ item.name }}</h4>
                <p class="s-store">Loja: {{ item.storeName }} · Qt: {{ item.quantity }}</p>
                <p class="s-price">{{ fmt(item.price * item.quantity) }}</p>
              </div>
            </div>
          </div>

          <div class="divider"></div>

          <div class="s-row">
            <span>Subtotal produtos</span>
            <span class="bold">{{ fmt(cartSubtotal) }}</span>
          </div>

          <div class="shipping-details">
            <p class="ship-head">DETALHE DA ENTREGA ({{ currentPriority.label }})</p>
            <div class="s-row tiny">
              <span>Distância:</span>
              <span>{{ distanceKm }} km</span>
            </div>
            <div class="s-row tiny">
              <span>Taxa fixa:</span>
              <span>{{ fmt(currentPriority.fixed) }}</span>
            </div>
            <div class="s-row tiny">
              <span>{{ distanceKm }} × {{ fmt(currentPriority.perKm) }}/km</span>
              <span>{{ fmt(currentPriority.perKm * distanceKm) }}</span>
            </div>
            <div class="s-row tiny strong border-top">
              <span>TOTAL ENTREGA</span>
              <span>{{ fmt(deliveryCost) }}</span>
            </div>
          </div>

          <div class="divider"></div>

          <div class="total-line">
            <span class="total-head">TOTAL</span>
            <div class="total-right">
              <p class="total-note">IVA INCLUÍDO</p>
              <h2 class="total-amount">{{ fmt(totalCost) }}</h2>
            </div>
          </div>

          <button class="btn-confirm" @click="confirmOrder">
            Confirmar encomenda →
          </button>

          <p class="confirm-note">
            Ao confirmar concordas com os Termos e Condições.<br/>
            🔒 PAGAMENTO 100% SEGURO
          </p>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.checkout-view {
  padding-top: 2rem;
  padding-bottom: 5rem;
}

.checkout-header { margin-bottom: 2.5rem; }

.checkout-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.checkout-sub {
  font-size: 0.95rem;
  opacity: 0.65;
  margin-top: 0.5rem;
}

.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2.5rem;
  align-items: start;
}

.checkout-section {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 2rem;
  margin-bottom: 1.25rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.03);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.05rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
}

/* Forms */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem 1.25rem;
  margin-bottom: 1rem;
}
.full { grid-column: 1 / -1; }

.field-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  margin-bottom: 0.5rem;
  opacity: 0.7;
}

.form-input {
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-gray-light);
  background-color: #fdfaf6;
  font-family: inherit;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s;
}
.form-input:focus { border-color: var(--color-text); }

.checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  opacity: 0.75;
  cursor: pointer;
}

/* Map */
.map-placeholder {
  border-radius: var(--radius-md);
  background-color: var(--color-surface);
  height: 200px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  opacity: 0.65;
  text-align: center;
  padding: 1rem;
}

/* Priorities */
.priority-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.6rem;
}
.priority-card {
  border: none;
  cursor: pointer;
  border-radius: var(--radius-md);
  padding: 1.25rem 0.75rem;
  min-height: 140px;
  display: flex;
  flex-direction: column;
  text-align: left;
  gap: 0.5rem;
  transition: transform 0.2s, box-shadow 0.2s;
  font-family: inherit;
}
.priority-card.active {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(0,0,0,0.15);
  outline: 2px solid var(--color-text);
  outline-offset: -2px;
}
.priority-card.eco { background-color: #dcd7d2; }
.priority-card.std { background-color: #bba898; }
.priority-card.exp { background-color: #8c7e75; color: white; }
.priority-card.flash { background-color: #4a3e38; color: white; }
.priority-card.ultra { background-color: #1a1614; color: white; }

.p-label {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.7;
}
.p-time {
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
}
.p-price {
  font-size: 0.7rem;
  opacity: 0.7;
  margin-top: auto;
}

.info-alert {
  background-color: var(--color-surface);
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.8rem;
  margin-top: 1rem;
  opacity: 0.85;
}

/* Payment */
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.pay-method {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border: 2px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  cursor: pointer;
  background-color: #fdfaf6;
  transition: border-color 0.2s;
}
.pay-method.active { border-color: var(--color-text); }
.pay-title { flex: 1; font-size: 0.9rem; font-weight: 700; }
.pay-icons { display: flex; gap: 0.3rem; }
.pay-icon {
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.65rem;
  font-weight: 900;
  background-color: var(--color-text);
  color: var(--color-white);
}
.pay-icon.mbway { background-color: #e4e4e4; color: #333; }
.pay-icon.paypal { background-color: #003087; }

/* Summary */
.summary-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 2rem;
  box-shadow: 0 10px 40px rgba(0,0,0,0.05);
  position: sticky;
  top: 100px;
}

.summary-title {
  font-size: 1.1rem;
  font-weight: 800;
  margin-bottom: 1.25rem;
}

.summary-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.s-item {
  display: flex;
  gap: 0.85rem;
  align-items: center;
}
.s-img {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  object-fit: cover;
  background-color: #f8f4f0;
  flex-shrink: 0;
}
.s-details { flex: 1; min-width: 0; }
.s-name { font-size: 0.85rem; font-weight: 800; margin-bottom: 0.15rem; line-height: 1.25; }
.s-store { font-size: 0.7rem; opacity: 0.55; margin-bottom: 0.25rem; }
.s-price { font-size: 0.85rem; font-weight: 800; }

.divider {
  border-top: 1px solid var(--color-gray-light);
  margin: 1.25rem 0;
}

.s-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
  opacity: 0.85;
}
.s-row.tiny { font-size: 0.75rem; opacity: 0.65; }
.s-row.strong { opacity: 1; font-weight: 800; }
.s-row.border-top {
  border-top: 1px solid var(--color-gray-light);
  padding-top: 0.5rem;
  margin-top: 0.25rem;
}
.bold { font-weight: 800; }

.shipping-details {
  background-color: #fdfaf6;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  margin: 1rem 0;
}
.ship-head {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1px;
  opacity: 0.65;
  margin-bottom: 0.5rem;
}

.total-line {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 1.25rem;
}
.total-head { font-size: 0.95rem; font-weight: 900; letter-spacing: 0.5px; }
.total-right { text-align: right; }
.total-note { font-size: 0.65rem; opacity: 0.5; font-weight: 700; letter-spacing: 1px; }
.total-amount { font-size: 1.75rem; font-weight: 900; letter-spacing: -0.02em; line-height: 1; }

.btn-confirm {
  width: 100%;
  padding: 1.1rem;
  border-radius: var(--radius-full);
  background-color: var(--color-text);
  color: var(--color-white);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 800;
  border: none;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
}
.btn-confirm:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(26,22,20,0.25);
}

.confirm-note {
  text-align: center;
  font-size: 0.7rem;
  opacity: 0.55;
  line-height: 1.4;
  margin-top: 1rem;
}

@media (max-width: 960px) {
  .checkout-layout { grid-template-columns: 1fr; }
  .summary-card { position: static; }
  .priority-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 600px) {
  .form-grid { grid-template-columns: 1fr; }
  .priority-grid { grid-template-columns: 1fr 1fr; }
  .checkout-section { padding: 1.25rem; }
}
</style>
