<script setup>
</script>

<template>
  <div class="tracking-view pb-large container mt-8">
    <div class="text-center mb-8">
      <div class="icon-box mb-4">📍</div>
      <h1 class="store-huge-text" style="font-size: clamp(2rem, 5vw, 4rem); font-weight: 900; letter-spacing: -2px;">ACOMPANHAR ENCOMENDA</h1>
      <p class="text-body opacity-70 mt-2">Segue o estado da tua entrega em tempo real.</p>
    </div>

    <div class="tracking-container">
      
      <!-- Top Bar -->
      <div class="tracking-header flex justify-between items-center bg-surface">
        <div class="flex items-center gap-4">
          <div class="tracking-icon-box">📦</div>
          <div>
            <p class="text-xs uppercase font-bold opacity-50 mb-1">ENCOMENDA #GE-20495</p>
            <h3 class="font-black title-small">Decathlon</h3>
          </div>
        </div>
        <div>
          <span class="status-indicator">● ESTADO: A CAMINHO</span>
        </div>
      </div>

      <!-- Map Area -->
      <div class="map-area">
        <!-- Overlay Widgets -->
        <div class="map-widgets">
          <div class="widget-top-left">
            <p class="text-xs uppercase font-bold opacity-50 mb-1">ENCOMENDA #GE-20495</p>
            <h3 class="font-black title-medium">Decathlon</h3>
          </div>
          
          <div class="widget-top-right arrival-widget">
            <span class="text-xs font-bold opacity-70 uppercase block mb-1">CHEGADA ESTIMADA</span>
            <span class="font-black title-medium flex items-center gap-2"><span class="icon">🕒</span> 15 min</span>
          </div>

          <!-- Distância Tooltip Simulação -->
          <div class="distance-tooltip">
            <div class="flex justify-between mb-2">
              <span class="text-xs uppercase font-bold opacity-50">DISTÂNCIA</span>
              <span class="text-xs font-bold">5.2 km</span>
            </div>
            <div class="flex justify-between mb-2 border-b pb-2">
              <span class="text-xs uppercase font-bold opacity-50">TEMPO ESTIMADO</span>
              <span class="text-xs font-bold">15 min</span>
            </div>
            <div class="pt-2">
              <span class="status-indicator" style="font-size: 0.65rem;">● ESTADO: A CAMINHO</span>
            </div>
          </div>
        </div>
        
        <img src="https://placehold.co/1200x500/a3d1e0/1a1614?text=MAPA+ACOMPANHAMENTO&font=Outfit" alt="Tracking Map" class="map-img" />
      </div>

      <!-- Timeline Area -->
      <div class="timeline-area bg-white">
        <div class="timeline">
          <!-- Passo 1 -->
          <div class="timeline-step completed">
            <div class="step-icon">✓</div>
            <p class="text-xs font-bold uppercase mt-4">PEDIDO CONFIRMADO</p>
          </div>
          
          <div class="timeline-line completed"></div>
          
          <!-- Passo 2 -->
          <div class="timeline-step completed">
            <div class="step-icon">✓</div>
            <p class="text-xs font-bold uppercase mt-4">RECOLHA NA LOJA</p>
          </div>
          
          <div class="timeline-line active"></div>
          
          <!-- Passo 3 -->
          <div class="timeline-step active">
            <div class="step-icon">🚚</div>
            <p class="text-xs font-bold uppercase mt-4">A CAMINHO</p>
          </div>
          
          <div class="timeline-line"></div>
          
          <!-- Passo 4 -->
          <div class="timeline-step">
            <div class="step-icon" style="opacity: 0.3;">🏁</div>
            <p class="text-xs font-bold uppercase mt-4 opacity-30">ENTREGUE</p>
          </div>
        </div>
      </div>

      <!-- Bottom Bar Area -->
      <div class="tracking-footer">
        <div class="flex flex-wrap justify-between items-center">
          
          <div class="priority-info">
            <p class="text-xs uppercase font-bold opacity-50 mb-1">PRIORIDADE</p>
            <h3 class="font-black text-body">Ultra (&lt;60min)</h3>
          </div>
          
          <div class="courier-info flex items-center gap-4">
            <div class="courier-avatar">
              <img src="https://placehold.co/48x48/dcd7d2/1a1614?text=J&font=Outfit" alt="Estafeta João" class="rounded-full w-12 h-12" />
            </div>
            <div>
              <p class="text-xs uppercase font-bold opacity-50 mb-1">ESTAFETA</p>
              <h3 class="font-black text-body">João • 4.9★</h3>
            </div>
          </div>
          
          <div class="actions flex gap-4 items-center">
            <span class="status-badge-gray">● A CAMINHO</span>
            <RouterLink to="/tracking/contactar" class="btn-dark contactar-btn">📞 CONTACTAR ESTAFETA</RouterLink>
          </div>
          
        </div>
      </div>
      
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
.pt-2 { padding-top: 0.5rem; }
.pb-2 { padding-bottom: 0.5rem; }
.text-center { text-align: center; }
.opacity-50 { opacity: 0.5; }
.opacity-70 { opacity: 0.7; }
.opacity-30 { opacity: 0.3; }
.text-xs { font-size: 0.75rem; }
.text-body { font-size: 1rem; }
.font-bold { font-weight: 700; }
.font-black { font-weight: 900; }
.uppercase { text-transform: uppercase; }
.flex { display: flex; }
.flex-wrap { flex-wrap: wrap; }
.items-center { align-items: center; }
.justify-between { justify-content: space-between; }
.gap-2 { gap: 0.5rem; }
.gap-4 { gap: 1rem; }
.block { display: block; }
.rounded-full { border-radius: 50%; }
.w-12 { width: 3rem; }
.h-12 { height: 3rem; }

.icon-box {
  font-size: 3rem;
  display: inline-block;
}

.tracking-container {
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.05);
}

/* Header */
.bg-surface { background-color: #f6f0ea; }
.tracking-header {
  padding: 1.5rem 2rem;
  border-bottom: 1px solid rgba(0,0,0,0.05);
}
.tracking-icon-box {
  width: 3rem;
  height: 3rem;
  background-color: var(--color-white);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.status-indicator {
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Map Area */
.map-area {
  position: relative;
  height: 450px;
  background-color: #a3d1e0;
}
.map-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.map-widgets {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  pointer-events: none;
  padding: 2rem;
}
.widget-top-left {
  position: absolute;
  top: 2rem; left: 2rem;
}
.arrival-widget {
  position: absolute;
  top: 2rem; right: 2rem;
  background-color: var(--color-text);
  color: var(--color-white);
  padding: 1rem 1.5rem;
  border-radius: var(--radius-full);
}
.distance-tooltip {
  position: absolute;
  top: 30%; left: 10%;
  background-color: var(--color-white);
  padding: 1.5rem;
  border-radius: var(--radius-md);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  min-width: 200px;
}
.border-b { border-bottom: 1px solid var(--color-gray-light); }

/* Timeline */
.bg-white { background-color: var(--color-white); }
.timeline-area {
  padding: 3rem 4rem;
}
.timeline {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.timeline-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  width: 120px;
  text-align: center;
}
.step-icon {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  background-color: var(--color-gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  font-weight: 800;
  transition: all 0.3s;
}
.timeline-step.completed .step-icon {
  background-color: var(--color-text);
  color: var(--color-white);
}
.timeline-step.active .step-icon {
  background-color: var(--color-text);
  color: var(--color-white);
  box-shadow: 0 0 0 4px rgba(26, 22, 20, 0.1);
}

.timeline-line {
  flex: 1;
  height: 4px;
  background-color: var(--color-gray-light);
  margin: 0 -30px;
  position: relative;
  top: -20px;
  z-index: 1;
}
.timeline-line.completed {
  background-color: var(--color-text);
}
.timeline-line.active {
  background: linear-gradient(90deg, var(--color-text) 50%, var(--color-gray-light) 50%);
}

/* Footer */
.tracking-footer {
  background-color: #c9c5be;
  padding: 1.5rem 2rem;
}

.status-badge-gray {
  background-color: rgba(0,0,0,0.05);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
}

.contactar-btn {
  text-decoration: none;
  display: inline-block;
}

@media (max-width: 900px) {
  .tracking-header { flex-direction: column; align-items: stretch; gap: 1rem; padding: 1.25rem 1.5rem; }
  .tracking-header > .flex { align-items: center; }
  .map-area { height: 320px; }
  .map-widgets { padding: 1rem; }
  .widget-top-left { top: 1rem; left: 1rem; }
  .widget-top-left .title-medium { font-size: 1.1rem; }
  .arrival-widget { top: 1rem; right: 1rem; padding: 0.65rem 1rem; font-size: 0.8rem; }
  .arrival-widget .title-medium { font-size: 0.95rem; }
  .distance-tooltip { display: none; }
  .timeline-area { padding: 2rem 1.5rem; }
  .timeline { flex-direction: column; gap: 1.25rem; align-items: flex-start; }
  .timeline-step { flex-direction: row; width: 100%; text-align: left; gap: 0.75rem; }
  .timeline-step p { margin-top: 0 !important; }
  .step-icon { width: 2.75rem; height: 2.75rem; font-size: 1rem; }
  .timeline-line { display: none; }
  .tracking-footer { padding: 1.25rem 1.5rem; }
  .tracking-footer .flex.justify-between { flex-direction: column; gap: 1.25rem; align-items: flex-start; }
  .actions { flex-wrap: wrap; width: 100%; }
  .contactar-btn { flex: 1; text-align: center; padding: 0.85rem 1rem; font-size: 0.7rem; }
}

@media (max-width: 600px) {
  .map-area { height: 240px; }
  .widget-top-left { display: none; }
  .arrival-widget { top: 0.75rem; right: 0.75rem; padding: 0.5rem 0.9rem; }
  .arrival-widget .title-medium { font-size: 0.85rem; }
  .courier-info { width: 100%; }
  .actions { gap: 0.5rem; }
  .status-badge-gray { font-size: 0.65rem; padding: 0.4rem 0.75rem; }
}
</style>
