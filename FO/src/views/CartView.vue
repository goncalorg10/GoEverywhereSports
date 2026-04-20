<script setup>
import { RouterLink } from 'vue-router'
import { cartItems, cartSubtotal, cartCount, removeFromCart, updateQuantity } from '@/stores/cart'

function formatPrice(n) {
  return '€' + n.toFixed(2).replace('.', ',')
}

function dec(item) { updateQuantity(item.key, item.quantity - 1) }
function inc(item) { updateQuantity(item.key, item.quantity + 1) }
</script>

<template>
  <div class="cart-view container">
    <div class="cart-header animate-fade-up stagger-1">
      <h1 class="cart-title">O teu carrinho</h1>
      <p class="cart-sub">
        <template v-if="cartCount > 0">
          Tens {{ cartCount }} {{ cartCount === 1 ? 'artigo' : 'artigos' }}. Revê antes de finalizar a encomenda.
        </template>
        <template v-else>
          Ainda não tens produtos no carrinho.
        </template>
      </p>
    </div>

    <!-- Empty State -->
    <div v-if="cartItems.length === 0" class="empty-cart animate-fade-up stagger-2">
      <div class="empty-icon">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
      </div>
      <h3 class="empty-title">O teu carrinho está vazio</h3>
      <p class="empty-desc">Explora as nossas lojas parceiras e encontra os teus próximos artigos desportivos.</p>
      <RouterLink to="/lojas" class="btn-explore">Explorar lojas →</RouterLink>
    </div>

    <!-- Cart Layout -->
    <div v-else class="cart-layout">
      <!-- Items -->
      <div class="cart-items animate-fade-up stagger-2">
        <div v-for="item in cartItems" :key="item.key" class="cart-item-card">
          <div class="item-img">
            <img :src="item.image" :alt="item.name" />
          </div>

          <div class="item-info">
            <p class="item-store">{{ item.storeName }}</p>
            <h3 class="item-name">{{ item.name }}</h3>
            <p class="item-variant" v-if="item.size || item.color">
              <template v-if="item.size">Tamanho: {{ item.size }}</template>
              <template v-if="item.size && item.color"> · </template>
              <template v-if="item.color">Cor: {{ item.color }}</template>
            </p>

            <div class="item-actions">
              <div class="qty-selector">
                <button class="qty-btn" @click="dec(item)" aria-label="Diminuir">&minus;</button>
                <span class="qty-number">{{ item.quantity }}</span>
                <button class="qty-btn" @click="inc(item)" aria-label="Aumentar">&plus;</button>
              </div>
              <button class="remove-btn" @click="removeFromCart(item.key)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
                REMOVER
              </button>
            </div>
          </div>

          <div class="item-price">
            {{ formatPrice(item.price * item.quantity) }}
          </div>
        </div>
      </div>

      <!-- Summary -->
      <aside class="cart-summary animate-fade-up stagger-3">
        <h3 class="summary-title">Resumo</h3>

        <div class="summary-row">
          <span class="sr-label">Subtotal</span>
          <span class="sr-value">{{ formatPrice(cartSubtotal) }}</span>
        </div>

        <div class="summary-row">
          <span class="sr-label">Entrega</span>
          <span class="sr-muted">Calculado no checkout</span>
        </div>

        <div class="summary-divider"></div>

        <div class="summary-row total-row">
          <span class="total-label">Total</span>
          <span class="total-value">{{ formatPrice(cartSubtotal) }}</span>
        </div>

        <RouterLink to="/checkout" class="btn-checkout">
          Continuar para checkout →
        </RouterLink>

        <p class="summary-note">ENVIO GERIDO PELA GOEVERYWHERE</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.cart-view {
  padding-top: 2rem;
  padding-bottom: 5rem;
}

.cart-header { margin-bottom: 2.5rem; }

.cart-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.cart-sub {
  font-size: 0.95rem;
  opacity: 0.65;
}

/* Empty */
.empty-cart {
  text-align: center;
  padding: 4rem 1rem;
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
}
.empty-icon { opacity: 0.3; margin-bottom: 1rem; }
.empty-title { font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem; }
.empty-desc { font-size: 0.9rem; opacity: 0.6; max-width: 400px; margin: 0 auto 1.5rem; }
.btn-explore {
  display: inline-block;
  padding: 0.9rem 1.75rem;
  border-radius: var(--radius-full);
  background-color: var(--color-text);
  color: var(--color-white);
  font-weight: 800;
  font-size: 0.85rem;
  text-decoration: none;
  transition: transform 0.15s, box-shadow 0.15s;
}
.btn-explore:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(26,22,20,0.2);
}

/* Layout */
.cart-layout {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 2.5rem;
  align-items: start;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
  box-shadow: 0 4px 16px rgba(0,0,0,0.03);
}

.item-img {
  width: 110px;
  height: 110px;
  flex-shrink: 0;
  background-color: #f8f4f0;
  border-radius: var(--radius-md);
  overflow: hidden;
}
.item-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.item-store {
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  opacity: 0.55;
  margin-bottom: 0.35rem;
}

.item-name {
  font-size: 1rem;
  font-weight: 800;
  margin-bottom: 0.35rem;
  line-height: 1.25;
}

.item-variant {
  font-size: 0.75rem;
  opacity: 0.65;
  margin-bottom: 0.75rem;
}

.item-actions {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.qty-selector {
  display: flex;
  align-items: center;
  border: 1px solid var(--color-gray-light);
  border-radius: var(--radius-full);
  padding: 0.15rem;
  background-color: #fdfaf6;
}
.qty-btn {
  width: 1.9rem;
  height: 1.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 50%;
  transition: background-color 0.15s;
  opacity: 0.75;
}
.qty-btn:hover { background-color: var(--color-surface); opacity: 1; }
.qty-number {
  font-weight: 700;
  min-width: 1.8rem;
  text-align: center;
  font-size: 0.85rem;
}

.remove-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1px;
  color: #c94040;
  opacity: 0.8;
  transition: opacity 0.2s;
}
.remove-btn:hover { opacity: 1; }

.item-price {
  font-size: 1.1rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  flex-shrink: 0;
  margin-left: auto;
  white-space: nowrap;
}

/* Summary */
.cart-summary {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 2rem;
  box-shadow: 0 10px 40px rgba(0,0,0,0.05);
  position: sticky;
  top: 100px;
}

.summary-title {
  font-size: 1.05rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.sr-label { font-size: 0.9rem; opacity: 0.75; }
.sr-value { font-size: 0.9rem; font-weight: 700; }
.sr-muted { font-size: 0.8rem; opacity: 0.55; }

.summary-divider {
  border-top: 2px dashed var(--color-gray-light);
  margin: 1.25rem 0;
}

.total-row { margin-bottom: 1.75rem; }
.total-label { font-size: 1rem; font-weight: 800; }
.total-value { font-size: 1.5rem; font-weight: 900; letter-spacing: -0.02em; }

.btn-checkout {
  display: block;
  width: 100%;
  padding: 1.05rem;
  border-radius: var(--radius-full);
  background-color: var(--color-text);
  color: var(--color-white);
  font-weight: 800;
  font-size: 0.9rem;
  text-align: center;
  text-decoration: none;
  transition: transform 0.15s, box-shadow 0.15s;
}
.btn-checkout:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(26,22,20,0.25);
}

.summary-note {
  text-align: center;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.45;
  margin-top: 1.25rem;
}

@media (max-width: 900px) {
  .cart-layout { grid-template-columns: 1fr; }
  .cart-summary { position: static; }
}
@media (max-width: 600px) {
  .cart-item-card {
    flex-wrap: wrap;
  }
  .item-img { width: 80px; height: 80px; }
  .item-price {
    width: 100%;
    margin-left: 0;
    text-align: right;
    margin-top: 0.5rem;
  }
}
</style>
