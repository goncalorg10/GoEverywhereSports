<script setup>
</script>

<template>
  <div class="account-view pb-large container mt-8">
    <div class="text-center mb-10 animate-fade-up stagger-1">
      <div class="icon-box mb-4">👤</div>
      <h1 class="store-huge-text" style="font-size: clamp(2rem, 5vw, 4rem); font-weight: 900; letter-spacing: -2px;">A MINHA CONTA</h1>
      <p class="text-body opacity-70 mt-2">Gere as tuas informações pessoais</p>
    </div>

    <div class="account-grid">
      <!-- Info Pessoal -->
      <div class="account-card animate-fade-up stagger-2 shadow-premium">
        <h2 class="title-small mb-6 section-title"><span class="icon opacity-50">👤</span> INFORMAÇÃO PESSOAL</h2>
        
        <div class="info-group mb-4">
          <p class="text-xs uppercase font-bold opacity-50 mb-1">NOME COMPLETO</p>
          <p class="font-bold text-body">Ricardo Silva</p>
        </div>
        
        <div class="info-group mb-4">
          <p class="text-xs uppercase font-bold opacity-50 mb-1">EMAIL</p>
          <p class="font-bold text-body">ricardo@example.com</p>
        </div>
        
        <div class="info-group mb-6">
          <p class="text-xs uppercase font-bold opacity-50 mb-1">TELEFONE</p>
          <p class="font-bold text-body">+351 912 345 678</p>
        </div>
        
        <button class="btn-dark btn-full mt-auto">EDITAR DADOS</button>
      </div>

      <!-- Moradas -->
      <div class="account-card animate-fade-up stagger-3 shadow-premium" style="background-color: #dcd7d2;">
        <h2 class="title-small mb-6 section-title"><span class="icon opacity-50">📍</span> MORADAS</h2>
        
        <div class="address-item mb-4">
          <div class="flex justify-between items-start mb-1">
            <p class="text-xs uppercase font-bold opacity-50">CASA (PRINCIPAL)</p>
            <div class="address-actions">
              <button class="text-xs font-bold mr-2 uppercase">EDITAR</button>
              <button class="text-xs font-bold text-danger uppercase">REMOVER</button>
            </div>
          </div>
          <p class="text-sm">Rua das Flores 123, 1200-001 Lisboa</p>
        </div>
        
        <div class="divider mb-4"></div>
        
        <div class="address-item mb-6">
          <div class="flex justify-between items-start mb-1">
            <p class="text-xs uppercase font-bold opacity-50">TRABALHO</p>
            <div class="address-actions">
              <button class="text-xs font-bold mr-2 uppercase">EDITAR</button>
              <button class="text-xs font-bold text-danger uppercase">REMOVER</button>
            </div>
          </div>
          <p class="text-sm">Avenida da Liberdade 45, 1050-001 Lisboa</p>
        </div>
        
        <button class="btn-outline btn-full mt-auto">ADICIONAR NOVA MORADA</button>
      </div>

      <!-- Segurança -->
      <div class="account-card animate-fade-up stagger-4 shadow-premium" style="background-color: #dcd7d2;">
        <h2 class="title-small mb-6 section-title"><span class="icon opacity-50">🛡️\uFE0E</span> SEGURANÇA</h2>
        
        <div class="security-item flex justify-between items-center mb-6">
          <div>
            <p class="font-bold text-body mb-1">Autenticação de dois fatores</p>
            <p class="text-xs uppercase font-bold opacity-50">Proteção extra da conta</p>
          </div>
          <div class="toggle-switch active">
            <div class="toggle-circle"></div>
          </div>
        </div>
        
        <div class="mt-auto">
          <button class="btn-outline btn-full">ALTERAR PALAVRA-PASSE</button>
        </div>
      </div>

      <!-- Pagamentos -->
      <div class="account-card animate-fade-up stagger-5 shadow-premium">
        <h2 class="title-small mb-6 section-title"><span class="icon opacity-50">💳</span> PAGAMENTOS</h2>
        
        <div class="payment-list mb-6">
          <div class="payment-item">
            <div class="flex items-center gap-2">
              <span class="pay-icon-box bg-dark text-white">VISA</span>
              <span class="font-bold">Visa **** 1234</span>
            </div>
            <button class="text-xs font-bold text-danger uppercase">REMOVER</button>
          </div>
          
          <div class="payment-item">
            <div class="flex items-center gap-2">
              <span class="pay-icon-box bg-light">MBW</span>
              <span class="font-bold">MB Way</span>
            </div>
            <button class="text-xs font-bold text-danger uppercase">REMOVER</button>
          </div>
        </div>
        
        <div class="mt-auto">
          <button class="btn-dark btn-full">ADICIONAR MÉTODO</button>
        </div>
      </div>
    </div>
    
    <div class="danger-zone mt-12 text-center">
      <button class="font-black title-small uppercase mr-8" style="letter-spacing:1px;">TERMINAR SESSÃO</button>
      <button class="font-black title-small text-danger uppercase" style="letter-spacing:1px;">ELIMINAR CONTA</button>
    </div>
  </div>
</template>

<style scoped>
.pb-large { padding-bottom: 6rem; }
.mt-8 { margin-top: 3rem; }
.mt-12 { margin-top: 4rem; }
.mb-1 { margin-bottom: 0.25rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 1.5rem; }
.mb-10 { margin-bottom: 3rem; }
.mr-2 { margin-right: 0.5rem; }
.mr-8 { margin-right: 2rem; }
.text-center { text-align: center; }
.opacity-50 { opacity: 0.5; }
.opacity-70 { opacity: 0.7; }
.text-xs { font-size: 0.75rem; }
.text-sm { font-size: 0.875rem; }
.text-body { font-size: 1rem; }
.font-bold { font-weight: 700; }
.font-black { font-weight: 900; }
.uppercase { text-transform: uppercase; }
.flex { display: flex; }
.items-start { align-items: flex-start; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.gap-2 { gap: 0.5rem; }

.text-danger { color: #d63c3c; opacity: 0.8; }
.text-danger:hover { opacity: 1; }

.icon-box {
  font-size: 3rem;
  display: inline-block;
}

.account-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.account-card {
  background-color: #e8ded4;
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-full {
  width: 100%;
  padding: 1.25rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  display: block;
  text-align: center;
  margin-top: auto;
}

.btn-outline {
  background-color: transparent;
  border: 1px solid var(--color-text);
  color: var(--color-text);
}
.btn-outline:hover {
  background-color: var(--color-surface);
}

.divider {
  height: 1px;
  background-color: var(--color-gray-light);
  opacity: 0.5;
}

/* Security Toggle */
.toggle-switch {
  width: 3rem;
  height: 1.5rem;
  background-color: var(--color-gray-light);
  border-radius: var(--radius-full);
  position: relative;
  cursor: pointer;
  transition: all 0.2s;
}
.toggle-switch.active {
  background-color: var(--color-text);
}
.toggle-circle {
  width: 1.1rem;
  height: 1.1rem;
  background-color: var(--color-white);
  border-radius: 50%;
  position: absolute;
  top: 0.2rem;
  left: 0.2rem;
  transition: all 0.2s;
}
.toggle-switch.active .toggle-circle {
  left: calc(100% - 1.3rem);
}

/* Payments */
.payment-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.payment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background-color: var(--color-white);
  border-radius: var(--radius-md);
}

.pay-icon-box {
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.65rem;
  font-weight: 800;
}
.bg-dark { background-color: var(--color-text); }
.text-white { color: var(--color-white); }
.bg-light { background-color: #e4e4e4; }

@media(max-width: 768px) {
  .account-grid {
    grid-template-columns: 1fr;
  }
}
</style>
