<script setup>
</script>

<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="hero-section container">
      <div class="hero-banner">
        <div class="hero-banner-bg"></div>

        <div class="hero-content">
          <div class="hero-badge animate-fade-up stagger-1">
            <span class="badge-dot"></span>
            3 LOJAS PARCEIRAS · ENTREGA EXPRESSA ATÉ 2H | FLASH ATÉ 30MIN
          </div>

          <h1 class="hero-title animate-fade-up stagger-2">MOVE FAST.<br>WEAR BETTER.</h1>
          <p class="hero-subtitle animate-fade-up stagger-3">
            Escolhe na Decathlon, JD ou Sports Direct. Nós<br>entregamos em menos de 2 horas.
          </p>

          <div class="hero-actions animate-fade-up stagger-4">
            <RouterLink to="/lojas" class="btn-hero-primary">
              Explorar Catálogo
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </RouterLink>
            <button class="btn-hero-outline">Como funciona?</button>
          </div>

          <div class="hero-social animate-fade-up stagger-5">
            <span class="social-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.2 8.2 0 0 0 4.8 1.54V6.78a4.85 4.85 0 0 1-1.03-.09z"/></svg>
              TIKTOK
            </span>
            <span class="social-sep">□</span>
            <span class="social-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              INSTAGRAM
            </span>
            <span class="social-sep">□</span>
            <span class="social-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.116 8.583l-1.616 7.618c-.12.544-.444.677-.9.42l-2.49-1.833-1.2 1.155c-.133.133-.244.244-.5.244l.178-2.533 4.6-4.155c.2-.178-.044-.277-.31-.1L6.444 14.3l-2.467-.767c-.536-.167-.545-.535.112-.789l9.623-3.712c.444-.162.834.1.404.551z"/></svg>
              PINTEREST
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="stats-bar">
      <div class="container stats-inner">
        <div class="stat-col">
          <h3 class="stat-number">12.000+</h3>
          <p class="stat-label">ENTREGAS EFETUADAS</p>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-col">
          <h3 class="stat-number">98%</h3>
          <p class="stat-label">SATISFAÇÃO DE CLIENTES</p>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-col">
          <h3 class="stat-number">&lt;2h</h3>
          <p class="stat-label">TEMPO MÉDIO ENTREGA</p>
        </div>
      </div>
    </section>

    <!-- Lojas Parceiras -->
    <section class="lojas-preview container">
      <div class="section-header">
        <h2 class="section-title-text">AS NOSSAS LOJAS PARCEIRAS</h2>
        <p class="section-subtitle">Compra nas tuas lojas favoritas. Nós tratamos da entrega.</p>
      </div>

      <div class="home-lojas-grid">
        <RouterLink to="/lojas/decathlon" class="home-loja-card">
          <div class="home-loja-logo">
            <img src="/images/logos/logo-decathlon.png" alt="Decathlon" style="max-width:60%;max-height:60%;" />
          </div>
          <div class="home-loja-body">
            <p class="loja-tag-line">
              <span class="loja-tag-green">★ ENTREGA DISPONÍVEL</span>
            </p>
            <p class="loja-category-line">DESPORTO & OUTDOOR</p>
            <span class="loja-cta">
              Ver loja
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </span>
          </div>
        </RouterLink>

        <RouterLink to="/lojas/jd-sports" class="home-loja-card">
          <div class="home-loja-logo">
            <img src="/images/logos/logo-jd.png" alt="JD Sports" />
          </div>
          <div class="home-loja-body">
            <p class="loja-tag-line">
              <span class="loja-tag-green">★ ENTREGA DISPONÍVEL</span>
            </p>
            <p class="loja-category-line">SNEAKERS & STREETWEAR</p>
            <span class="loja-cta">
              Ver loja
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </span>
          </div>
        </RouterLink>

        <RouterLink to="/lojas/sports-direct" class="home-loja-card">
          <div class="home-loja-logo">
            <img src="/images/logos/logo-sports_direct.png" alt="Sports Direct" />
          </div>
          <div class="home-loja-body">
            <p class="loja-tag-line">
              <span class="loja-tag-green">★ ENTREGA DISPONÍVEL</span>
            </p>
            <p class="loja-category-line">EQUIPAMENTO & VESTUÁRIO</p>
            <span class="loja-cta">
              Ver loja
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </span>
          </div>
        </RouterLink>
      </div>

      <div class="lojas-more-text">
        <span>MAIS PARCEIROS EM BREVE — ÉS UMA LOJA E QUERES ADERIR?</span>
        <a href="#" class="lojas-contacta">
          CONTACTA-NOS
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </a>
      </div>
    </section>

    <!-- Serviços -->
    <section class="servicos-section container">
      <div class="section-header center">
        <h2 class="section-title-text">OS NOSSOS SERVIÇOS</h2>
        <p class="section-subtitle">Escolhe a velocidade certa para a tua encomenda. O preço é calculado automaticamente.</p>
      </div>

      <div class="servicos-grid">
        <div class="servico-card" style="background-color: #dcd7d2;">
          <p class="serv-label">ECONÓMICA</p>
          <h3 class="serv-time">48h</h3>
          <p class="serv-price">€0 + €0.40/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
          </span>
        </div>

        <div class="servico-card" style="background-color: #bba898;">
          <p class="serv-label">STANDARD</p>
          <h3 class="serv-time">24h</h3>
          <p class="serv-price">€3.00 + €0.50/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </span>
        </div>

        <div class="servico-card serv-mid" style="background-color: #8c7e75; color: white;">
          <p class="serv-label">EXPRESS</p>
          <h3 class="serv-time">6h</h3>
          <p class="serv-price">€10.00 + €0.65/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/></svg>
          </span>
        </div>

        <div class="servico-card" style="background-color: #4a3e38; color: white;">
          <p class="serv-label">FLASH</p>
          <h3 class="serv-time">2h</h3>
          <p class="serv-price">€15.00 + €0.80/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </span>
        </div>

        <div class="servico-card serv-ultra" style="background-color: #1a1614; color: white;">
          <p class="serv-label">ULTRA</p>
          <h3 class="serv-time">&lt;60min</h3>
          <p class="serv-price">€20.00 + €1/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
          </span>
        </div>
      </div>
    </section>

    <!-- Trade Banner -->
    <section class="trade-banner container">
      <div class="trade-banner-inner">
        <div class="trade-content">
          <h2 class="trade-title">TAMANHO ERRADO?<br>TROCAMOS NO MOMENTO.</h2>
          <p class="trade-desc">O nosso estafeta aguarda enquanto experimentas. Se não servir, verificamos o stock e trazemos o novo par em tempo recorde.</p>
          <button class="btn-trade">SABER MAIS →</button>
        </div>
        <div class="trade-illustration">
          <img src="/images/heroes/troca.png" alt="Trocas Rápidas" />
        </div>
      </div>
    </section>

    <!-- Zonas de Cobertura -->
    <section class="zonas-section container">
      <div class="section-header center">
        <h2 class="section-title-text">ZONAS DE COBERTURA</h2>
        <div class="zonas-tags">
          <span class="zona-tag active">LISBOA</span>
          <span class="zona-tag">PORTO</span>
          <span class="zona-tag">BRAGA</span>
          <span class="zona-tag">GUIMARÃES</span>
        </div>
        <p class="section-subtitle mt-sm">★ A expandir para novas cidades em 2026</p>
      </div>
    </section>

    <!-- Como Funciona -->
    <section class="como-funciona container">
      <div class="section-header center">
        <h2 class="section-title-text">COMO FUNCIONA</h2>
      </div>

      <div class="steps-grid">
        <div class="step-card">
          <div class="step-number">01</div>
          <h4 class="step-name">ESCOLHE A LOJA</h4>
          <p class="step-desc">Decathlon, JD ou Sports Direct — escolhe onde queres comprar.</p>
        </div>
        <div class="step-card">
          <div class="step-number">02</div>
          <h4 class="step-name">SELECIONA O PRODUTO</h4>
          <p class="step-desc">Escolhe o artigo, tamanho e cor diretamente na plataforma.</p>
        </div>
        <div class="step-card">
          <div class="step-number">03</div>
          <h4 class="step-name">DEFINE A PRIORIDADE</h4>
          <p class="step-desc">De Standard a Ultra — tu decides a velocidade.</p>
        </div>
        <div class="step-card">
          <div class="step-number">04</div>
          <h4 class="step-name">RECEBE EM CASA</h4>
          <p class="step-desc">O estafeta recebe a entrega. Toca no momento se não precisares.</p>
        </div>
      </div>
    </section>

    <!-- Testemunhos -->
    <section class="testimonials-section container">
      <div class="testimonials-grid">
        <div class="testimonial-card" style="background-color: #d6cfc5;">
          <div class="stars">★★★★★</div>
          <p class="testimonial-text">"Precisava de uns ténis novos para a prova de amanhã. Chegaram em 45 minutos. Inacreditável."</p>
          <div class="testimonial-author">
            <div class="author-avatar">RS</div>
            <div>
              <strong class="author-name">RICARDO SILVA</strong>
              <p class="author-role">Maratonista amador</p>
            </div>
          </div>
        </div>

        <div class="testimonial-card" style="background-color: #e8ded4;">
          <div class="stars">★★★★★</div>
          <p class="testimonial-text">"O serviço de troca no momento é um game changer. Nunca mais compro online noutro lado."</p>
          <div class="testimonial-author">
            <div class="author-avatar">MC</div>
            <div>
              <strong class="author-name">MARTA COSTA</strong>
              <p class="author-role">Personal Trainer</p>
            </div>
          </div>
        </div>

        <div class="testimonial-card" style="background-color: #d6cfc5;">
          <div class="stars">★★★★★</div>
          <p class="testimonial-text">"Qualidade curada. Só marcas de topo e uma entrega que respeita o nosso tempo."</p>
          <div class="testimonial-author">
            <div class="author-avatar">TB</div>
            <div>
              <strong class="author-name">TIAGO BENTO</strong>
              <p class="author-role">Jogador de futebol</p>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* Hero */
.hero-section {
  padding-top: 1rem;
}

.hero-banner {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  min-height: 78vh;
  display: flex;
  align-items: flex-end;
  padding: 4rem;
  color: var(--color-white);
}

.hero-banner-bg {
  position: absolute;
  inset: 0;
  background-image: url('/images/heroes/hero-runner.png');
  background-size: cover;
  background-position: center right;
  z-index: 1;
}

.hero-banner-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(15,10,5,0.92) 40%, rgba(15,10,5,0.3) 100%);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 600px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: var(--radius-full);
  padding: 0.4rem 1rem;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 1.5rem;
}

.badge-dot {
  width: 6px;
  height: 6px;
  background-color: #4ade80;
  border-radius: 50%;
  flex-shrink: 0;
}

.hero-title {
  font-size: clamp(3.5rem, 7vw, 7rem);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.04em;
  margin-bottom: 1.5rem;
}

.hero-subtitle {
  font-size: 1rem;
  font-weight: 500;
  opacity: 0.75;
  line-height: 1.5;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.btn-hero-primary {
  background-color: var(--color-white);
  color: var(--color-accent);
  padding: 0.9rem 1.75rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  font-size: 0.875rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
}
.btn-hero-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}

.btn-hero-outline {
  background-color: transparent;
  color: var(--color-white);
  padding: 0.9rem 1.75rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  font-size: 0.875rem;
  border: 1px solid rgba(255,255,255,0.35);
  transition: background-color 0.2s;
}
.btn-hero-outline:hover {
  background-color: rgba(255,255,255,0.1);
}

.hero-social {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  opacity: 0.5;
}

.social-item {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.social-sep {
  opacity: 0.4;
}

/* Stats Bar */
.stats-bar {
  background-color: var(--color-surface);
  margin: 1.5rem 0;
}

.stats-inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  align-items: center;
  padding: 2rem 0;
}

.stat-col {
  text-align: center;
  padding: 1rem;
}

.stat-number {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  opacity: 0.6;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background-color: var(--color-gray-light);
}

/* Lojas Preview */
.lojas-preview {
  margin-top: 5rem;
}

.section-header {
  margin-bottom: 2.5rem;
}

.section-header.center {
  text-align: center;
}

.section-title-text {
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.section-subtitle {
  font-size: 0.9rem;
  opacity: 0.6;
  font-weight: 500;
}

.mt-sm { margin-top: 0.75rem; }

.home-lojas-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.home-loja-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  text-decoration: none;
  color: var(--color-text);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  box-shadow: 0 4px 16px rgba(0,0,0,0.04);
}

.home-loja-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(0,0,0,0.08);
}

.home-loja-logo {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  overflow: hidden;
}

.home-loja-logo img {
  max-width: 75%;
  max-height: 75%;
  object-fit: contain;
  image-rendering: high-quality;
}

.home-loja-body {
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.loja-tag-line {
  font-size: 0;
}

.loja-tag-green {
  font-size: 0.7rem;
  font-weight: 700;
  color: #2a7a4f;
  letter-spacing: 0.5px;
}

.loja-category-line {
  font-size: 0.7rem;
  font-weight: 700;
  opacity: 0.5;
  letter-spacing: 1px;
}

.loja-cta {
  font-size: 0.8rem;
  font-weight: 800;
  margin-top: 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.lojas-more-text {
  text-align: center;
  margin-top: 2rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  opacity: 0.5;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.lojas-contacta {
  color: var(--color-text);
  font-weight: 800;
  opacity: 1;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}
.lojas-contacta:hover { text-decoration: underline; }

/* Serviços */
.servicos-section {
  margin-top: 5rem;
}

.servicos-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
  margin-top: 2rem;
}

.servico-card {
  position: relative;
  border-radius: var(--radius-md);
  padding: 1.5rem 1.25rem;
  min-height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  transition: transform 0.2s;
  cursor: pointer;
}

.servico-card:hover {
  transform: translateY(-4px);
}

.serv-label {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.65;
  margin-bottom: 0.5rem;
}

.serv-time {
  font-size: clamp(2rem, 3vw, 2.5rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.04em;
  margin-bottom: 0.5rem;
}

.serv-price {
  font-size: 0.75rem;
  font-weight: 600;
  opacity: 0.6;
}

.serv-icon {
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
  opacity: 0.7;
}

/* Trade Banner */
.trade-banner {
  margin-top: 5rem;
}

.trade-banner-inner {
  background-color: var(--color-accent);
  color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
}

.trade-title {
  font-size: clamp(1.75rem, 3vw, 2.75rem);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 1rem;
}

.trade-desc {
  font-size: 0.95rem;
  opacity: 0.7;
  line-height: 1.6;
  margin-bottom: 2rem;
  max-width: 480px;
}

.btn-trade {
  background: transparent;
  color: var(--color-white);
  border: 1px solid rgba(255,255,255,0.4);
  padding: 0.9rem 2rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  font-size: 0.875rem;
  letter-spacing: 0.5px;
  transition: all 0.2s;
}
.btn-trade:hover {
  background: var(--color-white);
  color: var(--color-accent);
}

.trade-illustration {
  flex-shrink: 0;
}

.trade-illustration img {
  width: 300px;
  border-radius: var(--radius-md);
  opacity: 0.85;
}

/* Zonas */
.zonas-section {
  margin-top: 5rem;
}

.zonas-tags {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.zona-tag {
  padding: 0.5rem 1.5rem;
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 800;
  cursor: pointer;
  letter-spacing: 1px;
  transition: all 0.2s;
}

.zona-tag:hover,
.zona-tag.active {
  background-color: var(--color-accent);
  color: var(--color-white);
}

/* Como Funciona */
.como-funciona {
  margin-top: 5rem;
}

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
  text-align: center;
}

.step-number {
  width: 64px;
  height: 64px;
  background-color: var(--color-accent);
  color: var(--color-white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 1.25rem;
  margin-bottom: 1.5rem;
}

.step-name {
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  margin-bottom: 0.75rem;
}

.step-desc {
  font-size: 0.8rem;
  opacity: 0.6;
  line-height: 1.5;
}

/* Testimonials */
.testimonials-section {
  margin-top: 5rem;
  padding-bottom: 4rem;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.testimonial-card {
  border-radius: var(--radius-lg);
  padding: 2rem;
}

.stars {
  color: #c8a950;
  font-size: 1rem;
  margin-bottom: 1rem;
  letter-spacing: 2px;
}

.testimonial-text {
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  opacity: 0.85;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.author-avatar {
  width: 36px;
  height: 36px;
  background-color: var(--color-accent);
  color: var(--color-white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  font-weight: 800;
  flex-shrink: 0;
}

.author-name {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  display: block;
}

.author-role {
  font-size: 0.7rem;
  opacity: 0.55;
  margin-top: 0.15rem;
}

@media (max-width: 1024px) {
  .servicos-grid { grid-template-columns: repeat(3, 1fr); }
  .hero-banner { padding: 3rem 2.5rem; min-height: 70vh; }
}

@media (max-width: 900px) {
  .hero-banner { padding: 2.5rem 1.75rem; min-height: 60vh; border-radius: var(--radius-md); }
  .hero-banner-bg::after { background: linear-gradient(to right, rgba(15,10,5,0.92) 55%, rgba(15,10,5,0.55) 100%); }
  .hero-title { font-size: clamp(2.5rem, 9vw, 4.5rem); }
  .hero-subtitle br { display: none; }
  .hero-actions { flex-wrap: wrap; }
  .hero-actions .btn-hero-primary,
  .hero-actions .btn-hero-outline { flex: 1; min-width: 160px; justify-content: center; text-align: center; }
  .hero-social { flex-wrap: wrap; gap: 0.5rem; }

  .stats-inner { grid-template-columns: 1fr 1fr; row-gap: 1.5rem; padding: 1.5rem 0; }
  .stat-divider { display: none; }

  .home-lojas-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
  .lojas-preview,
  .servicos-section,
  .trade-banner,
  .zonas-section,
  .como-funciona,
  .testimonials-section { margin-top: 3.5rem; }

  .servicos-grid { grid-template-columns: repeat(2, 1fr); }

  .trade-banner-inner { flex-direction: column-reverse; padding: 2.5rem; gap: 2rem; text-align: center; }
  .trade-desc { max-width: none; margin-left: auto; margin-right: auto; }
  .trade-illustration img { width: 240px; }

  .steps-grid { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }

  .testimonials-grid { grid-template-columns: 1fr; }

  .zonas-tags { flex-wrap: wrap; }
}

@media (max-width: 600px) {
  .hero-banner { padding: 2rem 1.25rem; min-height: 520px; align-items: flex-end; }
  .hero-badge { font-size: 0.6rem; padding: 0.35rem 0.85rem; }
  .hero-title { font-size: clamp(2.2rem, 11vw, 3.5rem); }
  .hero-subtitle { font-size: 0.9rem; }
  .hero-actions { gap: 0.6rem; }
  .hero-actions .btn-hero-primary,
  .hero-actions .btn-hero-outline { padding: 0.8rem 1.25rem; font-size: 0.8rem; }

  .stats-inner { grid-template-columns: 1fr; }
  .stat-col { padding: 0.5rem; }

  .home-lojas-grid { grid-template-columns: 1fr; }
  .home-loja-logo { height: 100px; }

  .servicos-grid { grid-template-columns: 1fr 1fr; gap: 0.75rem; }
  .servico-card { min-height: 180px; padding: 1.25rem 1rem; }
  .serv-time { font-size: 1.6rem; }

  .trade-banner-inner { padding: 2rem 1.5rem; }
  .trade-illustration img { width: 200px; }

  .steps-grid { grid-template-columns: 1fr; gap: 1.5rem; }
  .step-number { width: 52px; height: 52px; margin-bottom: 1rem; }

  .testimonial-card { padding: 1.5rem; }
  .testimonial-text { font-size: 0.9rem; }

  .zona-tag { padding: 0.45rem 1.1rem; font-size: 0.7rem; }
  .lojas-more-text { flex-direction: column; gap: 0.5rem; }
}
</style>
