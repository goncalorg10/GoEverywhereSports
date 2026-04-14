<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="checkout-view pb-large container mt-4">
    <div class="checkout-header mb-8 animate-fade-up stagger-1">
      <h1 class="title-large" style="font-size: clamp(2rem, 4vw, 3rem); line-height: 1;">CHECKOUT</h1>
      <p class="text-body opacity-70 mt-2">Finaliza a tua encomenda e recebe onde estiveres.</p>
    </div>

    <div class="checkout-layout">
      <!-- Módulo Esquerdo (Formulários, Mapa, Prioridades) -->
      <div class="checkout-left animate-fade-up stagger-2">
        
        <!-- Morada -->
        <section class="checkout-section">
          <h2 class="title-small mb-6 section-title"><span class="icon">📍</span> Morada de entrega</h2>
          
          <div class="form-grid">
            <div class="form-group full-width">
              <label class="text-xs uppercase font-bold mb-2 block">NOME COMPLETO</label>
              <input type="text" value="Ricardo Silva" class="form-input" />
            </div>
            
            <div class="form-group full-width">
              <label class="text-xs uppercase font-bold mb-2 block">MORADA</label>
              <input type="text" value="Avenida da Liberdade, 120, 3º Esq" class="form-input" />
            </div>
            
            <div class="form-group">
              <label class="text-xs uppercase font-bold mb-2 block">CÓDIGO POSTAL</label>
              <input type="text" value="1250-146" class="form-input" />
            </div>
            
            <div class="form-group">
              <label class="text-xs uppercase font-bold mb-2 block">CIDADE</label>
              <input type="text" value="Lisboa" class="form-input" />
            </div>
            
            <div class="form-group full-width">
              <label class="text-xs uppercase font-bold mb-2 block">TELEFONE</label>
              <input type="text" value="+351 912 345 678" class="form-input" />
            </div>
          </div>
          
          <label class="checkbox-label mt-4">
            <input type="checkbox" checked />
            <span class="text-small opacity-70">Guardar morada para compras futuras</span>
          </label>
        </section>

        <!-- Mapa -->
        <section class="checkout-section mt-8">
          <h2 class="title-small mb-4 section-title"><span class="icon">🗺️</span> Rota de entrega</h2>
          <div class="map-placeholder">
            <img src="https://placehold.co/800x300/a3d1e0/1a1614?text=MAPA+DE+LISBOA&font=Outfit" alt="Mapa" class="w-full" />
          </div>
        </section>

        <!-- Prioridade -->
        <section class="checkout-section mt-8">
          <h2 class="title-small mb-6 section-title"><span class="icon">⚡</span> Prioridade de entrega</h2>
          
          <div class="priority-grid">
            <!-- Económica -->
            <div class="priority-card" style="background-color: #dcd7d2;">
              <p class="text-xs font-bold uppercase mb-4 opacity-70">ECONÓMICA</p>
              <h3 class="title-medium mb-1">48h</h3>
              <p class="text-xs opacity-70">€0 + €0.40/km</p>
              <span class="p-icon mt-6 block text-lg">🚚</span>
            </div>
            
            <!-- Standard -->
            <div class="priority-card" style="background-color: #b5aba1;">
              <p class="text-xs font-bold uppercase mb-4 opacity-70">STANDARD</p>
              <h3 class="title-medium mb-1">24h</h3>
              <p class="text-xs opacity-70">€5.00 + €0.50/km</p>
              <span class="p-icon mt-6 block text-lg">⏱️</span>
            </div>
            
            <!-- Express -->
            <div class="priority-card" style="background-color: #8c7e75;">
              <p class="text-xs font-bold uppercase mb-4 opacity-70 text-white">EXPRESS</p>
              <h3 class="title-medium mb-1 text-white">6h</h3>
              <p class="text-xs opacity-70 text-white">€10.00 + €0.65/km</p>
              <span class="p-icon mt-6 block text-lg text-white">⚡\uFE0E</span>
            </div>
            
            <!-- Flash -->
            <div class="priority-card" style="background-color: #4a3e38;">
              <p class="text-xs font-bold uppercase mb-4 opacity-70 text-white">FLASH</p>
              <h3 class="title-medium mb-1 text-white">2h</h3>
              <p class="text-xs opacity-70 text-white">€15.00 + €0.80/km</p>
              <span class="p-icon mt-6 block text-lg text-white">🔥</span>
            </div>
            
            <!-- Ultra (Active) -->
            <div class="priority-card active" style="background-color: #1a1614;">
              <p class="text-xs font-bold uppercase mb-4 opacity-70 text-white">ULTRA</p>
              <h3 class="title-medium mb-1 text-white" style="letter-spacing: -2px;">&lt;60min</h3>
              <p class="text-xs opacity-70 text-white">€20.00 + €1/km</p>
              <span class="p-icon mt-6 block text-lg text-white">🚀</span>
            </div>
          </div>
          
          <div class="info-alert mt-4">
            <p class="text-xs">
              <span class="font-bold">⚠️ A prioridade Ultra está disponível apenas num raio de 10km.</span> (Distância atual: 5.2km)
            </p>
          </div>
        </section>

      </div>

      <!-- Módulo Direito (Resumo + Pagamento) -->
      <div class="checkout-right animate-fade-up stagger-3">
        
        <div class="summary-card bg-white shadow-premium">
          <h2 class="title-small mb-6">Resumo do pedido</h2>
          
          <!-- Item info -->
          <div class="summary-item mb-6">
            <img src="https://placehold.co/80x80/fdfaf6/1a1614?text=SHOE&font=Outfit" alt="Shoe" class="s-img" />
            <div class="s-details">
              <h4 class="text-small font-bold">Sapatilhas Running Pro X</h4>
              <p class="text-xs opacity-50 mt-1">Loja: Decathlon</p>
              <p class="font-bold mt-2">€89,99</p>
            </div>
          </div>
          
          <div class="divider mb-6"></div>
          
          <div class="s-row mb-6">
            <span class="text-small opacity-70">Subtotal produto</span>
            <span class="text-small font-bold">€89,99</span>
          </div>
          
          <div class="shipping-details mb-6">
            <p class="text-xs font-bold uppercase mb-2 opacity-70">DETALHE DA ENTREGA (ULTRA)</p>
            <div class="s-row mb-1">
              <span class="text-xs opacity-70">Distância:</span>
              <span class="text-xs">5.2 km</span>
            </div>
            <div class="s-row mb-1">
              <span class="text-xs opacity-70">Taxa fixa:</span>
              <span class="text-xs">€20,00</span>
            </div>
            <div class="s-row mb-1">
              <span class="text-xs opacity-70">Distância: 5.2 x €1.00 =</span>
              <span class="text-xs">€5,20</span>
            </div>
            <div class="s-row mt-4 pt-4 b-top">
              <span class="text-small font-bold">TOTAL ENTREGA</span>
              <span class="text-small font-bold">€25,20</span>
            </div>
          </div>
          
          <div class="divider mb-6"></div>
          
          <div class="s-row mb-8 align-end">
            <span class="title-small">TOTAL</span>
            <div class="text-right">
              <p class="text-xs opacity-50 mb-1">IVA INCLUÍDO</p>
              <h2 class="title-medium" style="line-height:1;">€115,89</h2>
            </div>
          </div>
          
          <button class="btn-dark btn-full shadow-dark">
            Confirmar encomenda &rarr;
          </button>
          
          <p class="text-center text-xs opacity-50 mt-4 px-4 line-tight">
            Ao confirmar concordas com os Termos e Condições e Política de Execução Rápida.<br>
            🔒 PAGAMENTO 100% SEGURO
          </p>
        </div>

        <!-- Seçcão Pagamento -->
        <section class="checkout-section mt-8">
          <h2 class="title-small mb-4 section-title"><span class="icon">💳</span> Pagamento</h2>
          
          <div class="payment-methods">
            <label class="pay-method active">
              <div class="radio-wrap">
                <input type="radio" name="pay" checked />
                <span class="ml-2 font-bold text-small">Cartão de Crédito / Débito</span>
              </div>
              <div class="pay-icons flex gap-1">
                <span class="pay-icon-box bg-dark text-white">VISA</span>
                <span class="pay-icon-box bg-dark text-white">MC</span>
              </div>
            </label>
            
            <label class="pay-method">
              <div class="radio-wrap">
                <input type="radio" name="pay" />
                <span class="ml-2 font-bold text-small">MB Way</span>
              </div>
              <div class="pay-icons flex gap-1">
                <span class="pay-icon-box" style="background:#e4e4e4;">MBW</span>
              </div>
            </label>
            
            <label class="pay-method">
              <div class="radio-wrap">
                <input type="radio" name="pay" />
                <span class="ml-2 font-bold text-small">PayPal</span>
              </div>
              <div class="pay-icons flex gap-1">
                <span class="pay-icon-box" style="background:#003087; color:white;">PP</span>
              </div>
            </label>
          </div>
        </section>

      </div>
    </div>
  </div>
</template>

<style scoped>
.pb-large { padding-bottom: 6rem; }
.mt-4 { margin-top: 1.5rem; }
.mt-6 { margin-top: 2rem; }
.mt-8 { margin-top: 3rem; }
.mb-1 { margin-bottom: 0.25rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 2rem; }
.mb-8 { margin-bottom: 3rem; }
.pt-4 { padding-top: 1rem; }
.px-4 { padding-left: 1rem; padding-right: 1rem; }
.ml-2 { margin-left: 0.5rem; }
.text-xs { font-size: 0.75rem; }
.text-small { font-size: 0.875rem; }
.text-body { font-size: 1rem; }
.text-lg { font-size: 1.5rem; }
.font-bold { font-weight: 700; }
.uppercase { text-transform: uppercase; }
.opacity-50 { opacity: 0.5; }
.opacity-70 { opacity: 0.7; }
.text-center { text-align: center; }
.text-right { text-align: right; }
.block { display: block; }
.w-full { width: 100%; }
.bg-white { background-color: var(--color-white); }
.bg-dark { background-color: var(--color-text); }
.text-white { color: var(--color-white); }
.flex { display: flex; }
.gap-1 { gap: 0.25rem; }
.line-tight { line-height: 1.4; }
.align-end { align-items: flex-end; }

.checkout-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 4rem;
  align-items: start;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* Modulo Esquerdo Forms */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.full-width {
  grid-column: 1 / -1;
}
.form-input {
  width: 100%;
  padding: 1rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-gray-light);
  background-color: var(--color-white);
  font-family: inherit;
  font-size: 0.875rem;
  outline: none;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

/* Mapa Placeholder */
.map-placeholder {
  border-radius: var(--radius-lg);
  overflow: hidden;
  height: 250px;
}
.map-placeholder img {
  height: 100%;
  object-fit: cover;
}

/* Priority Grid */
.priority-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.75rem;
}
.priority-card {
  border-radius: var(--radius-md);
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;
  cursor: pointer;
}
.priority-card.active {
  box-shadow: 0 10px 20px rgba(0,0,0,0.15);
  transform: translateY(-4px);
}
.p-icon {
  margin-top: auto;
}

.info-alert {
  background-color: #e8ded4;
  padding: 1rem;
  border-radius: var(--radius-md);
  text-align: center;
}

/* Modulo Direito Resumo */
.summary-card {
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  box-shadow: 0 10px 40px rgba(0,0,0,0.04);
}

.summary-item {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.s-img {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-md);
  background-color: #fdfaf6;
  object-fit: cover;
}
.s-details {
  flex: 1;
}

.divider {
  border-bottom: 1px solid var(--color-gray-light);
}
.b-top {
  border-top: 1px solid var(--color-gray-light);
}

.s-row {
  display: flex;
  justify-content: space-between;
}

.btn-full {
  width: 100%;
  justify-content: center;
  padding: 1.25rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  cursor: pointer;
}

/* Pagamento */
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pay-method {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background-color: var(--color-white);
  border-radius: var(--radius-md);
  cursor: pointer;
  border: 2px solid transparent;
}
.pay-method.active {
  border-color: var(--color-text);
}
.radio-wrap {
  display: flex;
  align-items: center;
}

.pay-icon-box {
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.65rem;
  font-weight: 800;
  display: flex;
  align-items: center;
}
</style>
