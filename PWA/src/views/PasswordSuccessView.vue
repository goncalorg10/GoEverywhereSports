<template>
  <div class="auth-view">
    <header class="auth-header">
      <img :src="logoUrl" alt="GoEverywhere Sports" class="logo" />
      <p class="subtitle-top">Portal do Estafeta</p>
    </header>

    <main class="success-section">
      <h1 class="main-title">Operação Concluida</h1>
      
      <div class="success-icon-wrapper">
        <div class="success-circle">
          <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
      </div>

      <div class="text-group">
        <h2>Palavra-passe atualizada</h2>
        <p>A sua palavra-passe foi alterada com sucesso.</p>
      </div>

      <div class="button-wrapper">
        <button @click="goToLogin" class="btn-primary">
          Iniciar Sessão
          <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14"/>
            <path d="m12 5 7 7-7 7"/>
          </svg>
        </button>
      </div>
    </main>

    <footer class="auth-footer">
      <div class="pagination-dots">
        <span class="dot"></span>
        <span class="dot active"></span>
        <span class="dot"></span>
      </div>

      <p class="version">V2.4.0 &bull; SECURED BY GOEVERYWHERE</p>
    </footer>
  </div>
</template>

<script setup>
import logoUrl from '../../../BO/public/images/logos/goeverywhere.png'
import { useRouter } from 'vue-router'

const router = useRouter()

const goToLogin = () => {
  router.push('/')
}
</script>

<style scoped>
.success-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* Justify-content flex-start com margens garante que os elementos não ficam
     demasiado dispersos no ecrã inteiro. */
  justify-content: flex-start;
  text-align: center;
  padding-bottom: 24px;
  padding-top: 16px;
}

.main-title {
  font-size: 28px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 40px;
}

.success-icon-wrapper {
  margin-bottom: 40px;
}

.success-icon-wrapper .success-circle {
  width: 90px;
  height: 90px;
  background-color: var(--cor-primaria);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.text-group {
  margin-bottom: 48px;
}

.text-group h2 {
  font-size: 24px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 8px;
}

.text-group p {
  font-size: 14px;
  color: var(--cor-texto-secundario);
  line-height: 1.4;
}

.button-wrapper {
  width: 100%;
  margin-top: auto; /* Empurra o botão mais para baixo se houver espaço */
}

.button-wrapper .btn-primary {
  background-color: var(--cor-primaria);
  color: white;
  border-radius: var(--border-radius-botoes);
  width: 100%;
  padding: 18px;
  font-weight: 700;
  font-size: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}

.button-wrapper .btn-primary:hover {
  background-color: #1a0f08;
}

.button-wrapper .btn-primary .arrow-icon {
  width: 20px;
  height: 20px;
  stroke-width: 2.5px;
}
</style>
