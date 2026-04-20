<script setup>
</script>

<template>
  <div class="orders-view pb-large container mt-8">
    <div class="text-center mb-8">
      <div class="icon-box mb-4">📦</div>
      <h1 class="store-huge-text" style="font-size: clamp(2rem, 5vw, 4rem); font-weight: 900; letter-spacing: -2px;">AS MINHAS ENCOMENDAS</h1>
      <p class="text-body opacity-70 mt-2">Acompanha o histórico das tuas encomendas já entregues.</p>
    </div>

    <!-- Filtros -->
    <div class="filters-bar mb-8 flex justify-between">
      <div class="search-wrap">
        <span class="icon">🔍</span>
        <input type="text" placeholder="Pesquisar encomenda..." class="search-input" />
      </div>
      
      <div class="sort-wrap">
        <span class="text-xs uppercase font-bold opacity-70 mr-2">ORDENAR POR: </span>
        <select class="sort-select font-bold text-small">
          <option>Mais recentes</option>
          <option>Mais antigas</option>
          <option>Valor maior</option>
        </select>
      </div>
    </div>

    <!-- Lista de Encomendas -->
    <div class="orders-list">
      
      <!-- Encomenda 1 -->
      <div class="order-card">
        <div class="order-logo">
          <img src="/images/logos/logo-decathlon.png" alt="Decathlon" class="rounded-full" />
        </div>
        
        <div class="order-info">
          <p class="text-xs uppercase font-bold opacity-50 mb-1">ENCOMENDA #GE-20451</p>
          <h3 class="title-small font-black mb-1">LOJA: DECATHLON</h3>
          <p class="text-xs font-bold opacity-50 mb-4">DATA: 12 OUT 2024</p>
          
          <ul class="order-items text-xs font-bold opacity-70">
            <li>• Sapatilhas Running Pro X</li>
            <li>• T-shirt Tech Knit</li>
          </ul>
        </div>
        
        <div class="order-status text-center hidden-mobile">
          <span class="status-badge success"><span class="badge-icon">✔️</span> ENTREGUE</span>
        </div>
        
        <div class="order-actions text-right">
          <h2 class="title-medium mb-4" style="line-height:1;">€124,89</h2>
          <button class="btn-dark btn-sm">Ver detalhes &rarr;</button>
        </div>
      </div>

      <!-- Encomenda 2 -->
      <div class="order-card">
        <div class="order-logo">
          <img src="/images/logos/logo-jd.png" alt="JD Sports" class="rounded-full" />
        </div>
        
        <div class="order-info">
          <p class="text-xs uppercase font-bold opacity-50 mb-1">ENCOMENDA #GE-20463</p>
          <h3 class="title-small font-black mb-1">LOJA: JD SPORTS</h3>
          <p class="text-xs font-bold opacity-50 mb-4">DATA: 05 OUT 2024</p>
          
          <ul class="order-items text-xs font-bold opacity-70">
            <li>• Calças Jogging Urban</li>
            <li>• Casaco Corta-Vento</li>
            <li class="opacity-50">+1 PRODUTO</li>
          </ul>
        </div>
        
        <div class="order-status text-center hidden-mobile">
          <span class="status-badge success"><span class="badge-icon">✔️</span> ENTREGUE</span>
        </div>
        
        <div class="order-actions text-right">
          <h2 class="title-medium mb-4" style="line-height:1;">€98,50</h2>
          <button class="btn-dark btn-sm">Ver detalhes &rarr;</button>
        </div>
      </div>

      <!-- Encomenda 3 -->
      <div class="order-card">
        <div class="order-logo">
          <img src="/images/logos/logo-sports_direct.png" alt="Sports Direct" class="rounded-full" style="border: 1px solid #eee;" />
        </div>
        
        <div class="order-info">
          <p class="text-xs uppercase font-bold opacity-50 mb-1">ENCOMENDA #GE-20440</p>
          <h3 class="title-small font-black mb-1">LOJA: SPORTS DIRECT</h3>
          <p class="text-xs font-bold opacity-50 mb-4">DATA: 28 SET 2024</p>
          
          <ul class="order-items text-xs font-bold opacity-70">
            <li>• Mochila Performance</li>
            <li>• Garrafa Térmica</li>
          </ul>
        </div>
        
        <div class="order-status text-center hidden-mobile">
          <span class="status-badge success"><span class="badge-icon">✔️</span> ENTREGUE</span>
        </div>
        
        <div class="order-actions text-right">
          <h2 class="title-medium mb-4" style="line-height:1;">€62,00</h2>
          <button class="btn-dark btn-sm">Ver detalhes &rarr;</button>
        </div>
      </div>

    </div>

    <!-- Botão Carregar Mais -->
    <div class="text-center mt-8">
      <button class="btn-dark mx-auto" style="padding: 1.25rem 3rem;">CARREGAR MAIS ENCOMENDAS</button>
    </div>
  </div>
</template>

<style scoped>
.pb-large { padding-bottom: 6rem; }
.mt-4 { margin-top: 1rem; }
.mt-8 { margin-top: 3rem; }
.mb-1 { margin-bottom: 0.25rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-8 { margin-bottom: 2rem; }
.text-center { text-align: center; }
.opacity-50 { opacity: 0.5; }
.opacity-70 { opacity: 0.7; }
.text-xs { font-size: 0.75rem; }
.text-body { font-size: 1rem; }
.font-bold { font-weight: 700; }
.font-black { font-weight: 900; }
.uppercase { text-transform: uppercase; }
.flex { display: flex; }
.justify-between { justify-content: space-between; }
.rounded-full { border-radius: 50%; }
.mx-auto { margin-left: auto; margin-right: auto; }

.icon-box {
  font-size: 3rem;
  display: inline-block;
}

.filters-bar {
  display: flex;
  align-items: center;
}

.search-wrap {
  position: relative;
  width: 100%;
  max-width: 400px;
}

.search-wrap .icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  opacity: 0.5;
}

.search-input {
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border-radius: var(--radius-full);
  border: none;
  background-color: var(--color-white);
  font-family: inherit;
  box-shadow: 0 4px 10px rgba(0,0,0,0.02);
}

.sort-wrap {
  display: flex;
  align-items: center;
  background-color: var(--color-white);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-full);
}

.sort-select {
  border: none;
  background: transparent;
  outline: none;
  cursor: pointer;
  font-family: inherit;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Os cartões usam a cor do mockup E8DED4 */
.order-card {
  background-color: #e8ded4; 
  border-radius: var(--radius-lg);
  padding: 2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.01);
}

.order-logo img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  background-color: var(--color-white);
}

.order-info {
  flex: 1;
}

.order-items li {
  margin-bottom: 0.25rem;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
}
.status-badge.success {
  background-color: #c9ebd8;
  color: #1a1614;
}

.order-actions {
  min-width: 150px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-end;
}

.btn-sm {
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
}

.order-logo img {
  object-fit: contain;
  padding: 0.35rem;
}

@media (max-width: 900px) {
  .filters-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }
  .search-wrap { max-width: none; }
  .sort-wrap { align-self: flex-start; }
  .order-card {
    flex-wrap: wrap;
    gap: 1rem;
    padding: 1.5rem;
  }
  .hidden-mobile { display: none; }
  .order-actions { min-width: 0; width: 100%; flex-direction: row; justify-content: space-between; align-items: center; }
  .order-actions h2 { margin-bottom: 0; }
}

@media (max-width: 600px) {
  .order-card {
    padding: 1.25rem;
    gap: 0.75rem;
  }
  .order-logo img { width: 56px; height: 56px; }
  .order-info { min-width: 0; flex-basis: calc(100% - 72px); }
  .order-actions h2 { font-size: 1.25rem; }
  .btn-sm { padding: 0.6rem 1rem; font-size: 0.7rem; }
}
</style>
