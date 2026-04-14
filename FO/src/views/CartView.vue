<script setup>
</script>

<template>
  <div class="cart-view pb-large container mt-4">
    <h1 class="title-medium mb-2 animate-fade-up stagger-1">O teu carrinho</h1>
    <p class="text-body opacity-70 mb-8 animate-fade-up stagger-2">Revê os produtos antes de finalizar a encomenda</p>

    <div class="cart-layout">
      <!-- Lista de Itens -->
      <div class="cart-items animate-fade-up stagger-3">
        <div class="cart-item-card">
          <div class="item-img">
            <img src="https://placehold.co/150x150/fdfaf6/1a1614?text=SHOE&font=Outfit" alt="Sapatilhas" />
          </div>
          <div class="item-info">
            <p class="text-xs uppercase opacity-70 font-bold mb-1">DECATHLON</p>
            <h3 class="font-bold text-body mb-1">Sapatilhas Running Pro X</h3>
            <p class="text-xs opacity-70 mb-4">Tamanho: 41 | Cor: Azul</p>
            
            <div class="item-actions">
              <div class="qty-selector">
                <button class="qty-btn">&minus;</button>
                <span class="qty-number">1</span>
                <button class="qty-btn">&plus;</button>
              </div>
              <button class="remove-btn text-xs font-bold uppercase">
                🗑️ Remover
              </button>
            </div>
          </div>
          <div class="item-price title-small">
            €89,99
          </div>
        </div>
      </div>

      <!-- Sumário -->
      <div class="cart-summary bg-white animate-fade-up stagger-4 shadow-premium">
        <h3 class="font-bold text-body mb-6">Resumo</h3>
        
        <div class="summary-row mb-4">
          <span class="opacity-70 text-small">Subtotal</span>
          <span class="font-bold text-small">€89,99</span>
        </div>
        
        <div class="summary-row mb-6">
          <span class="opacity-70 text-small">Entrega</span>
          <span class="opacity-70 text-small">Calculado no checkout</span>
        </div>
        
        <div class="divider mb-6"></div>
        
        <div class="summary-row mb-8">
          <span class="font-bold text-body">Total</span>
          <span class="title-small">€89,99</span>
        </div>
        
        <RouterLink to="/checkout" class="btn-dark btn-full shadow-dark checkout-btn text-center inline-block">
          Continuar para checkout &rarr;
        </RouterLink>
        
        <p class="text-xs text-center opacity-50 uppercase font-bold mt-6">
          ENVIO GERIDO PELA GOEVERYWHERE
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pb-large { padding-bottom: 6rem; }
.mt-4 { margin-top: 2rem; }
.mt-6 { margin-top: 2rem; }
.mb-1 { margin-bottom: 0.25rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 2rem; }
.mb-8 { margin-bottom: 3rem; }
.text-xs { font-size: 0.75rem; }
.text-small { font-size: 0.875rem; }
.text-body { font-size: 1rem; }
.font-bold { font-weight: 700; }
.uppercase { text-transform: uppercase; }
.opacity-50 { opacity: 0.5; }
.opacity-70 { opacity: 0.7; }
.text-center { text-align: center; }
.bg-white { background-color: var(--color-white); }

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 4rem;
  align-items: start;
}

.cart-item-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: flex;
  gap: 2rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.02);
}

.item-img {
  width: 120px;
  height: 120px;
  background-color: #fdfaf6;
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
}

.item-actions {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.qty-selector {
  display: flex;
  align-items: center;
  border: 1px solid var(--color-surface);
  border-radius: var(--radius-full);
  padding: 0.25rem;
  background-color: #fdfaf6;
}

.qty-btn {
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  opacity: 0.7;
}

.qty-number {
  font-weight: 700;
  width: 1.5rem;
  text-align: center;
  font-size: 0.875rem;
}

.remove-btn {
  color: #c94040;
  opacity: 0.8;
}
.remove-btn:hover {
  opacity: 1;
}

.cart-summary {
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  box-shadow: 0 10px 40px rgba(0,0,0,0.04);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.divider {
  border-bottom: 2px dashed var(--color-surface);
}

.btn-full {
  width: 100%;
  justify-content: center;
  padding: 1.25rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  cursor: pointer;
}

.checkout-btn {
  text-decoration: none;
}
.inline-block { display: inline-block; }
</style>
