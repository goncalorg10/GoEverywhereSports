<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const showDropdown = ref(false)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <div class="logo">
        <RouterLink to="/">
          <img src="https://placehold.co/120x40/f8efe6/1a1614?text=GO+EVERYWHERE&font=Outfit" alt="GoEverywhere Sports" />
        </RouterLink>
      </div>
      
      <nav class="main-nav">
        <ul>
          <li><RouterLink to="/" active-class="active">INÍCIO</RouterLink></li>
          <li><RouterLink to="/lojas" active-class="active">LOJAS</RouterLink></li>
          <li><RouterLink to="/sobre-nos" active-class="active">SOBRE NÓS</RouterLink></li>
        </ul>
      </nav>

      <div class="header-actions">
        <button class="icon-btn" aria-label="Search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </button>
        <RouterLink to="/carrinho" class="icon-btn cart-btn" aria-label="Cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          <span class="cart-badge">1</span>
        </RouterLink>
        <div class="user-dropdown-container">
          <div class="user-dropdown" @click="showDropdown = !showDropdown">
            <span class="font-bold text-small uppercase">RICARDO</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
          </div>
          
          <div v-if="showDropdown" class="dropdown-menu">
            <RouterLink to="/conta" class="dropdown-item" @click="showDropdown=false">
              <span class="d-icon outline-icon">👤</span> <span class="uppercase font-bold">A MINHA CONTA</span>
            </RouterLink>
            <RouterLink to="/encomendas" class="dropdown-item" @click="showDropdown=false">
              <span class="d-icon outline-icon">📦</span> <span class="uppercase font-bold" style="line-height:1.2;">AS MINHAS<br>ENCOMENDAS</span>
            </RouterLink>
            <RouterLink to="/tracking" class="dropdown-item" @click="showDropdown=false">
              <span class="d-icon outline-icon">📍</span> <span class="uppercase font-bold">TRACKING</span>
            </RouterLink>
            <div class="dropdown-divider"></div>
            <a href="#" class="dropdown-item" @click="showDropdown=false">
              <span class="d-icon outline-icon">🚪</span> <span class="uppercase font-bold">TERMINAR SESSÃO</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  padding: 1.5rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-bg);
}

.header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.main-nav ul {
  display: flex;
  gap: 3rem;
}

.main-nav a {
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text);
  letter-spacing: 1px;
  opacity: 0.6;
  transition: opacity 0.2s;
  padding-bottom: 4px;
}

.main-nav a:hover,
.main-nav a.active {
  opacity: 1;
}

.main-nav a.active {
  border-bottom: 2px solid var(--color-text);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.icon-btn {
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-btn {
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: var(--color-accent);
  color: var(--color-white);
  font-size: 0.6rem;
  font-weight: 800;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.user-dropdown-container {
  position: relative;
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  cursor: pointer;
  padding: 0.5rem;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.5rem;
  background-color: var(--color-white);
  border-radius: var(--radius-md);
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
  padding: 1rem 0;
  min-width: 240px;
  display: flex;
  flex-direction: column;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  color: var(--color-text);
  font-size: 0.875rem;
  transition: background-color 0.2s;
  text-decoration: none;
  opacity: 1 !important; /* override nav opacity */
}
.dropdown-item:hover {
  background-color: var(--color-surface);
}

.d-icon {
  font-size: 1.25rem;
  opacity: 0.8;
}

.dropdown-divider {
  height: 1px;
  background-color: var(--color-gray-light);
  margin: 0.5rem 1.5rem;
  opacity: 0.5;
}

.font-bold { font-weight: 800; }
.text-small { font-size: 0.875rem; }
.uppercase { text-transform: uppercase; }
</style>
