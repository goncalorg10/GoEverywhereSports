<script setup>
import { onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ── Utilitário: 3D tilt reutilizável ──
function applyTilt(selector, rotMax = 20, perspective = 700) {
  gsap.utils.toArray(selector).forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      gsap.to(el, { rotateY: x * rotMax, rotateX: -y * rotMax, transformPerspective: perspective, duration: 0.25, ease: 'power1.out' })
    })
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    })
  })
}

// ── Text scramble ──
function scramble(el, finalText, delay = 0) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const steps = 14
  let step = 0
  setTimeout(() => {
    const iv = setInterval(() => {
      el.textContent = finalText.split('').map((ch, i) => {
        if (ch === ' ' || ch === '\n') return ch
        if (i < (step / steps) * finalText.length) return ch
        return chars[Math.floor(Math.random() * chars.length)]
      }).join('')
      step++
      if (step > steps) { el.textContent = finalText; clearInterval(iv) }
    }, 55)
  }, delay)
}

let ctx
let cleanupFns = []

onMounted(() => {
  // ── Scroll progress bar (outside context — DOM event, not GSAP) ──
  const bar = document.querySelector('.sn-progress-bar')
  const onScroll = () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight)
    gsap.to(bar, { scaleY: pct, duration: 0.1, ease: 'none' })
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  cleanupFns.push(() => window.removeEventListener('scroll', onScroll))

  ctx = gsap.context(() => {

  // ── Watermark parallax ──
  gsap.to('.sn-watermark', {
    yPercent: -30, ease: 'none',
    scrollTrigger: { trigger: '.sn-title-block', start: 'top bottom', end: 'bottom top', scrub: true },
  })

  // ── Eyebrow scramble + título entrada ──
  const eyebrow = document.querySelector('.sn-eyebrow')
  if (eyebrow) scramble(eyebrow, eyebrow.textContent, 300)
  gsap.from('.sn-main-title', { opacity: 0, y: 60, duration: 1, delay: 0.4, ease: 'power3.out' })

  // ── Word-by-word reveal ──
  const para = document.querySelector('.sn-word-reveal')
  if (para) {
    const words = para.textContent.trim().split(/\s+/)
    para.innerHTML = words.map(w => `<span class="rv-w">${w}</span>`).join(' ')
    gsap.set('.rv-w', { opacity: 0.1 })
    gsap.to('.rv-w', {
      opacity: 1, stagger: 0.045, ease: 'none',
      scrollTrigger: { trigger: '.sn-title-block', start: 'top 50%', end: 'center 20%', scrub: 1.2 },
    })
  }

  // ── Clip-path wipe na imagem ──
  gsap.fromTo('.image-banner img',
    { clipPath: 'inset(0 100% 0 0 round 16px)' },
    { clipPath: 'inset(0 0% 0 0 round 16px)', duration: 1.4, ease: 'power3.inOut',
      scrollTrigger: { trigger: '.image-banner', start: 'top 82%', once: true } }
  )

  // ── 3D tilt: image banner (suave) ──
  applyTilt('.image-banner', 6, 1200)

  // ── About content ──
  gsap.from('.about-content', {
    opacity: 0, x: -50, duration: 0.9, ease: 'power2.out',
    scrollTrigger: { trigger: '.about-grid', start: 'top 82%', once: true },
  })

  // ── 3D tilt: stat boxes (agressivo) ──
  applyTilt('.stat-box', 25, 500)

  // ── Stats: clip-path + counter ──
  gsap.from('.stat-box', {
    clipPath: 'inset(100% 0 0 0 round 12px)', stagger: 0.1, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '.about-stats-grid', start: 'top 82%', once: true },
  })
  document.querySelectorAll('.stat-count').forEach(el => {
    const target = parseFloat(el.dataset.target)
    const suffix = el.dataset.suffix || ''
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => {
        gsap.fromTo({ v: 0 }, { v: 0 }, {
          v: target, duration: 2, ease: 'power2.out',
          onUpdate() {
            const v = Math.round(this.targets()[0].v)
            el.textContent = (target >= 1000 ? v.toLocaleString('pt-PT') : v) + suffix
          },
        })
      },
    })
  })

  // ── Blobs ──
  gsap.to('.sn-area-blob-1', { x: 80, y: -60, scrollTrigger: { trigger: '.sn-areas-wrap', start: 'top bottom', end: 'bottom top', scrub: 2 } })
  gsap.to('.sn-area-blob-2', { x: -60, y: 80, scrollTrigger: { trigger: '.sn-areas-wrap', start: 'top bottom', end: 'bottom top', scrub: 3 } })

  // ── 3D tilt: area cards ──
  applyTilt('.area-card', 22, 600)

  // ── Clip-path reveal por card nas áreas ──
  gsap.from('.area-card', {
    clipPath: 'inset(100% 0 0 0 round 20px)', stagger: 0.12, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.areas-grid', start: 'top 82%', once: true },
  })

  // ── Spotlight que segue o cursor nas áreas ──
  const areaInner = document.querySelector('.areas-section-inner')
  if (areaInner) {
    const onAreaMove = e => {
      const r = areaInner.getBoundingClientRect()
      areaInner.style.setProperty('--sx', `${e.clientX - r.left}px`)
      areaInner.style.setProperty('--sy', `${e.clientY - r.top}px`)
    }
    areaInner.addEventListener('mousemove', onAreaMove)
    cleanupFns.push(() => areaInner.removeEventListener('mousemove', onAreaMove))
  }

  // ── Scramble nos títulos de secção ao entrar ──
  document.querySelectorAll('.sn-scramble').forEach(el => {
    const original = el.textContent
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => scramble(el, original),
    })
  })

  // ── SVG linha + steps ──
  gsap.to('.cf-svg-line', {
    strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut',
    scrollTrigger: { trigger: '.como-funciona', start: 'top 78%', once: true },
  })
  gsap.from('.step', {
    opacity: 0, y: 30, stagger: 0.18, duration: 0.7, ease: 'back.out(1.3)',
    scrollTrigger: { trigger: '.como-funciona', start: 'top 78%', once: true },
  })

  // ── Magnético nos step icons ──
  document.querySelectorAll('.step-icon-round').forEach(icon => {
    icon.addEventListener('mousemove', e => {
      const r = icon.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.35
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.35
      gsap.to(icon, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' })
    })
    icon.addEventListener('mouseleave', () => {
      gsap.to(icon, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    })
  })

  // ── 3D tilt: mission cards ──
  applyTilt('.mv-card', 18, 600)

  // ── Mission/Visão ──
  gsap.from('.mv-quote-mark', {
    opacity: 0, scale: 0.4, rotation: -20, duration: 0.9, ease: 'back.out(1.8)',
    scrollTrigger: { trigger: '.mission-vision', start: 'top 85%', once: true },
  })
  gsap.from('.mv-card', {
    clipPath: 'inset(100% 0 0 0 round 12px)', stagger: 0.18, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.mission-vision', start: 'top 82%', once: true },
  })

  }) // gsap.context
})

onUnmounted(() => {
  ctx?.revert()
  cleanupFns.forEach(fn => fn())
  cleanupFns = []
})
</script>

<template>
  <div class="sobrenos-view">
    <div class="sn-progress-bar"></div>

    <!-- ══ TÍTULO ══ -->
    <div class="sn-title-block container">
      <div class="sn-watermark" aria-hidden="true">URBANA</div>
      <p class="sn-eyebrow">LOGÍSTICA URBANA INTELIGENTE</p>
      <h1 class="sn-main-title">Movemos o que precisas,<br>quando precisas.</h1>
      <p class="sn-word-reveal">A GoEverywhere é uma plataforma de logística urbana que liga clientes a lojas e serviços, garantindo entregas rápidas, inteligentes e flexíveis em toda a cidade.</p>
    </div>

    <div class="container">

      <!-- ══ IMAGEM BANNER ══ -->
      <div class="image-banner mb-lg">
        <img src="/images/heroes/sobre_nos.png" alt="Sobre a GoEverywhere" />
      </div>

      <!-- ══ ABOUT + STATS ══ -->
      <div class="about-grid mb-lg">
        <div class="about-content">
          <h2 class="about-title">O que é a<br>GoEverywhere?</h2>
          <p class="about-body">A GoEverywhere é uma plataforma digital que atua como intermediário logístico entre clientes e parceiros comerciais.</p>
          <p class="about-body mt-sm">Em vez de vender produtos diretamente, ligamos utilizadores e logistas de topo à premissa da recolha e entrega, focando na excelência operacional e rapidez urbana.</p>
        </div>
        <div class="about-stats-grid">
          <div class="stat-box">
            <h3 class="stat-num">
              <span class="stat-count" data-target="12000" data-suffix="+" data-prefix="">0+</span>
            </h3>
            <p class="stat-label">entregas</p>
          </div>
          <div class="stat-box stat-dark">
            <h3 class="stat-num">
              <span class="stat-count" data-target="98" data-suffix="%">0%</span>
            </h3>
            <p class="stat-label">satisfação</p>
          </div>
          <div class="stat-box">
            <h3 class="stat-num">&lt;2h</h3>
            <p class="stat-label">média entrega</p>
          </div>
          <div class="stat-box stat-accent-border">
            <div class="stat-star-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </div>
            <p class="stat-label">inteligente</p>
          </div>
        </div>
      </div>

      <!-- ══ ÁREAS ══ -->
      <div class="sn-areas-wrap mb-lg">
        <div class="areas-section-inner">
          <div class="sn-area-blob sn-area-blob-1"></div>
          <div class="sn-area-blob sn-area-blob-2"></div>
          <div class="sn-areas-header">
            <p class="sn-areas-eyebrow">ÁREAS DE ATUAÇÃO</p>
            <h2 class="sn-areas-title sn-scramble">As nossas áreas</h2>
            <p class="sn-areas-sub">Especializamo-nos em cada categoria de entrega.</p>
          </div>
          <div class="areas-grid">
            <div class="area-card area-card-active">
              <div class="area-card-badge badge-active">● ATUAL</div>
              <div class="icon mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
              </div>
              <h4 class="area-name">SPORT</h4>
              <p class="area-desc">Entrega de artigos desportivos em tempo recorde.</p>
              <span class="area-card-footer">PREMIUM DELIVERY</span>
            </div>
            <div class="area-card">
              <div class="area-card-badge badge-soon">EM BREVE</div>
              <div class="icon mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l19-9-9 19-2-8-8-2z"/></svg>
              </div>
              <h4 class="area-name">FOOD</h4>
              <p class="area-desc">Entrega de refeições em pontos estratégicos.</p>
              <span class="area-card-footer">FOOD DELIVERY</span>
            </div>
            <div class="area-card">
              <div class="area-card-badge badge-soon">EM BREVE</div>
              <div class="icon mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>
              </div>
              <h4 class="area-name">PHARMA</h4>
              <p class="area-desc">Entrega de produtos de saúde e farmácia.</p>
              <span class="area-card-footer">HEALTH DELIVERY</span>
            </div>
            <div class="area-card">
              <div class="area-card-badge badge-soon">EM BREVE</div>
              <div class="icon mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              </div>
              <h4 class="area-name">URBAN</h4>
              <p class="area-desc">Entrega corporativa e personalizada.</p>
              <span class="area-card-footer">CORPORATE DELIVERY</span>
            </div>
          </div>
        </div>
      </div>

      <!-- ══ COMO FUNCIONA ══ -->
      <div class="como-funciona mb-lg">
        <div class="cf-header">
          <p class="sn-eyebrow-sm">PROCESSO</p>
          <h2 class="cf-title sn-scramble">Como funciona</h2>
        </div>
        <div class="cf-timeline">
          <!-- Linha SVG animada -->
          <div class="cf-line-wrap" aria-hidden="true">
            <svg class="cf-svg" viewBox="0 0 1000 2" preserveAspectRatio="none">
              <line class="cf-svg-line" x1="0" y1="1" x2="1000" y2="1"/>
            </svg>
          </div>
          <div class="steps-row">
            <div class="step">
              <div class="step-icon-round">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              </div>
              <div class="step-num">01</div>
              <h5 class="step-label">O cliente escolhe</h5>
              <p class="step-desc">Navega e adquire na loja.</p>
            </div>
            <div class="step">
              <div class="step-icon-round">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.89 1.45l8 4A2 2 0 0 1 22 7.24v9.53a2 2 0 0 1-1.11 1.79l-8 4a2 2 0 0 1-1.78 0l-8-4a2 2 0 0 1-1.11-1.8V7.24a2 2 0 0 1 1.11-1.79l8-4a2 2 0 0 1 1.78 0z"/><polyline points="2.32 6.16 12 11 21.68 6.16"/><line x1="12" y1="22.76" x2="12" y2="11"/></svg>
              </div>
              <div class="step-num">02</div>
              <h5 class="step-label">A loja prepara</h5>
              <p class="step-desc">A loja parceira organiza.</p>
            </div>
            <div class="step">
              <div class="step-icon-round">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><path d="M15 5h4l3 8h-7"/><path d="M2 17.5h3.5"/><path d="M9 17.5H15V8H2v5.5"/></svg>
              </div>
              <div class="step-num">03</div>
              <h5 class="step-label">O estafeta recolhe</h5>
              <p class="step-desc">A recolha é feita.</p>
            </div>
            <div class="step">
              <div class="step-icon-round step-icon-done">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              </div>
              <div class="step-num">04</div>
              <h5 class="step-label">Entrega rápida</h5>
              <p class="step-desc">Entregue na sua morada.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- ══ MISSÃO / VISÃO ══ -->
      <div class="mission-vision mb-lg">
        <div class="mv-top-row">
          <p class="sn-eyebrow-sm">PROPÓSITO</p>
          <div class="mv-quote-mark">"</div>
        </div>
        <div class="mv-grid">
          <div class="mv-card">
            <div class="mv-card-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </div>
            <h4 class="mv-title">Missão</h4>
            <p class="mv-text">Facilitar o acesso a produtos e serviços através de uma logística rápida, eficiente e tecnológica.</p>
          </div>
          <div class="mv-card">
            <div class="mv-card-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </div>
            <h4 class="mv-title">Visão</h4>
            <p class="mv-text">Tornar-se a principal plataforma de entrega urbana inteligente em Portugal e além-fronteiras.</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
/* ── SCROLL PROGRESS BAR ── */
.sn-progress-bar {
  position: fixed;
  top: 0;
  right: 0;
  width: 3px;
  height: 100vh;
  background: var(--color-accent);
  transform-origin: top;
  transform: scaleY(0);
  z-index: 999;
  opacity: 0.6;
}

.sobrenos-view {
  overflow-x: hidden;
  padding-bottom: 6rem;
}

/* ── TÍTULO ── */
.sn-title-block {
  position: relative;
  padding-top: 5rem;
  padding-bottom: 3rem;
  overflow: hidden;
}

.sn-watermark {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -45%);
  font-size: clamp(8rem, 28vw, 22rem);
  font-weight: 900;
  letter-spacing: -0.06em;
  color: var(--color-accent);
  opacity: 0.04;
  pointer-events: none;
  user-select: none;
  white-space: nowrap;
  z-index: 0;
  will-change: transform;
}

.sn-eyebrow {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 4px;
  opacity: 0.4;
  margin-bottom: 1.25rem;
  position: relative;
  z-index: 1;
}

.sn-eyebrow-sm {
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 3px;
  opacity: 0.4;
}

.sn-main-title {
  font-size: clamp(2.5rem, 6vw, 5.5rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.04em;
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
}

.sn-word-reveal {
  font-size: clamp(1rem, 1.5vw, 1.2rem);
  font-weight: 500;
  line-height: 1.7;
  max-width: 620px;
  color: var(--color-accent);
  position: relative;
  z-index: 1;
}

:deep(.rv-w) { display: inline; }

/* ── IMAGEM BANNER ── */
.mb-lg { margin-bottom: 5rem; }
.mt-sm { margin-top: 1rem; }
.mb-4 { margin-bottom: 1rem; }

.image-banner img {
  width: 100%;
  height: 460px;
  object-fit: cover;
  object-position: 18% center;
  border-radius: var(--radius-lg);
  display: block;
}

/* ── ABOUT + STATS ── */
.about-grid {
  display: flex;
  gap: 5rem;
  align-items: center;
}

.about-content { flex: 1; }

.about-title {
  font-size: clamp(1.75rem, 3vw, 2.75rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 1.05;
  margin-bottom: 1.5rem;
}

.about-body {
  font-size: 0.95rem;
  opacity: 0.65;
  line-height: 1.7;
}

.about-stats-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.stat-box {
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  aspect-ratio: 1;
  transition: transform 0.25s, box-shadow 0.25s;
}

.stat-box:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 12px 30px rgba(0,0,0,0.08);
}

.stat-dark {
  background-color: var(--color-accent);
  color: var(--color-white);
}

.stat-accent-border {
  background: #fcf9f5;
  border: 2px dashed var(--color-gray-light);
}

.stat-num {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 1;
  margin-bottom: 0.4rem;
}

.stat-label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  opacity: 0.55;
  text-transform: uppercase;
  margin-top: 0.25rem;
}

.stat-star-icon {
  opacity: 0.5;
  margin-bottom: 0.5rem;
}

/* ── ÁREAS GLASSMORPHISM ── */
.sn-areas-wrap {
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.areas-section-inner {
  position: relative;
  background: linear-gradient(135deg, #1a1614 0%, #2d2420 60%, #1a1614 100%);
  padding: 3.5rem;
  overflow: hidden;
  --sx: 50%;
  --sy: 50%;
}

.areas-section-inner::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(350px circle at var(--sx) var(--sy), rgba(255,255,255,0.05), transparent 65%);
  pointer-events: none;
  z-index: 1;
  transition: background 0.05s;
}

.sn-area-blob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.sn-area-blob-1 {
  width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(139,100,80,0.32) 0%, transparent 70%);
  top: -180px; right: -100px;
  filter: blur(70px);
}

.sn-area-blob-2 {
  width: 350px; height: 350px;
  background: radial-gradient(circle, rgba(200,169,80,0.18) 0%, transparent 70%);
  bottom: -80px; left: -60px;
  filter: blur(80px);
}

.sn-areas-header {
  position: relative;
  z-index: 2;
  margin-bottom: 2.5rem;
}

.sn-areas-eyebrow {
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 4px;
  opacity: 0.4;
  color: white;
  margin-bottom: 0.75rem;
}

.sn-areas-title {
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  color: white;
  margin-bottom: 0.5rem;
}

.sn-areas-sub {
  font-size: 0.85rem;
  color: rgba(255,255,255,0.45);
}

.areas-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
}

.area-card {
  background: rgba(255,255,255,0.06);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px;
  padding: 1.75rem 1.5rem;
  color: white;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  transition: background 0.25s, border-color 0.25s;
  transform-style: preserve-3d;
  will-change: transform;
}

.area-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
}

.area-card-active {
  background: rgba(255,255,255,0.12);
  border-color: rgba(255,255,255,0.22);
}

.area-card-badge {
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  margin-bottom: 1rem;
}

.badge-active { color: #4ade80; }
.badge-soon { color: rgba(255,255,255,0.3); }

.area-name {
  font-size: 1.4rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  margin-bottom: 0.5rem;
}

.area-desc {
  font-size: 0.8rem;
  opacity: 0.5;
  line-height: 1.6;
  flex: 1;
}

.area-card-footer {
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.3;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid rgba(255,255,255,0.08);
}

.icon { display: flex; align-items: center; }
.mb-4 { margin-bottom: 1rem; }

/* ── COMO FUNCIONA ── */
.como-funciona { }

.cf-header {
  display: flex;
  align-items: baseline;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.cf-title {
  font-size: clamp(1.75rem, 3vw, 2.75rem);
  font-weight: 900;
  letter-spacing: -0.04em;
}

.cf-timeline {
  position: relative;
}

.cf-line-wrap {
  position: absolute;
  top: 32px;
  left: calc(90px);
  right: calc(90px);
  height: 2px;
  z-index: 0;
}

.cf-svg {
  width: 100%;
  height: 2px;
  overflow: visible;
}

.cf-svg-line {
  stroke: var(--color-accent);
  stroke-width: 1.5;
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  opacity: 0.25;
}

.steps-row {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.step-icon-round {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: var(--color-surface);
  border: 2px solid var(--color-gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  transition: background-color 0.25s, border-color 0.25s, transform 0.25s;
  flex-shrink: 0;
}

.step:hover .step-icon-round {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: white;
  transform: scale(1.1);
}

.step-icon-done {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: white;
}

.step-num {
  font-size: 0.6rem;
  font-weight: 900;
  letter-spacing: 1px;
  opacity: 0.3;
  margin-bottom: 0.4rem;
}

.step-label {
  font-size: 0.8rem;
  font-weight: 800;
  margin-bottom: 0.3rem;
}

.step-desc {
  font-size: 0.75rem;
  opacity: 0.5;
  line-height: 1.4;
}

/* ── MISSÃO / VISÃO ── */
.mission-vision { }

.mv-top-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.mv-quote-mark {
  font-size: clamp(5rem, 10vw, 9rem);
  font-weight: 900;
  line-height: 0.8;
  color: var(--color-accent);
  opacity: 0.12;
  letter-spacing: -0.05em;
  user-select: none;
}

.mv-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.mv-card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  border-left: 3px solid var(--color-accent);
  transition: transform 0.25s, box-shadow 0.25s;
}

.mv-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.07);
}

.mv-card-icon {
  opacity: 0.35;
  margin-bottom: 1rem;
}

.mv-title {
  font-size: 1.4rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  margin-bottom: 0.75rem;
}

.mv-text {
  font-size: 0.95rem;
  opacity: 0.65;
  line-height: 1.7;
}

/* ── RESPONSIVE ── */
@media (max-width: 900px) {
  .sn-title-block { padding-top: 3rem; }
  .about-grid { flex-direction: column; gap: 2.5rem; }
  .areas-grid { grid-template-columns: repeat(2, 1fr); }
  .areas-section-inner { padding: 2.5rem; }
  .cf-line-wrap { display: none; }
  .steps-row { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
  .mv-grid { grid-template-columns: 1fr; }
  .image-banner img { height: 320px; }
  .mb-lg { margin-bottom: 3.5rem; }
}

@media (max-width: 600px) {
  .sn-main-title { font-size: 2.25rem; }
  .about-stats-grid { grid-template-columns: repeat(2, 1fr); }
  .stat-box { padding: 1.25rem; }
  .areas-grid { grid-template-columns: 1fr; }
  .areas-section-inner { padding: 1.75rem; }
  .steps-row { grid-template-columns: repeat(2, 1fr); }
  .image-banner img { height: 220px; }
  .mv-card { padding: 1.75rem; }
  .sn-marquee-wrap { margin-bottom: 2.5rem; }
}
</style>
