<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="contact-view">
    <!-- Header -->
    <header class="contact-header">
      <div class="header-left">
        <RouterLink to="/tracking" class="back-link">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          <span class="font-bold text-small uppercase ml-2">VOLTAR</span>
        </RouterLink>
        <h1 class="font-black text-body ml-4">Contactar estafeta</h1>
      </div>
      <div class="header-right flex gap-4">
        <button class="icon-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
        </button>
        <button class="icon-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        </button>
      </div>
    </header>

    <!-- Floating Courier Card -->
    <div class="courier-card-wrapper container">
      <div class="courier-card">
        <div class="c-left flex items-center gap-4">
          <div class="c-avatar">
            <img src="https://placehold.co/64x64/fdfaf6/1a1614?text=J&font=Outfit" alt="João Silva" />
            <span class="c-badge">⚡\uFE0E</span>
          </div>
          <div>
            <h2 class="font-black title-small mb-1">João Silva <span class="rating">4.9 ★</span></h2>
            <p class="font-bold opacity-70">A caminho</p>
          </div>
        </div>
        
        <div class="c-right flex items-center gap-6">
          <div class="eta-box">
            <span class="text-xs uppercase font-bold opacity-70 block mb-1">ESTIMATIVA</span>
            <span class="font-bold text-body">Chega em ~15 min</span>
          </div>
          <button class="btn-dark btn-rounded">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span class="ml-2 uppercase">LIGAR AO ESTAFETA</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Chat Area -->
    <div class="chat-container">
      <div class="date-marker">
        <span class="text-xs uppercase font-bold opacity-50">HOJE</span>
      </div>
      
      <!-- Mensagens Recebidas -->
      <div class="msg-row received">
        <div class="msg-bubble">Já estou a caminho!</div>
        <span class="msg-time">14:32</span>
      </div>
      
      <div class="msg-row received">
        <div class="msg-bubble">Chego em 10 minutos.</div>
        <span class="msg-time">14:32</span>
      </div>
      
      <!-- Mensagem Enviada -->
      <div class="msg-row sent mt-8">
        <div class="msg-bubble">Perfeito, obrigado!</div>
        <span class="msg-time">14:35</span>
      </div>
    </div>

    <!-- Input Area -->
    <div class="input-area container">
      <!-- Quick Replies -->
      <div class="quick-replies pb-4">
        <button class="quick-chip">ESTOU À PORTA</button>
        <button class="quick-chip">PODE LIGAR QUANDO CHEGAR</button>
        <button class="quick-chip">DEIXAR NA PORTARIA</button>
        <button class="quick-chip">JÁ DESÇO</button>
      </div>
      
      <div class="chat-input-wrapper">
        <input type="text" placeholder="Escreve uma mensagem..." class="chat-input" />
        <button class="send-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
      </div>
      
      <p class="text-center mt-4 text-xs font-bold opacity-50 uppercase">
        A COMUNICAÇÃO É APENAS PARA ESTA ENTREGA.
      </p>
    </div>

  </div>
</template>

<style scoped>
.contact-view {
  background-color: #f4f0ea;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.ml-2 { margin-left: 0.5rem; }
.ml-4 { margin-left: 1rem; }
.mt-4 { margin-top: 1rem; }
.mt-8 { margin-top: 2rem; }
.pb-4 { padding-bottom: 1rem; }
.text-xs { font-size: 0.75rem; }
.text-small { font-size: 0.875rem; }
.text-body { font-size: 1rem; }
.font-bold { font-weight: 700; }
.font-black { font-weight: 900; }
.uppercase { text-transform: uppercase; }
.flex { display: flex; }
.items-center { align-items: center; }
.gap-4 { gap: 1rem; }
.gap-6 { gap: 1.5rem; }
.block { display: block; }
.text-center { text-align: center; }
.opacity-50 { opacity: 0.5; }
.opacity-70 { opacity: 0.7; }

/* Header */
.contact-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background-color: transparent;
}
.header-left {
  display: flex;
  align-items: center;
}
.back-link {
  display: flex;
  align-items: center;
  color: var(--color-text);
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.2s;
}
.back-link:hover { opacity: 1; }
.icon-btn {
  color: var(--color-text);
  opacity: 0.7;
  cursor: pointer;
}
.icon-btn:hover { opacity: 1; }

/* Courier Card */
.courier-card-wrapper {
  margin-top: 1rem;
}
.courier-card {
  background-color: #c9c5be;
  border-radius: var(--radius-full);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 10px 40px rgba(0,0,0,0.05);
}
.c-avatar {
  position: relative;
}
.c-avatar img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--color-white);
}
.c-badge {
  position: absolute;
  bottom: 0;
  right: 0;
  background-color: var(--color-text);
  color: var(--color-white);
  border-radius: 50%;
  width: 20px;
  height: 20px;
  font-size: 0.5rem;
  display: flex; align-items: center; justify-content: center;
}
.rating {
  font-size: 0.75rem;
  background-color: var(--color-white);
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius-full);
  margin-left: 0.5rem;
  vertical-align: middle;
}
.eta-box {
  background-color: rgba(255,255,255,0.4);
  padding: 0.5rem 1.5rem;
  border-radius: var(--radius-full);
  text-align: right;
}
.btn-rounded {
  border-radius: var(--radius-full);
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  font-weight: 800;
}

/* Chat Area */
.chat-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 2rem 15%;
  overflow-y: auto;
}
.date-marker {
  text-align: center;
  margin-bottom: 2rem;
}
.msg-row {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
  max-width: 70%;
}
.msg-row.received {
  align-self: flex-start;
}
.msg-row.sent {
  align-self: flex-end;
  align-items: flex-end;
}
.msg-bubble {
  padding: 1rem 1.5rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  font-size: 0.875rem;
  box-shadow: 0 4px 10px rgba(0,0,0,0.02);
}
.received .msg-bubble {
  background-color: var(--color-white);
  color: var(--color-text);
  border-bottom-left-radius: 4px;
}
.sent .msg-bubble {
  background-color: #382c24; /* Darker custom shade */
  color: var(--color-white);
  border-bottom-right-radius: 4px;
}
.msg-time {
  font-size: 0.65rem;
  color: rgba(0,0,0,0.3);
  margin-top: 0.5rem;
  padding: 0 0.5rem;
}

/* Input Area */
.input-area {
  padding-bottom: 2rem;
}
.quick-replies {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  scrollbar-width: none;
}
.quick-replies::-webkit-scrollbar { display: none; }
.quick-chip {
  white-space: nowrap;
  background-color: var(--color-white);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--color-text);
  box-shadow: 0 4px 6px rgba(0,0,0,0.02);
  transition: all 0.2s;
}
.quick-chip:hover {
  background-color: var(--color-surface);
}

.chat-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}
.chat-input {
  width: 100%;
  background-color: var(--color-white);
  border: none;
  border-radius: var(--radius-full);
  padding: 1.5rem 2rem;
  font-family: inherit;
  font-size: 1rem;
  box-shadow: 0 10px 40px rgba(0,0,0,0.05);
  outline: none;
}
.chat-input::placeholder {
  color: rgba(0,0,0,0.3);
}
.send-btn {
  position: absolute;
  right: 1rem;
  background-color: var(--color-text);
  color: var(--color-white);
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;
}
.send-btn:hover {
  opacity: 0.8;
}

@media (max-width: 900px) {
  .contact-header { padding: 1rem 1.25rem; }
  .header-left h1 { display: none; }
  .courier-card { flex-direction: column; gap: 1rem; border-radius: var(--radius-lg); text-align: center; padding: 1.25rem; }
  .c-left, .c-right { width: 100%; justify-content: center; flex-wrap: wrap; }
  .eta-box { text-align: center; }
  .chat-container { padding: 1.5rem 5%; }
  .msg-row { max-width: 85%; }
}

@media (max-width: 600px) {
  .header-right .icon-btn:first-child { display: none; }
  .c-right { flex-direction: column; gap: 1rem; }
  .btn-rounded { width: 100%; justify-content: center; padding: 0.85rem 1rem; }
  .chat-container { padding: 1rem 1.25rem; }
  .msg-row { max-width: 90%; }
  .msg-bubble { padding: 0.85rem 1.25rem; font-size: 0.85rem; }
  .chat-input { padding: 1.1rem 4rem 1.1rem 1.25rem; font-size: 0.9rem; }
  .send-btn { width: 2.5rem; height: 2.5rem; right: 0.5rem; }
  .quick-chip { padding: 0.6rem 1.1rem; font-size: 0.7rem; }
  .input-area { padding-bottom: 1.25rem; }
}
</style>
