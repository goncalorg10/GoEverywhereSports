<template>
  <div class="notifications-view">
    <header class="detail-header">
      <button @click="goBack" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 12H5"/>
          <polyline points="12 19 5 12 12 5"/>
        </svg>
      </button>
      <h1 class="header-title">NOTIFICAÇÕES</h1>
      <div class="header-actions">
        <button v-if="hasUnread" class="btn-action" @click="markAllRead">
          Ler todas
        </button>
        <button v-if="notifications.length > 0" class="btn-action btn-clear" @click="clearAll">
          Limpar tudo
        </button>
      </div>
    </header>
    <div class="header-separator"></div>

    <main class="content-scroll">
      <!-- Lista vazia -->
      <div v-if="notifications.length === 0" class="empty-state">
        <div class="empty-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </div>
        <p class="empty-title">Sem notificações</p>
        <p class="empty-sub">Quando houver novidades aparecem aqui.</p>
      </div>

      <!-- Notificações agrupadas -->
      <template v-else>
        <div v-for="group in groupedNotifications" :key="group.label" class="group">
          <span class="group-label">{{ group.label }}</span>

          <div
            v-for="n in group.items"
            :key="n.id"
            class="notif-card"
            :class="{ unread: !n.read }"
            @click="markRead(n)"
          >
            <div class="notif-icon-circle" :class="n.type">
              <!-- Nova entrega -->
              <svg v-if="n.type === 'delivery'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="1" y="3" width="15" height="13"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
              <!-- Mensagem -->
              <svg v-else-if="n.type === 'message'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              <!-- Sistema -->
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>

            <div class="notif-body">
              <p class="notif-title">{{ n.title }}</p>
              <p class="notif-sub">{{ n.body }}</p>
              <span class="notif-time">{{ n.time }}</span>
            </div>

            <span v-if="!n.read" class="unread-dot"></span>
          </div>
        </div>
      </template>
    </main>

    <BottomNav active="entregas" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()

const goBack = () => router.go(-1)

// Notificações de exemplo (serão substituídas por dados reais do Strapi)
const initialNotifications = [
  {
    id: 1,
    type: 'delivery',
    title: 'Nova entrega atribuída',
    body: 'Foi-te atribuída uma entrega do DECATHLON para o Porto.',
    time: 'Agora mesmo',
    read: false,
    group: 'Hoje'
  },
  {
    id: 2,
    type: 'message',
    title: 'Mensagem do cliente',
    body: 'João Costa: "Estou em casa, pode subir ao 4.º andar."',
    time: 'Há 12 min',
    read: false,
    group: 'Hoje'
  },
  {
    id: 3,
    type: 'system',
    title: 'Entrega confirmada',
    body: 'A entrega #8492 foi registada com sucesso no sistema.',
    time: 'Há 1h',
    read: true,
    group: 'Hoje'
  },
  {
    id: 4,
    type: 'delivery',
    title: 'Nova entrega atribuída',
    body: 'Foi-te atribuída uma entrega do JD Sports para Lisboa.',
    time: 'Ontem às 18:30',
    read: true,
    group: 'Ontem'
  },
  {
    id: 5,
    type: 'system',
    title: 'Avaliação recebida',
    body: 'O cliente João Costa avaliou a tua entrega com 5 estrelas ⭐',
    time: 'Ontem às 15:10',
    read: true,
    group: 'Ontem'
  }
]

const notifications = ref([])

onMounted(() => {
  const saved = localStorage.getItem('notifications_data')
  if (saved) {
    notifications.value = JSON.parse(saved)
  } else {
    // Primeira vez: carrega os mocks e guarda
    notifications.value = initialNotifications
    localStorage.setItem('notifications_data', JSON.stringify(initialNotifications))
  }
})

// Persistir sempre que houver mudanças
watch(notifications, (newVal) => {
  localStorage.setItem('notifications_data', JSON.stringify(newVal))
}, { deep: true })

const hasUnread = computed(() => notifications.value.some(n => !n.read))

const groupedNotifications = computed(() => {
  const groups = {}
  for (const n of notifications.value) {
    if (!groups[n.group]) groups[n.group] = { label: n.group, items: [] }
    groups[n.group].items.push(n)
  }
  return Object.values(groups)
})

const markRead = (n) => { n.read = true }

const markAllRead = () => {
  notifications.value.forEach(n => n.read = true)
}

const clearAll = () => {
  if (confirm('Tem a certeza que deseja remover todas as notificações?')) {
    notifications.value = []
  }
}
</script>

<style scoped>
.notifications-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background-color: #EAE6DF;
  padding-bottom: 110px;
}

/* ── Header ── */
.detail-header {
  padding: 24px 20px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #EAE6DF;
}

.btn-back {
  width: 40px;
  height: 40px;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  color: #2C1A0E;
}

.header-title {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: #2C1A0E;
  letter-spacing: 0.5px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-action {
  background: none;
  border: none;
  font-size: 13px;
  font-weight: 700;
  color: #8C867C;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
}

.btn-clear {
  color: #E53935;
}

.header-separator {
  height: 1px;
  background-color: #DCD8D1;
  width: 100%;
}

/* ── Conteúdo ── */
.content-scroll {
  flex: 1;
  padding: 20px 20px 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* ── Estado vazio ── */
.empty-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 80px 0;
}

.empty-icon {
  width: 80px;
  height: 80px;
  background-color: #E0DDD6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #A39B91;
  margin-bottom: 8px;
}

.empty-title {
  font-size: 18px;
  font-weight: 800;
  color: #2C1A0E;
}

.empty-sub {
  font-size: 14px;
  color: #8C867C;
  text-align: center;
}

/* ── Grupos ── */
.group { display: flex; flex-direction: column; gap: 10px; }

.group-label {
  font-size: 11px;
  font-weight: 800;
  color: #8C867C;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* ── Card de notificação ── */
.notif-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  cursor: pointer;
  position: relative;
  transition: transform 0.1s ease, background-color 0.2s;
}

.notif-card:active { transform: scale(0.98); }

.notif-card.unread {
  background-color: #FFFFFF;
  box-shadow: 0 4px 12px rgba(0,0,0,0.04);
}

/* Ícone tipo */
.notif-icon-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #FFFFFF;
}

.notif-icon-circle.delivery { background-color: #2C1A0E; }
.notif-icon-circle.message  { background-color: #5C3D2E; }
.notif-icon-circle.system   { background-color: #A39B91; }

/* Texto */
.notif-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.notif-title {
  font-size: 14px;
  font-weight: 800;
  color: #2C1A0E;
  line-height: 1.3;
}

.notif-sub {
  font-size: 13px;
  color: #5C5852;
  line-height: 1.4;
}

.notif-time {
  font-size: 11px;
  color: #A39B91;
  font-weight: 600;
  margin-top: 4px;
}

/* Ponto de não lido */
.unread-dot {
  width: 8px;
  height: 8px;
  background-color: #2C1A0E;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 6px;
}
</style>
