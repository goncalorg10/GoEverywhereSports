<script setup>
</script>

<template>
  <div class="login-layout">
    <div class="login-image-side">
      <!-- Placeholder background graphic -->
      <img src="https://placehold.co/800x1000/f8efe6/1a1614?text=MOVE+FAST+WEAR+BETTER&font=Outfit" alt="Move Fast Wear Better" class="bg-img" />
    </div>
    
    <div class="login-form-side">
      <div class="login-card">
        <h2 class="title-small mb-4">Iniciar Sessão</h2>
        <p class="text-small opacity-70 mb-6">Acede à tua conta para continuar</p>
        
        <form @submit.prevent>
          <div class="form-group">
            <label class="text-small uppercase font-bold mb-2 block">EMAIL</label>
            <div class="input-wrapper">
              <span class="icon">✉️</span>
              <input type="email" placeholder="exemplo@gmail.com" class="form-input" />
            </div>
          </div>
          
          <div class="form-group">
            <label class="text-small uppercase font-bold mb-2 block">PALAVRA-PASSE</label>
            <div class="input-wrapper">
              <span class="icon">🔒</span>
              <input type="password" placeholder="••••••••" class="form-input" />
            </div>
          </div>
          
          <div class="form-options">
            <label class="checkbox-label">
              <input type="checkbox" />
              <span class="text-small opacity-70">Manter sessão<br>iniciada</span>
            </label>
            <a href="#" class="text-small font-bold">Esqueceste-te da palavra-passe?</a>
          </div>
          
          <button type="submit" class="btn-dark btn-full mt-4">
            Iniciar sessão &rarr;
          </button>
        </form>
        
        <div class="divider">
          <span>OU</span>
        </div>
        
        <button class="btn-outline btn-full mb-6">
          Continuar como convidado
        </button>
        
        <p class="text-small text-center opacity-70">
          Ainda não tens conta? <a href="#" class="font-bold text-dark">Criar conta</a>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-layout {
  display: flex;
  min-height: 100vh;
  background-color: var(--color-bg);
}

.login-image-side {
  flex: 1.2;
  position: relative;
  overflow: hidden;
  background: #fdfaf6;
}

.bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.login-form-side {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.login-card {
  width: 100%;
  max-width: 440px;
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 3rem;
  box-shadow: 0 20px 40px rgba(0,0,0,0.05);
}

.mb-2 { margin-bottom: 0.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 2rem; }
.mt-4 { margin-top: 1.5rem; }
.block { display: block; }
.font-bold { font-weight: 700; }
.uppercase { text-transform: uppercase; }
.opacity-70 { opacity: 0.7; }
.text-center { text-align: center; }
.text-dark { color: var(--color-text); }

.form-group {
  margin-bottom: 1.5rem;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.icon {
  position: absolute;
  left: 1rem;
  opacity: 0.5;
}

.form-input {
  width: 100%;
  padding: 1rem 1rem 1rem 2.5rem;
  border-radius: var(--radius-full);
  border: none;
  background-color: var(--color-surface);
  font-family: inherit;
  font-size: 0.875rem;
  outline: none;
  transition: box-shadow 0.2s;
}
.form-input:focus {
  box-shadow: 0 0 0 2px var(--color-accent);
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  cursor: pointer;
}

.btn-full {
  width: 100%;
  justify-content: center;
  padding: 1rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  cursor: pointer;
  border: 1px solid var(--color-accent);
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 2rem 0;
}
.divider::before, .divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid var(--color-gray-light);
}
.divider span {
  padding: 0 1rem;
  font-size: 0.75rem;
  font-weight: 700;
  opacity: 0.5;
}
</style>
