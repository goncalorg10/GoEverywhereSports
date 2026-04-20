<script setup>
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <h3 class="brand-title">GoEverywhere Sports</h3>
        <p class="copyright">© 2026 GOEVERYWHERE. MOVEMOS O QUE PRECISAS, QUANDO PRECISAS.</p>
      </div>
      <nav class="footer-nav">
        <ul>
          <li><a href="#">PRIVACIDADE</a></li>
          <li><a href="#">TERMOS</a></li>
          <li><a href="#">CONTACTO</a></li>
          <li><a href="#">SOBRE NÓS</a></li>
        </ul>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: var(--color-surface);
  padding: 3rem 0;
  margin-top: 4rem;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
}

.brand-title {
  font-size: 1.125rem;
  font-weight: 800;
  margin-bottom: 0.25rem;
}

.copyright {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 1px;
  opacity: 0.7;
}

.footer-nav ul {
  display: flex;
  gap: 2rem;
}

.footer-nav a {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1px;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.footer-nav a:hover {
  opacity: 1;
}

@media (max-width: 600px) {
  .site-footer { padding: 2.5rem 0; margin-top: 2.5rem; }
  .footer-inner { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
  .footer-nav ul { flex-wrap: wrap; gap: 1rem 1.5rem; }
  .copyright { font-size: 0.7rem; }
}
</style>
