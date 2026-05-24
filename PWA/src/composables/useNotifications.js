import { ref, computed } from 'vue'

const STORAGE_KEY = 'pwa_notifications'

function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') }
  catch { return [] }
}

function persist(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function groupLabel(iso) {
  const d = new Date(iso)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)
  if (d.toDateString() === today.toDateString()) return 'Hoje'
  if (d.toDateString() === yesterday.toDateString()) return 'Ontem'
  return d.toLocaleDateString('pt-PT', { day: 'numeric', month: 'long' })
}

// Singleton — partilhado por todos os componentes que usam este composable
const notifications = ref(load())

export function useNotifications() {
  const unreadCount = computed(() => notifications.value.filter(n => !n.read).length)

  const groupedNotifications = computed(() => {
    const groups = {}
    for (const n of notifications.value) {
      const label = groupLabel(n.createdAt)
      if (!groups[label]) groups[label] = { label, items: [] }
      groups[label].items.push(n)
    }
    return Object.values(groups)
  })

  function addNotification(type, title, body) {
    const now = new Date()
    const entry = {
      id: now.getTime() + Math.random(),
      type,
      title,
      body,
      time: now.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }),
      createdAt: now.toISOString(),
      read: false
    }
    notifications.value = [entry, ...notifications.value]
    persist(notifications.value)
  }

  function markRead(n) {
    n.read = true
    persist(notifications.value)
  }

  function markAllRead() {
    notifications.value.forEach(n => { n.read = true })
    persist(notifications.value)
  }

  function clearAll() {
    notifications.value = []
    persist([])
  }

  return {
    notifications,
    unreadCount,
    groupedNotifications,
    addNotification,
    markRead,
    markAllRead,
    clearAll
  }
}
