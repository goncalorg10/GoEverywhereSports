<template>
  <router-view />
  <Teleport to="body">
    <BottomNav v-if="activeTab" :active="activeTab" />
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BottomNav from './components/BottomNav.vue'

const route = useRoute()

const PUBLIC_PATHS = ['/', '/register', '/forgot-password', '/verify-code', '/new-password', '/password-success']

const activeTab = computed(() => {
  const p = route.path
  if (PUBLIC_PATHS.includes(p)) return null
  if (p.startsWith('/history')) return 'historico'
  if (p.startsWith('/profile') || p.startsWith('/notifications')) return 'perfil'
  return 'entregas'
})
</script>

<style>
/* Estilos globais definidos no main.scss */
</style>
