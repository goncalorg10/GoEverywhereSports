<template>
  <div class="chat-card">

    <!-- Header (toggle) -->
    <button class="chat-header" @click="open = !open">
      <div class="chat-header-left">
        <div class="chat-icon-wrap">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <div class="chat-header-text">
          <span class="chat-label">CHAT COM O CLIENTE</span>
          <span class="chat-sublabel" v-if="unread > 0">{{ unread }} nova{{ unread > 1 ? 's' : '' }}</span>
          <span class="chat-sublabel" v-else-if="messages.length > 0">{{ messages.length }} mensagem{{ messages.length !== 1 ? 's' : '' }}</span>
          <span class="chat-sublabel" v-else>Nenhuma mensagem</span>
        </div>
      </div>
      <div class="chat-header-right">
        <span v-if="unread > 0" class="chat-badge">{{ unread }}</span>
        <svg class="chat-chevron" :class="{ 'chat-chevron--up': open }" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A39B91" stroke-width="2.5" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
    </button>

    <!-- Messages + input -->
    <div v-if="open" class="chat-body">
      <div class="msgs" ref="msgsEl">
        <div v-if="messages.length === 0" class="chat-empty">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span>Sem mensagens ainda.</span>
        </div>
        <div
          v-for="msg in messages"
          :key="msg.documentId ?? msg.id"
          class="msg"
          :class="{ 'msg--mine': msg.senderRole === 'courier' }"
        >
          <div class="msg-bubble">{{ msg.text }}</div>
          <span class="msg-ts">{{ fmtTime(msg.createdAt) }}</span>
        </div>
      </div>

      <div class="chat-input-row">
        <input
          v-model="draft"
          class="chat-input"
          placeholder="Mensagem…"
          @keydown.enter.prevent="send"
          :disabled="sending"
        />
        <button class="send-btn" @click="send" :disabled="!draft.trim() || sending">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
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
import { messageService } from '../services/api'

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
.chat-card {
  margin: 0 20px 14px;
  background: #fff;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 2px 14px rgba(0,0,0,0.04);
}

/* Header */
.chat-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: transparent;
  border: none;
  padding: 18px 18px 16px;
  cursor: pointer;
  font-family: inherit;
  gap: 0.75rem;
}

.chat-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.chat-icon-wrap {
  width: 32px; height: 32px;
  background: #2C1A0E;
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

.chat-header-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.chat-label {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: #A39B91;
  display: block;
}

.chat-sublabel {
  font-size: 11px;
  font-weight: 700;
  color: #2C1A0E;
  display: block;
}

.chat-header-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.chat-badge {
  min-width: 18px; height: 18px;
  background: #EF4444;
  color: #fff;
  border-radius: 99px;
  font-size: 9px;
  font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  padding: 0 5px;
}

.chat-chevron { transition: transform 0.2s; }
.chat-chevron--up { transform: rotate(180deg); }

/* Body */
.chat-body {
  border-top: 1px solid #F0EDE8;
}

.msgs {
  height: 220px;
  overflow-y: auto;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  scroll-behavior: smooth;
}

.chat-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #C0B9B0;
  font-size: 11px;
  font-weight: 600;
  text-align: center;
}

/* Bubbles */
.msg {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  max-width: 82%;
}
.msg--mine {
  align-items: flex-end;
  align-self: flex-end;
}

.msg-bubble {
  background: #F5F2EE;
  color: #2C1A0E;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.45;
  padding: 8px 12px;
  border-radius: 16px;
  border-bottom-left-radius: 4px;
  word-break: break-word;
}
.msg--mine .msg-bubble {
  background: #2C1A0E;
  color: #EACFA8;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 4px;
}

.msg-ts {
  font-size: 9px;
  color: #C0B9B0;
  font-weight: 600;
  padding: 0 3px;
}

/* Input */
.chat-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px 14px;
  border-top: 1px solid #F0EDE8;
}

.chat-input {
  flex: 1;
  background: #F5F2EE;
  border: 1.5px solid transparent;
  border-radius: 99px;
  padding: 9px 14px;
  font-size: 13px;
  font-family: inherit;
  color: #2C1A0E;
  outline: none;
  transition: border-color 0.15s;
}
.chat-input:focus { border-color: rgba(44,26,14,0.2); }
.chat-input::placeholder { color: #C0B9B0; }

.send-btn {
  width: 34px; height: 34px;
  flex-shrink: 0;
  background: #2C1A0E;
  border: none;
  border-radius: 50%;
  color: #EACFA8;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: opacity 0.15s;
}
.send-btn:disabled { opacity: 0.35; cursor: not-allowed; }
.send-btn:not(:disabled):hover { opacity: 0.8; }
</style>
