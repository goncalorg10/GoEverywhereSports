<template>
  <div class="contact-client-view">
    
    <!-- Header e Card Fixo no Topo -->
    <div class="fixed-top">
      <header class="detail-header">
        <button @click="goBack" class="btn-back">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 12H5"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
        </button>
        <h1 class="header-title">Contactar Cliente</h1>
        <button @click="callClient" class="btn-call">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
        </button>
      </header>

      <div class="info-card-wrapper">
        <div class="info-card">
          <span class="card-label">CLIENTE</span>
          
          <div class="info-row">
            <div class="icon-circle">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div class="row-texts">
              <p class="title-text uppercase">{{ client.nome }}</p>
            </div>
          </div>
          
          <div class="divider"></div>
          
          <div class="info-row">
            <div class="icon-circle">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="row-texts">
              <p class="title-text">{{ client.destino.rua }}</p>
              <p class="subtitle-text">{{ client.destino.complemento }}</p>
            </div>
          </div>
          
          <div class="divider"></div>
          
          <div class="info-row">
            <div class="icon-circle">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.29 7 12 12 20.71 7"></polyline>
                <line x1="12" y1="22" x2="12" y2="12"></line>
              </svg>
            </div>
            <div class="row-texts">
              <p class="title-text">{{ client.produto.nome }}</p>
              <p class="subtitle-text">{{ client.produto.detalhe }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Área Scrollável de Chat -->
    <div class="chat-scroll" ref="chatScrollContainer">
      <div class="messages-list">
        <div 
          v-for="msg in messages" 
          :key="msg.id" 
          :class="['message-wrapper', msg.tipo === 'enviada' ? 'sent' : 'received']"
        >
          <div class="message-bubble">{{ msg.texto }}</div>
          <span class="message-time">{{ msg.hora }}</span>
        </div>
      </div>
    </div>

    <!-- Base Fixa (Respostas Rápidas + Input) -->
    <div class="fixed-bottom">
      <div class="quick-replies">
        <button 
          v-for="reply in quickReplies" 
          :key="reply" 
          class="reply-pill"
          @click="insertReply(reply)"
        >
          {{ reply }}
        </button>
      </div>

      <div class="input-area">
        <input 
          type="text" 
          v-model="newMessage" 
          placeholder="Escrever mensagem..." 
          @keyup.enter="sendMessage"
          class="chat-input"
        >
        <button @click="sendMessage" class="btn-send" :disabled="!newMessage.trim()">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const chatScrollContainer = ref(null)
const newMessage = ref('')

// Dados simulados
const client = ref({
  nome: 'JOÃO COSTA',
  destino: { rua: 'Av. Liberdade 190', complemento: 'Apartamento 4C • Destino' },
  produto: { nome: 'Sapatilhas Running', detalhe: 'Tamanho 42 • Caixa Média' }
})

const messages = ref([
  { id: 1, texto: 'Já estou a caminho!', tipo: 'enviada', hora: '14:32' },
  { id: 2, texto: 'Chego em 10 minutos.', tipo: 'enviada', hora: '14:32' },
  { id: 3, texto: 'Perfeito, obrigado!', tipo: 'recebida', hora: '14:35' }
])

const quickReplies = ['ESTOU À PORTA', 'A CAMINHO', 'NÃO ATENDE']

// Funções
const goBack = () => {
  router.go(-1)
}

const callClient = () => {
  window.open('tel:+351912345678')
}

const scrollToBottom = () => {
  if (chatScrollContainer.value) {
    chatScrollContainer.value.scrollTop = chatScrollContainer.value.scrollHeight
  }
}

const insertReply = (reply) => {
  newMessage.value = reply
}

const sendMessage = () => {
  if (!newMessage.value.trim()) return
  
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  
  messages.value.push({
    id: Date.now(),
    texto: newMessage.value.trim(),
    tipo: 'enviada',
    hora: `${hours}:${minutes}`
  })
  
  newMessage.value = ''
  
  // Garantir o scroll depois que o DOM renderizar a nova mensagem
  nextTick(() => {
    scrollToBottom()
  })
}

onMounted(() => {
  scrollToBottom()
})
</script>

<style scoped>
.contact-client-view {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: var(--cor-fundo);
  overflow: hidden;
}

.fixed-top {
  flex-shrink: 0;
  background-color: var(--cor-fundo);
  z-index: 10;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
}

.detail-header .btn-back {
  width: 44px;
  height: 44px;
  background-color: #FFFFFF;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  color: var(--cor-texto-principal);
  flex-shrink: 0;
  transition: background-color 0.2s;
  padding: 0;
}

.detail-header .btn-call {
  width: 44px;
  height: 44px;
  background-color: transparent;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
  transition: background-color 0.2s;
  padding: 0;
}

.detail-header .btn-back:hover {
  background-color: #f9f9f9;
}

.detail-header .btn-call:hover {
  background-color: rgba(0,0,0,0.05);
  border-radius: 50%;
}

.detail-header .header-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--cor-texto-principal);
}

.info-card-wrapper {
  padding: 0 24px 16px;
}

.info-card {
  background-color: #D9D4CC;
  border-radius: 16px;
  padding: 16px;
}

.info-card .card-label {
  font-size: 11px;
  font-weight: 800;
  color: var(--cor-texto-secundario);
  margin-bottom: 12px;
  display: block;
  letter-spacing: 0.5px;
}

.info-card .divider {
  height: 1px;
  background-color: rgba(255, 255, 255, 0.4);
  margin: 12px 0;
}

.info-card .info-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.info-card .info-row .icon-circle {
  width: 40px;
  height: 40px;
  background-color: #F0EDE8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
}

.info-card .info-row .row-texts .title-text {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 2px;
}

.info-card .info-row .row-texts .title-text.uppercase {
  text-transform: uppercase;
}

.info-card .info-row .row-texts .subtitle-text {
  font-size: 13px;
  color: var(--cor-texto-secundario);
}

.chat-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 8px 24px;
}

.chat-scroll::-webkit-scrollbar {
  width: 0px;
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message-wrapper {
  display: flex;
  flex-direction: column;
  max-width: 80%;
}

.message-wrapper.sent {
  align-self: flex-end;
  align-items: flex-end;
}

.message-wrapper.sent .message-bubble {
  background-color: var(--cor-primaria);
  color: #FFFFFF;
  border-radius: 18px 18px 4px 18px;
}

.message-wrapper.received {
  align-self: flex-start;
  align-items: flex-start;
}

.message-wrapper.received .message-bubble {
  background-color: #FFFFFF;
  color: var(--cor-texto-principal);
  border-radius: 18px 18px 18px 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.03);
}

.message-wrapper .message-bubble {
  padding: 12px 16px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
  word-break: break-word;
}

.message-wrapper .message-time {
  font-size: 11px;
  color: var(--cor-texto-secundario);
  margin-top: 6px;
  font-weight: 700;
}

.fixed-bottom {
  flex-shrink: 0;
  background-color: var(--cor-fundo);
  padding: 8px 24px 24px;
}

.quick-replies {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 12px;
  margin-bottom: 4px;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.quick-replies::-webkit-scrollbar {
  display: none;
}

.quick-replies .reply-pill {
  background-color: #EAE3D6;
  border: none;
  border-radius: 50px;
  padding: 10px 16px;
  font-size: 12px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  white-space: nowrap;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.2s;
}

.quick-replies .reply-pill:hover {
  background-color: #DCD5CB;
}

.input-area {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: #FFFFFF;
  border-radius: 50px;
  padding: 8px 8px 8px 20px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.05);
}

.input-area .chat-input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 15px;
  font-weight: 600;
  color: var(--cor-texto-principal);
  outline: none;
}

.input-area .chat-input::placeholder {
  color: #A39B91;
  font-weight: 500;
}

.input-area .btn-send {
  padding: 0;
  width: 42px;
  height: 42px;
  background-color: var(--cor-primaria);
  border-radius: 50%;
  border: none;
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s, opacity 0.2s;
}

.input-area .btn-send:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.input-area .btn-send:not(:disabled):hover {
  background-color: #1a0f08;
}
</style>
