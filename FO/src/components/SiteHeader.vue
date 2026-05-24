<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { isLoggedIn, currentUser, logout } from '@/stores/auth'
import { cartCount } from '@/stores/cart'
import { statsService } from '@/services/api'

const deliveryCount = ref(0)

const showDropdown = ref(false)
const showMobileMenu = ref(false)

const route = useRoute()
const router = useRouter()

watch(() => route.fullPath, () => {
  showDropdown.value = false
  showMobileMenu.value = false
})

function handleLogout() {
  logout()
  showDropdown.value = false
  router.push('/')
}

function onClickOutside(e) {
  if (!e.target.closest('.user-dropdown-container')) {
    showDropdown.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', onClickOutside)
  statsService.deliveryCount().then(r => {
    deliveryCount.value = r.meta?.pagination?.total ?? 0
  }).catch(() => {})
})
onBeforeUnmount(() => document.removeEventListener('click', onClickOutside))
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <!-- Logo -->
      <RouterLink to="/" class="logo">
        <img src="/images/logos/goeverywhere.png" alt="GoEverywhere" class="header-logo" />
      </RouterLink>

      <!-- Desktop Nav -->
      <nav class="main-nav">
        <RouterLink to="/" active-class="active" exact>INÍCIO</RouterLink>
        <RouterLink to="/lojas" active-class="active">LOJAS</RouterLink>
        <RouterLink to="/sobre-nos" active-class="active">SOBRE NÓS</RouterLink>
      </nav>

      <!-- Actions -->
      <div class="header-actions">
        <!-- Search -->
        <button class="icon-btn hide-on-mobile" aria-label="Pesquisar">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </button>

        <!-- Cart -->
        <RouterLink to="/carrinho" class="icon-btn cart-btn" aria-label="Carrinho">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
        </RouterLink>

        <!-- User: Logged In -->
        <div v-if="isLoggedIn" class="user-dropdown-container hide-on-mobile">
          <button class="user-trigger" @click.stop="showDropdown = !showDropdown">
            <span class="user-name">{{ currentUser?.name?.split(' ')[0]?.toUpperCase() || 'CONTA' }}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
          </button>

          <Transition name="dropdown">
            <div v-if="showDropdown" class="dropdown-menu">
              <RouterLink to="/conta" class="dropdown-item">
                <span class="d-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </span>
                A MINHA CONTA
              </RouterLink>

              <RouterLink to="/encomendas" class="dropdown-item">
                <span class="d-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                </span>
                AS MINHAS ENCOMENDAS
              </RouterLink>

              <RouterLink to="/tracking" class="dropdown-item">
                <span class="d-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                TRACKING
              </RouterLink>

              <div class="dropdown-divider"></div>

              <button class="dropdown-item logout-btn" @click="handleLogout">
                <span class="d-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                </span>
                TERMINAR SESSÃO
              </button>
            </div>
          </Transition>
        </div>

        <!-- User: Not Logged In -->
        <RouterLink v-else to="/login" class="btn-login hide-on-mobile">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          LOGIN
        </RouterLink>

        <!-- Mobile hamburger -->
        <button class="icon-btn hamburger-btn show-on-mobile" aria-label="Menu" @click="showMobileMenu = !showMobileMenu">
          <svg v-if="!showMobileMenu" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
        </button>
      </div>
    </div>

    <!-- Ticker -->
    <div class="ticker-strip">
      <div class="ticker-track">
        <span class="ticker-item">DECATHLON</span>
        <span class="ticker-sep">✦</span>
        <span class="ticker-item">JD SPORTS</span>
        <span class="ticker-sep">✦</span>
        <span class="ticker-item">SPORTS DIRECT</span>
        <span class="ticker-sep">✦</span>
        <span class="ticker-item">ENTREGAS EM MENOS DE 1 HORA</span>
        <span class="ticker-sep">✦</span>
        <span class="ticker-item">{{ deliveryCount > 0 ? deliveryCount.toLocaleString('pt-PT') : '12.000' }} ENTREGAS</span>
        <span class="ticker-sep">✦</span>
        <span class="ticker-item">DECATHLON</span>
        <span class="ticker-sep">✦</span>
        <span class="ticker-item">JD SPORTS</span>
        <span class="ticker-sep">✦</span>
        <span class="ticker-item">SPORTS DIRECT</span>
        <span class="ticker-sep">✦</span>
        <span class="ticker-item">ENTREGAS EM MENOS DE 1 HORA</span>
        <span class="ticker-sep">✦</span>
        <span class="ticker-item">{{ deliveryCount > 0 ? deliveryCount.toLocaleString('pt-PT') : '12.000' }} ENTREGAS</span>
        <span class="ticker-sep">✦</span>
      </div>
    </div>

    <!-- Mobile menu drawer -->
    <Transition name="drawer">
      <div v-if="showMobileMenu" class="mobile-menu">
        <RouterLink to="/" class="mobile-link" exact-active-class="mobile-active">INÍCIO</RouterLink>
        <RouterLink to="/lojas" class="mobile-link" active-class="mobile-active">LOJAS</RouterLink>
        <RouterLink to="/sobre-nos" class="mobile-link" active-class="mobile-active">SOBRE NÓS</RouterLink>
        <div class="mobile-sep"></div>
        <template v-if="isLoggedIn">
          <RouterLink to="/conta" class="mobile-link">A MINHA CONTA</RouterLink>
          <RouterLink to="/encomendas" class="mobile-link">ENCOMENDAS</RouterLink>
          <RouterLink to="/tracking" class="mobile-link">TRACKING</RouterLink>
          <button class="mobile-link mobile-logout" @click="handleLogout">TERMINAR SESSÃO</button>
        </template>
        <RouterLink v-else to="/login" class="mobile-link mobile-login">LOGIN</RouterLink>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  padding: 1.25rem 0 0;
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(244, 240, 234, 0.75);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s;
}

.header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.logo {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.header-logo {
  height: 34px;
  width: auto;
  object-fit: contain;
}

.main-nav {
  display: flex;
  gap: 2.5rem;
}

.main-nav a {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-text);
  opacity: 0.5;
  transition: opacity 0.25s;
  padding-bottom: 4px;
  text-decoration: none;
  position: relative;
}

.main-nav a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--color-text);
  border-radius: 1px;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.main-nav a:hover {
  opacity: 0.85;
}

.main-nav a:hover::after {
  transform: scaleX(1);
}

.main-nav a.active {
  opacity: 1;
}

.main-nav a.active::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.icon-btn {
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.75;
  transition: opacity 0.2s;
  text-decoration: none;
}
.icon-btn:hover {
  opacity: 1;
}

.cart-btn {
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -7px;
  right: -7px;
  background-color: var(--color-accent);
  color: var(--color-white);
  font-size: 0.55rem;
  font-weight: 800;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
}

.btn-login {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--color-accent);
  color: var(--color-white);
  padding: 0.6rem 1.25rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-decoration: none;
  transition: opacity 0.2s;
}
.btn-login:hover { opacity: 0.85; }

.user-dropdown-container {
  position: relative;
}

.user-trigger {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  cursor: pointer;
  padding: 0.4rem 0.75rem;
  border-radius: var(--radius-full);
  transition: background-color 0.2s;
}
.user-trigger:hover {
  background-color: var(--color-surface);
}

.user-name {
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.5px;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.5rem);
  right: 0;
  background-color: var(--color-white);
  border-radius: var(--radius-md);
  box-shadow: 0 12px 48px rgba(0,0,0,0.1);
  padding: 0.5rem 0;
  min-width: 220px;
  display: flex;
  flex-direction: column;
  z-index: 110;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1.25rem;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--color-text);
  text-decoration: none;
  transition: background-color 0.15s;
}
.dropdown-item:hover {
  background-color: var(--color-surface);
}

.d-icon {
  display: flex;
  opacity: 0.6;
}

.dropdown-divider {
  height: 1px;
  background-color: var(--color-surface);
  margin: 0.25rem 0;
}

.logout-btn {
  background: none;
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: left;
  font-family: inherit;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.show-on-mobile { display: none; }
.hamburger-btn { padding: 0.25rem; }

.mobile-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: var(--color-bg);
  border-top: 1px solid var(--color-surface);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
  display: flex;
  flex-direction: column;
  padding: 0.5rem 0;
}

.mobile-link {
  padding: 1rem 1.5rem;
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--color-text);
  text-decoration: none;
  opacity: 0.7;
  text-align: left;
  border: none;
  background: none;
  font-family: inherit;
  cursor: pointer;
}
.mobile-link:hover, .mobile-active { opacity: 1; background-color: var(--color-surface); }
.mobile-login { color: var(--color-white); background-color: var(--color-accent); margin: 0.5rem 1.5rem; border-radius: var(--radius-full); text-align: center; opacity: 1; padding: 0.85rem 1rem; }
.mobile-logout { color: #c94040; opacity: 0.85; }
.mobile-sep { height: 1px; background-color: var(--color-surface); margin: 0.5rem 0; }

.drawer-enter-active, .drawer-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.drawer-enter-from, .drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}


/* ── Ticker ── */
.ticker-strip {
  overflow: hidden;
  padding: 0.6rem 0;
  margin-top: 0.75rem;
  border-top: 1px solid rgba(0, 0, 0, 0.07);
  background: transparent;
  cursor: default;
  display: flex;
  align-items: center;
}

.ticker-track {
  display: flex;
  align-items: center;
  width: max-content;
  line-height: 1;
  animation: ticker-scroll 55s linear infinite;
}

.ticker-strip:hover .ticker-track {
  animation-play-state: paused;
}

.ticker-item {
  white-space: nowrap;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--color-text);
  opacity: 0.72;
  padding: 0 3rem;
}

.ticker-sep {
  font-size: 0.45rem;
  opacity: 0.35;
  flex-shrink: 0;
  line-height: 1;
}

@keyframes ticker-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

@media (max-width: 820px) {
  .main-nav { display: none; }
  .hide-on-mobile { display: none; }
  .show-on-mobile { display: flex; }
}
</style>
