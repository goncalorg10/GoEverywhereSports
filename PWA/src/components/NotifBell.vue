<template>
  <button class="notif-bell-btn" @click="router.push('/notifications')">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
    <span v-if="unreadCount > 0" class="notif-bell-badge">{{ unreadCount > 9 ? '9+' : unreadCount }}</span>
  </button>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useNotifications } from '../composables/useNotifications'

const router = useRouter()
const { unreadCount } = useNotifications()
</script>

<style scoped>
.notif-bell-btn {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #2C1A0E;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  flex-shrink: 0;
  transition: transform 0.1s ease;
}

.notif-bell-btn:active {
  transform: scale(0.92);
}

.notif-bell-badge {
  position: absolute;
  top: -3px;
  right: -3px;
  background: #EF4444;
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  line-height: 1;
  border: 2px solid #2C1A0E;
}
</style>
