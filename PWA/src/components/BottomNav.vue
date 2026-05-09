<template>
  <nav class="bottom-nav">
    <router-link to="/deliveries" class="nav-item" :class="{ active: active === 'entregas' }">
      <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.29 7 12 12 20.71 7"/>
        <line x1="12" y1="22" x2="12" y2="12"/>
      </svg>
      <span>ENTREGAS</span>
    </router-link>

    <router-link to="/history" class="nav-item" :class="{ active: active === 'historico' }">
      <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
      <span>HISTÓRICO</span>
    </router-link>

    <router-link to="/profile" class="nav-item" :class="{ active: active === 'perfil' }">
      <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
      <span>PERFIL</span>
    </router-link>
  </nav>
</template>

<script setup>
defineProps({
  active: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  max-width: 430px;
  background-color: #FFFFFF;
  border-top: 1px solid #EAE6DF;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 16px 0 24px;
  z-index: 100;
}

@media (min-width: 431px) {
  .bottom-nav {
    left: 50%;
    transform: translateX(-50%);
  }
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  color: var(--cor-texto-secundario);
}

.nav-item span {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.nav-item .nav-icon {
  width: 24px;
  height: 24px;
}

.nav-item.active {
  color: var(--cor-primaria);
}

.nav-item.active span {
  font-weight: 800;
}
</style>
