<script setup>
</script>

<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="hero-section container">
      <div class="hero-banner">
        <!-- Placeholder for background running man image -->
        <div class="hero-banner-bg" style="background: linear-gradient(135deg, #4a3e38, #1a1614);"></div>
        
        <div class="hero-content">
          <div class="hero-content">
            <h1 class="hero-title animate-fade-up stagger-1">MOVEMOS O QUE<br>PRECISAS,<br>QUANDO PRECISAS.</h1>
            <p class="hero-subtitle animate-fade-up stagger-2">Equipamento de alta performance entregue em menos de 60 minutos. Acesso às melhores lojas desportivas.</p>
            <RouterLink to="/lojas" class="btn-primary cta-btn animate-fade-up stagger-3 shadow-premium">
              ESCOLHER LOJA
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </RouterLink>
          </div>
          <button class="btn-dark btn-outline hero-btn-secondary">
            Como funciona?
          </button>
          
          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-icon">📦</span> 12.000+ <span class="stat-label">entregas na hora</span>
            </div>
            <div class="stat-item">
              <span class="stat-icon">⭐</span> 98% <span class="stat-label">satisfação de clientes</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Metrics section outside hero -->
    <section class="metrics-section container">
      <div class="metrics-grid">
        <div class="metric-card card-light">
          <h3 class="title-medium">12.000+</h3>
          <p class="text-small opacity-70">entregas na hora</p>
        </div>
        <div class="metric-card card-light" style="background-color: var(--color-gray-light);">
          <h3 class="title-medium">98%</h3>
          <p class="text-small opacity-70">satisfação de clientes</p>
        </div>
        <div class="metric-card card-light">
          <h3 class="title-medium">&lt;2h</h3>
          <p class="text-small opacity-70">tempo médio na entrega</p>
        </div>
      </div>
    </section>

    <!-- Lojas Parceiras Preview -->
    <section class="lojas-preview container">
      <div class="section-header">
        <h2 class="title-small">AS NOSSAS LOJAS PARCEIRAS</h2>
        <p class="text-small opacity-70">Compramos nas melhores lojas. Nós tratamos da entrega.</p>
      </div>
      
      <div class="lojas-grid">
        <div class="loja-card card-white">
          <img src="https://placehold.co/200x80/0073B4/FFFFFF?text=DECATHLON&font=Outfit" alt="Decathlon" />
          <div class="loja-link">VER LOJA &rarr;</div>
        </div>
        <div class="loja-card card-white">
          <img src="https://placehold.co/200x80/1a1614/ffffff?text=JD+SPORTS&font=Outfit" alt="JD Sports" />
          <div class="loja-link">VER LOJA &rarr;</div>
        </div>
        <div class="loja-card card-white">
          <img src="https://placehold.co/200x80/e5002b/ffffff?text=SPORTS+DIRECT&font=Outfit" alt="Sports Direct" />
          <div class="loja-link">VER LOJA &rarr;</div>
        </div>
      </div>
      <div class="lojas-more">
        <p class="text-small opacity-70">Mais lojas de desporto serão anunciadas em breve. Fique atento.</p>
      </div>
    </section>

    <!-- Serviços -->
    <section class="servicos-section container">
      <div class="section-header center">
        <h2 class="title-small">OS NOSSOS SERVIÇOS</h2>
        <p class="text-small opacity-70">Temos os serviços de entrega para as suas necessidades de urgência desportiva.</p>
      </div>
      
      <div class="servicos-grid">
        <div class="servico-card card-light" style="background-color: #d6cfc5;">
          <p class="text-small uppercase opacity-70">ECONÓMICO</p>
          <h3 class="title-medium">48h</h3>
          <p class="text-small">Até 3 pontos</p>
          <span class="servico-icon">🚚</span>
        </div>
        <div class="servico-card card-light" style="background-color: #baa89b; color: white;">
          <p class="text-small uppercase opacity-70">STANDARD</p>
          <h3 class="title-medium">24h</h3>
          <p class="text-small">Até 2 locais</p>
          <span class="servico-icon">⏱️</span>
        </div>
        <div class="servico-card card-dark" style="background-color: #8c7e75;">
          <p class="text-small uppercase opacity-70">RÁPIDO</p>
          <h3 class="title-medium">6h</h3>
          <p class="text-small">No próprio dia</p>
          <span class="servico-icon">⚡</span>
        </div>
        <div class="servico-card card-dark" style="background-color: #4a3e38;">
          <p class="text-small uppercase opacity-70">URGENTE</p>
          <h3 class="title-medium">2h</h3>
          <p class="text-small">Imediato Local</p>
          <span class="servico-icon">🔥</span>
        </div>
        <div class="servico-card card-dark">
          <p class="text-small uppercase opacity-70">CRÍTICO</p>
          <h3 class="title-medium">&lt;60min</h3>
          <p class="text-small">MOTO / BIKE</p>
          <span class="servico-icon">🚀</span>
        </div>
      </div>
    </section>

    <!-- Trade Banner -->
    <section class="trade-banner container">
      <div class="trade-banner-inner card-dark">
        <div class="trade-content">
          <h2 class="title-medium">TAMANHO ERRADO?<br>TROCAMOS NO MOMENTO.</h2>
          <p class="text-body opacity-70 mt-4">O nosso estafeta aguarda enquanto experimentas. Se não servir, trazemos de volta à loja ou trocamos por outro tamanho.</p>
          <button class="btn-outline btn-trade mt-6">SABER MAIS &rarr;</button>
        </div>
        <div class="trade-illustration">
          <!-- Placeholder for illustration -->
          <img src="https://placehold.co/300x200/1a1614/baa89b?text=🔄+SHOP+BOXES" alt="Trocas Rápidas" />
        </div>
      </div>
    </section>

    <!-- Zonas e Como Funciona -->
    <section class="zonas-section container">
      <div class="section-header center">
        <h2 class="title-small">ZONAS DE COBERTURA</h2>
        <div class="zonas-tags">
          <span class="zona-tag active">LISBOA</span>
          <span class="zona-tag">PORTO</span>
          <span class="zona-tag">BRAGA</span>
          <span class="zona-tag">GUIMARÃES</span>
        </div>
        <p class="text-small opacity-70 mt-4">A tua ligação urbana de envios rápidos.</p>
      </div>

      <div class="como-funciona">
        <h2 class="title-small center mt-lg">COMO FUNCIONA</h2>
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-icon">01</div>
            <h4 class="font-bold">INSERE O LUGAR</h4>
            <p class="text-small opacity-70 text-center">Para recolher e entregar hoje na mesma hora.</p>
          </div>
          <div class="step-card">
            <div class="step-icon">02</div>
            <h4 class="font-bold">SELECIONA O PRODUTO</h4>
            <p class="text-small opacity-70 text-center">Com o serviço na sua loja online preferida.</p>
          </div>
          <div class="step-card">
            <div class="step-icon">03</div>
            <h4 class="font-bold">ACOMPANHA ON-TIME</h4>
            <p class="text-small opacity-70 text-center">A nossa APP mostra tudo.</p>
          </div>
          <div class="step-card">
            <div class="step-icon">04</div>
            <h4 class="font-bold">DESFRUTA DO LOOK</h4>
            <p class="text-small opacity-70 text-center">Os teus items favoritos que querias hoje.</p>
          </div>
        </div>
      </div>

      <div class="testimonials-grid mt-lg">
        <div class="testimonial-card card-light" style="background-color: #d6cfc5;">
          <div class="stars">★★★★★</div>
          <p class="text-body mt-4">"A melhor experiência. Tinha evento de amanhã e estava sem sapatilhas. Foram impecáveis."</p>
          <div class="author mt-4">
            <strong>RAFAEL SILVA</strong>
          </div>
        </div>
        <div class="testimonial-card card-light">
          <div class="stars">★★★★★</div>
          <p class="text-body mt-4">"O sport style delivery é brilhante. Experimentas em casa sem compromisso. Adoro!"</p>
          <div class="author mt-4">
            <strong>MARTA SANTOS</strong>
          </div>
        </div>
        <div class="testimonial-card card-light" style="background-color: #d6cfc5;">
          <div class="stars">★★★★★</div>
          <p class="text-body mt-4">"Quem diria que podia comprar da JD para minha casa e chegar na hora... 5 estrelas!"</p>
          <div class="author mt-4">
            <strong>LUÍS COSTA</strong>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.hero-section {
  padding-top: 1rem;
}

.hero-banner {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  min-height: 80vh;
  display: flex;
  align-items: center;
  padding: var(--spacing-lg);
  color: var(--color-white);
}

.hero-banner-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 600px;
}

.hero-subtitle {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 1rem;
  opacity: 0.8;
}

.hero-title {
  margin-bottom: 1.5rem;
}

.hero-desc {
  font-size: 1.25rem;
  margin-bottom: 2.5rem;
  opacity: 0.9;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
}

.hero-btn-secondary {
  color: var(--color-white);
  border-color: rgba(255,255,255,0.3);
}
.hero-btn-secondary:hover {
  background-color: var(--color-white);
  color: var(--color-accent);
}

.hero-stats {
  display: flex;
  gap: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
}

.stat-icon {
  margin-right: 0.25rem;
}

.stat-label {
  opacity: 0.7;
}

/* Common Section */
.section-header {
  margin-bottom: 2rem;
}
.section-header.center {
  text-align: center;
}
.mt-4 { margin-top: 1rem; }
.mt-6 { margin-top: 2rem; }
.mt-lg { margin-top: 4rem; }
.opacity-70 { opacity: 0.7; }
.uppercase { text-transform: uppercase; }
.center { text-align: center; }
.font-bold { font-weight: 700; }

/* Metrics */
.metrics-section {
  margin-top: 2rem;
}
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

/* Lojas */
.lojas-preview {
  margin-top: 5rem;
}
.lojas-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}
.loja-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;
}
.loja-card:hover {
  transform: translateY(-4px);
}
.loja-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-bottom: 1px solid var(--color-surface);
}
.loja-link {
  padding: 1.5rem;
  font-weight: 700;
  font-size: 0.875rem;
  text-align: center;
}
.lojas-more {
  text-align: center;
  margin-top: 2rem;
}

/* Serviços */
.servicos-section {
  margin-top: 5rem;
}
.servicos-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
}
.servico-card {
  position: relative;
  overflow: hidden;
  padding: 1.5rem;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  border-radius: var(--radius-md);
  transition: transform 0.2s;
}
.servico-card:hover {
  transform: translateY(-4px);
}
.servico-card p:first-child {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
}
.servico-card .title-medium {
  margin-top: auto;
  line-height: 1;
  margin-bottom: 0.5rem;
}
.servico-icon {
  position: absolute;
  bottom: 1.5rem;
  right: 1.5rem;
  font-size: 1.5rem;
}

/* Trade Banner */
.trade-banner {
  margin-top: 5rem;
}
.trade-banner-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3rem 4rem;
  gap: 2rem;
}
.trade-content {
  flex: 1;
}
.btn-trade {
  border-color: rgba(255,255,255,0.3);
  color: var(--color-white);
}
.btn-trade:hover {
  background-color: var(--color-white);
  color: var(--color-accent);
}
.trade-illustration {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}
.trade-illustration img {
  max-width: 100%;
  border-radius: var(--radius-md);
}

/* Zonas */
.zonas-section {
  margin-top: 5rem;
}
.zonas-tags {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
}
.zona-tag {
  padding: 0.5rem 1.5rem;
  background-color: transparent;
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}
.zona-tag:hover, .zona-tag.active {
  background-color: var(--color-accent);
  color: var(--color-white);
}

/* Steps */
.steps-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  margin-top: 3rem;
}
.step-card {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.step-icon {
  width: 64px;
  height: 64px;
  background-color: var(--color-accent);
  color: var(--color-white);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.25rem;
  margin-bottom: 1.5rem;
}
.step-card h4 {
  margin-bottom: 0.5rem;
}

/* Testimonials */
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
</style>
