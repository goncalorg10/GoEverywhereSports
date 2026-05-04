<template>
  <div class="app-shell">

    <!-- Sidebar -->
    <aside class="sidebar" :class="{ 'sidebar--collapsed': collapsed }">

      <!-- Logo -->
      <div class="sidebar-logo">
        <span class="sidebar-brand">GoEverywhere</span>
        <p class="sidebar-tagline">SPORTS · LOGISTICS</p>
      </div>

      <!-- Nav -->
      <nav class="sidebar-nav">
        <router-link
          v-for="item in menuItems"
          :key="item.name"
          :to="item.path"
          class="nav-link"
          :class="isActive(item) ? 'nav-link--active' : ''"
        >
          <div v-html="item.icon" class="nav-icon"></div>
          <span class="nav-label">{{ item.name }}</span>
        </router-link>
      </nav>

      <!-- Collapse Toggle -->
      <button class="sidebar-toggle" @click="collapsed = !collapsed" :title="collapsed ? 'Expandir' : 'Colapsar'">
        <svg v-if="!collapsed" width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        <svg v-else width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
        </svg>
      </button>

      <!-- User -->
      <div class="sidebar-user">
        <div class="user-row" @click="logout" title="Terminar sessão">
          <div class="user-avatar">{{ userInitials }}</div>
          <div class="user-info">
            <span class="user-name">{{ userName }}</span>
            <span class="user-role">Sair →</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main -->
    <main class="main-content" :class="{ 'main-content--collapsed': collapsed }">
      <div class="page-wrapper">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const collapsed = ref(false)

const storedUser = JSON.parse(localStorage.getItem('bo_user') || '{}')
const userName = computed(() => storedUser.username || storedUser.email || 'Admin')
const userInitials = computed(() => userName.value.slice(0, 2).toUpperCase())

function logout() {
  localStorage.removeItem('bo_jwt')
  localStorage.removeItem('bo_user')
  router.push('/login')
}

function isActive(item) {
  if (item.path === '/dashboard') return route.path === '/dashboard'
  return route.path.startsWith(item.path)
}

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
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`
  },
  {
    name: 'Estafetas',
    path: '/estafetas',
    icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>`
  },
  {
    name: 'Gestão de Parceiros',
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
/* ── App Shell ────────────────────────────────────────── */
.app-shell {
  display: flex;
  min-height: 100vh;
  background-color: #F5F3EF;
  background-image: repeating-linear-gradient(
    45deg,
    rgba(180,170,160,0.18) 0px,
    rgba(180,170,160,0.18) 1px,
    transparent 1px,
    transparent 22px
  );
  background-size: 22px 22px;
  font-family: 'Inter', sans-serif;
}

/* ── Sidebar ──────────────────────────────────────────── */
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: 210px;
  background-color: #1C1510;
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 1.5rem 0 1.5rem;
  box-shadow: 4px 0 20px rgba(0,0,0,0.2);
  z-index: 100;
  transition: width 0.3s ease;
  overflow: hidden;
}

.sidebar--collapsed {
  width: 64px;
}

.sidebar-logo {
  padding: 0 1.5rem;
  margin-bottom: 2.5rem;
  overflow: hidden;
  white-space: nowrap;
}
.sidebar-brand {
  display: block;
  color: #EACFA8;
  font-weight: 900;
  font-size: 1.125rem;
  letter-spacing: 0.12em;
  margin-bottom: 0.25rem;
  transition: opacity 0.2s ease, width 0.3s ease;
}
.sidebar--collapsed .sidebar-brand {
  opacity: 0;
  width: 0;
  overflow: hidden;
}
.sidebar-tagline {
  font-size: 0.625rem;
  color: #F5F3EF;
  opacity: 0.5;
  letter-spacing: 0.15em;
  font-weight: 500;
  text-transform: uppercase;
  transition: opacity 0.2s ease;
}
.sidebar--collapsed .sidebar-tagline {
  opacity: 0;
}

/* ── Navigation ───────────────────────────────────────── */
.sidebar-nav {
  flex: 1;
  padding: 0 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  overflow-y: auto;
  overflow-x: hidden;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #9ca3af;
  transition: background-color 0.2s, color 0.2s;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
}
.nav-link:hover {
  background-color: rgba(255,255,255,0.05);
  color: #fff;
}
.nav-link--active {
  background-color: rgba(255,255,255,0.1);
  color: #fff;
}
.nav-icon {
  width: 1.25rem;
  height: 1.25rem;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.nav-icon svg { width: 100%; height: 100%; }

.nav-label {
  transition: opacity 0.2s ease, width 0.3s ease;
  overflow: hidden;
}
.sidebar--collapsed .nav-label {
  opacity: 0;
  width: 0;
}

/* ── Collapse Toggle ──────────────────────────────────── */
.sidebar-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0.75rem 0.75rem 0.5rem;
  padding: 0.5rem;
  border-radius: 0.5rem;
  background: rgba(255,255,255,0.05);
  color: #9ca3af;
  border: none;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  flex-shrink: 0;
}
.sidebar-toggle:hover {
  background: rgba(255,255,255,0.1);
  color: #fff;
}

/* ── User Area ────────────────────────────────────────── */
.sidebar-user {
  padding: 1.5rem 1rem 0;
  margin-top: 0.5rem;
  border-top: 1px solid rgba(255,255,255,0.1);
  overflow: hidden;
}
.user-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background-color 0.2s;
}
.user-row:hover { background-color: rgba(255,255,255,0.05); }
.user-avatar {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #f97316, #ea580c);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 0.875rem;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}
.user-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
  transition: opacity 0.2s ease, width 0.3s ease;
  overflow: hidden;
}
.sidebar--collapsed .user-info {
  opacity: 0;
  width: 0;
}
.user-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.user-role {
  font-size: 0.75rem;
  color: #9ca3af;
}

/* ── Main Content ─────────────────────────────────────── */
.main-content {
  margin-left: 210px;
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  transition: margin-left 0.3s ease;
}
.main-content--collapsed {
  margin-left: 64px;
}
.page-wrapper {
  flex: 1;
  padding: 2rem;
}

/* ── Page Transition ──────────────────────────────────── */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<!-- Global styles: applied to all views via .page-header -->
<style>
.page-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(245, 243, 239, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  margin: -2rem -2rem 0 -2rem;
  padding: 1.25rem 2rem;
  border-bottom: 1px solid rgba(0,0,0,0.06);
  margin-bottom: 0;
}
</style>
