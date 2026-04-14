<template>
  <div class="flex min-h-screen bg-[#F5F3EF] font-sans">
    
    <!-- Sidebar -->
    <aside class="fixed top-0 left-0 h-full w-[210px] bg-[#1C1510] text-white flex flex-col pt-6 pb-6 shadow-xl z-10 transition-all duration-300">
      
      <!-- Logo Área -->
      <div class="px-6 mb-10">
        <!-- Logo temporário -->
        <div class="flex items-center gap-2 mb-2">
          <div class="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <span class="font-bold text-lg tracking-wide">GoEverywhere</span>
        </div>
        <p class="text-xs text-[#F5F3EF] opacity-70 tracking-widest font-medium uppercase">SPORTS - Logistics</p>
      </div>

      <!-- Navigation Menu -->
      <nav class="flex-1 px-3 space-y-1 overflow-y-auto">
        <router-link
          v-for="item in menuItems"
          :key="item.name"
          :to="item.path"
          class="flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 group"
          :class="[
            $route.path.startsWith(item.path) && item.path !== '/' || ($route.path === '/dashboard' && item.path === '/dashboard')
              ? 'bg-orange-500/10 text-orange-400'
              : 'text-gray-400 hover:bg-white/5 hover:text-white'
          ]"
        >
          <!-- Ícone Dinâmico Usando SVG String -->
          <div v-html="item.icon" class="w-5 h-5 mr-3 flex-shrink-0" :class="[
            $route.path.startsWith(item.path) && item.path !== '/' || ($route.path === '/dashboard' && item.path === '/dashboard')
              ? 'text-orange-400' 
              : 'text-gray-500 group-hover:text-gray-300'
          ]"></div>
          {{ item.name }}
        </router-link>
      </nav>

      <!-- User Profile at bottom -->
      <div class="px-4 pt-6 mt-2 border-t border-white/10">
        <div class="flex items-center gap-3 w-full px-2 py-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
          <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold flex-shrink-0 shadow-md">
            AD
          </div>
          <div class="flex flex-col min-w-0">
            <span class="text-sm font-semibold text-white truncate">Administrador</span>
            <span class="text-xs text-gray-400 truncate">Gestor</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="ml-[210px] flex-1 flex flex-col min-h-screen relative overflow-hidden">
      <!-- The router view fills the content -->
      <div class="flex-1 p-8">
        <transition name="fade" mode="out-in">
          <router-view />
        </transition>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const menuItems = [
  {
    name: 'Visão Geral',
    path: '/dashboard',
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>`
  },
  {
    name: 'Encomendas',
    path: '/encomendas',
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>`
  },
  {
    name: 'Monitorização',
    path: '/monitorizacao',
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 0m2 0h2a2 2 0 002-2v-3m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>`
  },
  {
    name: 'Estafetas',
    path: '/estafetas',
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>`
  },
  {
    name: 'Parceiros',
    path: '/parceiros',
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>`
  },
  {
    name: 'Definições',
    path: '/definicoes',
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>`
  }
]
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
