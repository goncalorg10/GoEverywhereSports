<template>
  <div class="chat-panel" :class="{ 'chat-panel--open': open }">

    <!-- Toggle header -->
    <button class="chat-toggle" @click="open = !open">
      <div class="ct-left">
        <div class="ct-icon">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <div>
          <span class="ct-title">Chat com o Estafeta</span>
          <span class="ct-sub" v-if="unread > 0">{{ unread }} nova{{ unread > 1 ? 's' : '' }} mensagem{{ unread > 1 ? 's' : '' }}</span>
          <span class="ct-sub" v-else-if="messages.length > 0">{{ messages.length }} mensagem{{ messages.length !== 1 ? 's' : '' }}</span>
          <span class="ct-sub" v-else>Sem mensagens ainda</span>
        </div>
      </div>
      <div class="ct-right">
        <span v-if="unread > 0" class="ct-badge">{{ unread }}</span>
        <svg class="ct-chevron" :class="{ 'ct-chevron--up': open }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
    </button>

    <!-- Chat body -->
    <div v-if="open" class="chat-body">
      <div class="msgs" ref="msgsEl">
        <div v-if="messages.length === 0" class="chat-empty">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <p>Inicia uma conversa com o estafeta.</p>
        </div>
        <div
          v-for="msg in messages"
          :key="msg.documentId ?? msg.id"
          class="msg"
          :class="{ 'msg--mine': msg.senderRole === 'client' }"
        >
          <div class="msg-bubble">{{ msg.text }}</div>
          <span class="msg-ts">{{ fmtTime(msg.createdAt) }}</span>
        </div>
      </div>

      <div class="chat-input-row">
        <input
          v-model="draft"
          class="chat-input"
          placeholder="Escreve uma mensagem…"
          @keydown.enter.prevent="send"
          :disabled="sending"
        />
        <button class="send-btn" @click="send" :disabled="!draft.trim() || sending">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { messageService } from '@/services/api'

const props = defineProps({
  orderId: { type: String, required: true }
})

const open     = ref(false)
const messages = ref([])
const draft    = ref('')
const sending  = ref(false)
const unread   = ref(0)
const msgsEl   = ref(null)

let lastCount = 0
let pollTimer = null

async function loadMessages() {
  try {
    const res = await messageService.getMessages(props.orderId)
    const newMsgs = res.data || []
    if (newMsgs.length > lastCount) {
      if (!open.value) unread.value += newMsgs.length - lastCount
      lastCount = newMsgs.length
    }
    messages.value = newMsgs
    if (open.value) scrollBottom()
  } catch {}
}

function scrollBottom() {
  nextTick(() => {
    if (msgsEl.value) msgsEl.value.scrollTop = msgsEl.value.scrollHeight
  })
}

watch(open, (val) => {
  if (val) {
    unread.value = 0
    scrollBottom()
  }
})

async function send() {
  const text = draft.value.trim()
  if (!text || sending.value) return
  sending.value = true
  try {
    const res = await messageService.sendMessage(props.orderId, text)
    draft.value = ''
    messages.value = [...messages.value, res.data]
    lastCount++
    scrollBottom()
  } catch (e) {
    console.error('Chat send error:', e)
  } finally {
    sending.value = false
  }
}

function fmtTime(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
}

onMounted(() => {
  loadMessages()
  pollTimer = setInterval(loadMessages, 3000)
})

onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer)
})
</script>

<style scoped>
.chat-panel {
  border: 1px solid rgba(0,0,0,0.08);
  border-radius: 14px;
  overflow: hidden;
  margin-top: auto;
}

/* Toggle */
.chat-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f8f6f3;
  border: none;
  padding: 0.875rem 1rem;
  cursor: pointer;
  font-family: inherit;
  gap: 0.75rem;
  transition: background 0.15s;
}
.chat-toggle:hover { background: #f0ede8; }

.ct-left {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-width: 0;
}

.ct-icon {
  width: 30px; height: 30px;
  background: #1a1614;
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: #fff;
  flex-shrink: 0;
}

.ct-title {
  display: block;
  font-size: 0.72rem;
  font-weight: 800;
  color: #1a1614;
  letter-spacing: 0.2px;
}
.ct-sub {
  display: block;
  font-size: 0.6rem;
  color: rgba(0,0,0,0.35);
  font-weight: 600;
}

.ct-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.ct-badge {
  min-width: 18px; height: 18px;
  background: #e53e3e;
  color: #fff;
  border-radius: 99px;
  font-size: 0.55rem;
  font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  padding: 0 5px;
}

.ct-chevron {
  color: rgba(0,0,0,0.35);
  transition: transform 0.2s;
}
.ct-chevron--up { transform: rotate(180deg); }

/* Body */
.chat-body {
  background: #fff;
  border-top: 1px solid rgba(0,0,0,0.07);
}

.msgs {
  height: 200px;
  overflow-y: auto;
  padding: 0.875rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  scroll-behavior: smooth;
}

.chat-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-align: center;
  color: rgba(0,0,0,0.25);
  font-size: 0.7rem;
  font-weight: 600;
  padding: 1rem;
}

/* Message bubbles */
.msg {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  max-width: 80%;
}
.msg--mine {
  align-items: flex-end;
  align-self: flex-end;
}

.msg-bubble {
  background: #f0ede8;
  color: #1a1614;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.45;
  padding: 7px 11px;
  border-radius: 14px;
  border-bottom-left-radius: 4px;
  word-break: break-word;
}
.msg--mine .msg-bubble {
  background: #1a1614;
  color: #fff;
  border-bottom-left-radius: 14px;
  border-bottom-right-radius: 4px;
}

.msg-ts {
  font-size: 0.55rem;
  color: rgba(0,0,0,0.3);
  font-weight: 600;
  padding: 0 2px;
}

/* Input row */
.chat-input-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 0.875rem;
  border-top: 1px solid rgba(0,0,0,0.07);
  background: #fafaf9;
}

.chat-input {
  flex: 1;
  background: #f0ede8;
  border: 1px solid transparent;
  border-radius: 99px;
  padding: 8px 14px;
  font-size: 0.78rem;
  font-family: inherit;
  color: #1a1614;
  outline: none;
  transition: border-color 0.15s;
}
.chat-input:focus { border-color: rgba(26,22,20,0.25); }
.chat-input::placeholder { color: rgba(0,0,0,0.3); }

.send-btn {
  width: 32px; height: 32px;
  flex-shrink: 0;
  background: #1a1614;
  border: none;
  border-radius: 50%;
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: opacity 0.15s;
}
.send-btn:disabled { opacity: 0.35; cursor: not-allowed; }
.send-btn:not(:disabled):hover { opacity: 0.8; }
</style>
