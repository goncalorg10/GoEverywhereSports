<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { statsService } from '@/services/api'

gsap.registerPlugin(ScrollTrigger)

const heroBg = ref(null)
let ctx

const deliveryCount = ref(0)
const storeCount = ref(0)

// --- Reusable utilities from Sobre Nos ---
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

onMounted(async () => {
  try {
    const [dRes, sRes] = await Promise.all([
      statsService.deliveryCount(),
      statsService.storeCount()
    ])
    deliveryCount.value = dRes.meta?.pagination?.total ?? 0
    storeCount.value = sRes.meta?.pagination?.total ?? 0
  } catch {}

  await nextTick()

  ctx = gsap.context(() => {
  // --- Hero parallax ---
  gsap.to(heroBg.value, {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero-banner',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    }
  })

  // --- Hero content entrance ---
  gsap.from('.hero-badge', { opacity: 0, y: 30, duration: 0.8, delay: 0.2 })
  gsap.from('.hero-title', { opacity: 0, y: 50, duration: 0.9, delay: 0.4 })
  gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8, delay: 0.6 })
  gsap.from('.hero-actions', { opacity: 0, y: 20, duration: 0.7, delay: 0.8 })
  gsap.from('.hero-social', { opacity: 0, duration: 0.6, delay: 1.0 })

  // --- Stats counter ---
  gsap.utils.toArray('.stat-number').forEach(el => {
    const original = el.textContent.trim()
    const numMatch = original.match(/[\d.]+/)
    if (!numMatch) return
    // formato PT: "12.000" → 12000
    const target = parseFloat(numMatch[0].replace(/\./g, ''))
    if (!target) return
    const numStart = original.indexOf(numMatch[0])
    const prefix = original.slice(0, numStart)
    const suffix = original.slice(numStart + numMatch[0].length)
    el.textContent = prefix + '0' + suffix
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo({ val: 0 }, { val: 0 }, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate() {
            const v = Math.round(this.targets()[0].val)
            const formatted = target >= 1000 ? v.toLocaleString('pt-PT') : String(v)
            el.textContent = prefix + formatted + suffix
          }
        })
      }
    })
  })

  // --- Fade-up genérico para secções ---
  gsap.utils.toArray('.gsap-fade-up').forEach(el => {
    gsap.from(el, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      }
    })
  })

  // --- Cards em stagger (com clip-path tipo Sobre Nós) ---
  gsap.utils.toArray('.gsap-stagger').forEach(container => {
    gsap.from(container.children, {
      clipPath: 'inset(100% 0 0 0 round 16px)',
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 85%',
        once: true,
      }
    })
  })

  // --- 3D Tilt em Cards (uso mais moderado) ---
  applyTilt('.servico-card', 8, 800)
  applyTilt('.cf-glass-card', 8, 900)
  applyTilt('.testimonial-card', 8, 800)
  applyTilt('.trade-illustration img', 6, 1000)

  // --- Wipe Image on Trade banner ---
  gsap.fromTo('.trade-illustration img',
    { clipPath: 'inset(0 100% 0 0 round 16px)' },
    { clipPath: 'inset(0 0% 0 0 round 16px)', duration: 1.4, ease: 'power3.inOut',
      scrollTrigger: { trigger: '.trade-banner', start: 'top 82%', once: true } }
  )

  // --- Como Funciona: sticky scrolltelling glassmorphism ---
  const cfSteps = gsap.utils.toArray('.cf-step')
  const cfDots = gsap.utils.toArray('.cf-dot')
  const cfCards = gsap.utils.toArray('.cf-glass-card')

  gsap.set(cfSteps, { autoAlpha: 0, yPercent: 30 })
  gsap.set(cfSteps[0], { autoAlpha: 1, yPercent: 0 })
  gsap.set(cfDots[0], { scale: 1.8, backgroundColor: 'white' })

  // blobs movement lento
  gsap.to('.cf-blob-1', { x: 60, y: -40, scrollTrigger: { trigger: '.cf-wrapper', start: 'top bottom', end: 'bottom top', scrub: 2 } })
  gsap.to('.cf-blob-2', { x: -50, y: 60, scrollTrigger: { trigger: '.cf-wrapper', start: 'top bottom', end: 'bottom top', scrub: 3 } })
  gsap.to('.cf-blob-3', { x: 30, y: 80, scrollTrigger: { trigger: '.cf-wrapper', start: 'top bottom', end: 'bottom top', scrub: 1.5 } })

  const cfTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.cf-wrapper',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
      onUpdate(self) {
        const idx = Math.min(Math.floor(self.progress * cfSteps.length), cfSteps.length - 1)
        cfDots.forEach((dot, i) => {
          gsap.to(dot, {
            scale: i === idx ? 1.8 : 1,
            backgroundColor: i === idx ? 'white' : 'rgba(255,255,255,0.25)',
            duration: 0.3,
          })
        })
        // progress bar
        gsap.to('.cf-progress-fill', { width: `${self.progress * 100}%`, duration: 0.1, ease: 'none' })
      }
    }
  })

  cfSteps.forEach((step, i) => {
    if (i > 0) {
      cfTl.fromTo(step,
        { autoAlpha: 0, yPercent: 30, scale: 0.95 },
        { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.4, ease: 'back.out(1.2)' }
      )
    }
    if (i < cfSteps.length - 1) {
      cfTl.to(step, { autoAlpha: 0, yPercent: -30, scale: 0.95, duration: 0.4, ease: 'power2.in' }, '+=0.7')
    }
  })
  }) // gsap.context
})

onUnmounted(() => ctx?.revert())
</script>

<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="hero-section container">
      <div class="hero-banner">
        <div ref="heroBg" class="hero-banner-bg"></div>

        <div class="hero-content">
          <div class="hero-badge">
            <span class="badge-dot"></span>
            3 LOJAS PARCEIRAS · ENTREGA EXPRESSA ATÉ 2H | FLASH ATÉ 30MIN
          </div>

          <h1 class="hero-title">MOVE FAST.<br>WEAR BETTER.</h1>
          <p class="hero-subtitle">
            Escolhe na Decathlon, JD ou Sports Direct. Nós<br>entregamos em menos de 2 horas.
          </p>

          <div class="hero-actions">
            <RouterLink to="/lojas" class="btn-hero-primary">
              Explorar Catálogo
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </RouterLink>
            <button class="btn-hero-outline">Como funciona?</button>
          </div>

          <div class="hero-social">
            <span class="social-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.2 8.2 0 0 0 4.8 1.54V6.78a4.85 4.85 0 0 1-1.03-.09z"/></svg>
              TIKTOK
            </span>
            <span class="social-sep">□</span>
            <span class="social-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              INSTAGRAM
            </span>
            <span class="social-sep">□</span>
            <span class="social-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.116 8.583l-1.616 7.618c-.12.544-.444.677-.9.42l-2.49-1.833-1.2 1.155c-.133.133-.244.244-.5.244l.178-2.533 4.6-4.155c.2-.178-.044-.277-.31-.1L6.444 14.3l-2.467-.767c-.536-.167-.545-.535.112-.789l9.623-3.712c.444-.162.834.1.404.551z"/></svg>
              PINTEREST
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="stats-bar">
      <div class="container stats-inner">
        <div class="stat-col">
          <h3 class="stat-number">{{ deliveryCount > 0 ? deliveryCount.toLocaleString('pt-PT') : '—' }}</h3>
          <p class="stat-label">ENTREGAS EFETUADAS</p>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-col">
          <h3 class="stat-number">{{ storeCount > 0 ? storeCount : '0' }}</h3>
          <p class="stat-label">LOJAS PARCEIRAS</p>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-col">
          <h3 class="stat-number">&lt;2h</h3>
          <p class="stat-label">TEMPO MÉDIO ENTREGA</p>
        </div>
      </div>
    </section>

    <!-- Lojas Parceiras -->
    <section class="lojas-preview container">
      <div class="section-header gsap-fade-up">
        <h2 class="section-title-text">AS NOSSAS LOJAS PARCEIRAS</h2>
        <p class="section-subtitle">Compra nas tuas lojas favoritas. Nós tratamos da entrega.</p>
      </div>

      <div class="home-lojas-grid gsap-stagger">
        <RouterLink to="/lojas/decathlon" class="home-loja-card">
          <div class="home-loja-logo">
            <img src="/images/logos/logo-decathlon.png" alt="Decathlon" style="max-width:60%;max-height:60%;" />
          </div>
          <div class="home-loja-body">
            <p class="loja-tag-line">
              <span class="loja-tag-green">★ ENTREGA DISPONÍVEL</span>
            </p>
            <p class="loja-category-line">DESPORTO & OUTDOOR</p>
            <span class="loja-cta">
              Ver loja
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </span>
          </div>
        </RouterLink>

        <RouterLink to="/lojas/jd-sports" class="home-loja-card">
          <div class="home-loja-logo">
            <img src="/images/logos/logo-jd.png" alt="JD Sports" />
          </div>
          <div class="home-loja-body">
            <p class="loja-tag-line">
              <span class="loja-tag-green">★ ENTREGA DISPONÍVEL</span>
            </p>
            <p class="loja-category-line">SNEAKERS & STREETWEAR</p>
            <span class="loja-cta">
              Ver loja
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </span>
          </div>
        </RouterLink>

        <RouterLink to="/lojas/sports-direct" class="home-loja-card">
          <div class="home-loja-logo">
            <img src="/images/logos/logo-sports_direct.png" alt="Sports Direct" />
          </div>
          <div class="home-loja-body">
            <p class="loja-tag-line">
              <span class="loja-tag-green">★ ENTREGA DISPONÍVEL</span>
            </p>
            <p class="loja-category-line">EQUIPAMENTO & VESTUÁRIO</p>
            <span class="loja-cta">
              Ver loja
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </span>
          </div>
        </RouterLink>
      </div>

      <div class="lojas-more-text">
        <span>MAIS PARCEIROS EM BREVE — ÉS UMA LOJA E QUERES ADERIR?</span>
        <a href="#" class="lojas-contacta">
          CONTACTA-NOS
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </a>
      </div>
    </section>

    <!-- Serviços -->
    <section class="servicos-section container">
      <div class="section-header center gsap-fade-up">
        <h2 class="section-title-text">OS NOSSOS SERVIÇOS</h2>
        <p class="section-subtitle">Escolhe a velocidade certa para a tua encomenda. O preço é calculado automaticamente.</p>
      </div>

      <div class="servicos-grid gsap-stagger">
        <div class="servico-card" style="background-color: #dcd7d2;">
          <p class="serv-label">ECONÓMICA</p>
          <h3 class="serv-time">48h</h3>
          <p class="serv-price">€0 + €0.40/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
          </span>
        </div>

        <div class="servico-card" style="background-color: #bba898;">
          <p class="serv-label">STANDARD</p>
          <h3 class="serv-time">24h</h3>
          <p class="serv-price">€3.00 + €0.50/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </span>
        </div>

        <div class="servico-card serv-mid" style="background-color: #8c7e75; color: white;">
          <p class="serv-label">EXPRESS</p>
          <h3 class="serv-time">6h</h3>
          <p class="serv-price">€10.00 + €0.65/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/></svg>
          </span>
        </div>

        <div class="servico-card" style="background-color: #4a3e38; color: white;">
          <p class="serv-label">FLASH</p>
          <h3 class="serv-time">2h</h3>
          <p class="serv-price">€15.00 + €0.80/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </span>
        </div>

        <div class="servico-card serv-ultra" style="background-color: #1a1614; color: white;">
          <p class="serv-label">ULTRA</p>
          <h3 class="serv-time">&lt;60min</h3>
          <p class="serv-price">€20.00 + €1/km</p>
          <span class="serv-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>
          </span>
        </div>
      </div>
    </section>

    <!-- Trade Banner -->
    <section class="trade-banner container gsap-fade-up">
      <div class="trade-banner-inner">
        <div class="trade-content">
          <h2 class="trade-title">TAMANHO ERRADO?<br>TROCAMOS NO MOMENTO.</h2>
          <p class="trade-desc">O nosso estafeta aguarda enquanto experimentas. Se não servir, verificamos o stock e trazemos o novo par em tempo recorde.</p>
          <button class="btn-trade">SABER MAIS →</button>
        </div>
        <div class="trade-illustration">
          <img ref="tradeImg" src="/images/heroes/troca.png" alt="Trocas Rápidas" />
        </div>
      </div>
    </section>

    <!-- Zonas de Cobertura -->
    <section class="zonas-section container">
      <div class="section-header center">
        <h2 class="section-title-text">ZONAS DE COBERTURA</h2>
        <div class="zonas-tags">
          <span class="zona-tag active">LISBOA</span>
        </div>
        <p class="section-subtitle mt-sm">★ A expandir para novas cidades em 2026</p>
      </div>
    </section>

    <!-- Como Funciona: Sticky Scrolltelling -->
    <div class="cf-wrapper">
      <div class="cf-sticky">
        <!-- Blobs de fundo para glassmorphism -->
        <div class="cf-blob cf-blob-1"></div>
        <div class="cf-blob cf-blob-2"></div>
        <div class="cf-blob cf-blob-3"></div>

        <p class="cf-eyebrow">COMO FUNCIONA</p>

        <div class="cf-stage">
          <div class="cf-step">
            <div class="cf-glass-card">
              <span class="cf-step-badge">PASSO 1 DE 4</span>
              <div class="cf-num">01</div>
              <h3 class="cf-title">ESCOLHE A LOJA</h3>
              <p class="cf-desc">Decathlon, JD ou Sports Direct — escolhe onde queres comprar.</p>
              <div class="cf-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              </div>
            </div>
          </div>
          <div class="cf-step">
            <div class="cf-glass-card">
              <span class="cf-step-badge">PASSO 2 DE 4</span>
              <div class="cf-num">02</div>
              <h3 class="cf-title">SELECIONA O PRODUTO</h3>
              <p class="cf-desc">Escolhe o artigo, tamanho e cor diretamente na plataforma.</p>
              <div class="cf-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              </div>
            </div>
          </div>
          <div class="cf-step">
            <div class="cf-glass-card">
              <span class="cf-step-badge">PASSO 3 DE 4</span>
              <div class="cf-num">03</div>
              <h3 class="cf-title">DEFINE A PRIORIDADE</h3>
              <p class="cf-desc">De Standard a Ultra — tu decides a velocidade. O preço é calculado automaticamente.</p>
              <div class="cf-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              </div>
            </div>
          </div>
          <div class="cf-step">
            <div class="cf-glass-card">
              <span class="cf-step-badge">PASSO 4 DE 4</span>
              <div class="cf-num">04</div>
              <h3 class="cf-title">RECEBE EM CASA</h3>
              <p class="cf-desc">O estafeta recolhe na loja e entrega na tua morada. Podes acompanhar em tempo real.</p>
              <div class="cf-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Progress -->
        <div class="cf-progress-wrap">
          <div class="cf-progress-track">
            <div class="cf-progress-fill"></div>
          </div>
          <div class="cf-dots-row">
            <span class="cf-dot"></span>
            <span class="cf-dot"></span>
            <span class="cf-dot"></span>
            <span class="cf-dot"></span>
          </div>
        </div>
      </div>
    </div>

    <!-- Testemunhos -->
    <section class="testimonials-section container">
      <div class="testimonials-grid gsap-stagger">
        <div class="testimonial-card" style="background-color: #d6cfc5;">
          <div class="stars">★★★★★</div>
          <p class="testimonial-text">"Precisava de uns ténis novos para a prova de amanhã. Chegaram em 45 minutos. Inacreditável."</p>
          <div class="testimonial-author">
            <div class="author-avatar">RS</div>
            <div>
              <strong class="author-name">RICARDO SILVA</strong>
              <p class="author-role">Maratonista amador</p>
            </div>
          </div>
        </div>

        <div class="testimonial-card" style="background-color: #e8ded4;">
          <div class="stars">★★★★★</div>
          <p class="testimonial-text">"O serviço de troca no momento é um game changer. Nunca mais compro online noutro lado."</p>
          <div class="testimonial-author">
            <div class="author-avatar">MC</div>
            <div>
              <strong class="author-name">MARTA COSTA</strong>
              <p class="author-role">Personal Trainer</p>
            </div>
          </div>
        </div>

        <div class="testimonial-card" style="background-color: #d6cfc5;">
          <div class="stars">★★★★★</div>
          <p class="testimonial-text">"Qualidade curada. Só marcas de topo e uma entrega que respeita o nosso tempo."</p>
          <div class="testimonial-author">
            <div class="author-avatar">TB</div>
            <div>
              <strong class="author-name">TIAGO BENTO</strong>
              <p class="author-role">Jogador de futebol</p>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* Hero */
.hero-section {
  padding-top: 1rem;
}

.hero-banner {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  min-height: 78vh;
  display: flex;
  align-items: flex-end;
  padding: 4rem;
  color: var(--color-white);
}

.hero-banner-bg {
  position: absolute;
  top: -15%;
  left: 0;
  right: 0;
  bottom: -15%;
  background-image: url('/images/heroes/hero-runner.png');
  background-size: cover;
  background-position: center right;
  z-index: 1;
  will-change: transform;
}

.hero-banner-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(15,10,5,0.92) 40%, rgba(15,10,5,0.3) 100%);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 600px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: var(--radius-full);
  padding: 0.4rem 1rem;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 1.5rem;
}

.badge-dot {
  width: 6px;
  height: 6px;
  background-color: #4ade80;
  border-radius: 50%;
  flex-shrink: 0;
}

.hero-title {
  font-size: clamp(3.5rem, 7vw, 7rem);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.04em;
  margin-bottom: 1.5rem;
}

.hero-subtitle {
  font-size: 1rem;
  font-weight: 500;
  opacity: 0.75;
  line-height: 1.5;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.btn-hero-primary {
  background-color: var(--color-white);
  color: var(--color-accent);
  padding: 0.9rem 1.75rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  font-size: 0.875rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
}
.btn-hero-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}

.btn-hero-outline {
  background-color: transparent;
  color: var(--color-white);
  padding: 0.9rem 1.75rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  font-size: 0.875rem;
  border: 1px solid rgba(255,255,255,0.35);
  transition: background-color 0.2s;
}
.btn-hero-outline:hover {
  background-color: rgba(255,255,255,0.1);
}

.hero-social {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  opacity: 0.5;
}

.social-item {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.social-sep {
  opacity: 0.4;
}

/* Stats Bar */
.stats-bar {
  background-color: var(--color-surface);
  margin: 1.5rem 0;
}

.stats-inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  align-items: center;
  padding: 2rem 0;
}

.stat-col {
  text-align: center;
  padding: 1rem;
}

.stat-number {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  opacity: 0.6;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background-color: var(--color-gray-light);
}

/* Lojas Preview */
.lojas-preview {
  margin-top: 5rem;
}

.section-header {
  margin-bottom: 2.5rem;
}

.section-header.center {
  text-align: center;
}

.section-title-text {
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 0.5rem;
}

.section-subtitle {
  font-size: 0.9rem;
  opacity: 0.6;
  font-weight: 500;
}

.mt-sm { margin-top: 0.75rem; }

.home-lojas-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.home-lojas-grid:has(.home-loja-card:hover) .home-loja-card:not(:hover) {
  opacity: 0.65;
  transform: scale(0.98);
  filter: grayscale(15%);
}

.home-loja-card {
  background-color: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border-radius: var(--radius-lg);
  overflow: hidden;
  text-decoration: none;
  color: var(--color-text);
  border: 1px solid rgba(255, 255, 255, 0.9);
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s, opacity 0.4s, filter 0.4s, border-color 0.4s;
  box-shadow: 0 8px 32px rgba(26,22,20,0.04);
  position: relative;
}

.home-loja-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.8) 50%, transparent 65%);
  transform: translateX(-160%);
  transition: transform 0.75s ease;
  z-index: 5;
  pointer-events: none;
}

.home-loja-card:hover::before {
  transform: translateX(160%);
}

.home-loja-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 24px 48px rgba(0,0,0,0.1);
  border-color: rgba(255,255,255,1);
}

.home-loja-logo {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  overflow: hidden;
}

.home-loja-logo img {
  max-width: 75%;
  max-height: 75%;
  object-fit: contain;
  image-rendering: high-quality;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.home-loja-card:hover .home-loja-logo img {
  transform: scale(1.15);
}

.home-loja-body {
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  background: linear-gradient(160deg, rgba(255,255,255,0.2) 0%, rgba(255,242,220,0.3) 100%);
  transition: background 0.4s ease;
}

.home-loja-card:hover .home-loja-body {
  background: linear-gradient(160deg, rgba(255,255,255,0.5) 0%, rgba(255,234,200,0.5) 100%);
}

.loja-tag-line {
  font-size: 0;
}

.loja-tag-green {
  font-size: 0.7rem;
  font-weight: 700;
  color: #2a7a4f;
  letter-spacing: 0.5px;
}

.loja-category-line {
  font-size: 0.7rem;
  font-weight: 700;
  opacity: 0.5;
  letter-spacing: 1px;
}

.loja-cta {
  font-size: 0.8rem;
  font-weight: 800;
  margin-top: 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--color-text);
  padding: 0.6rem 1.1rem;
  background: rgba(26,22,20,0.06);
  border: 1px solid rgba(26,22,20,0.1);
  border-radius: 999px;
  align-self: flex-start;
  transition: background 0.2s, color 0.2s, border-color 0.2s, transform 0.2s;
}

.home-loja-card:hover .loja-cta {
  background: #1a1614;
  color: #fff;
  border-color: #1a1614;
  transform: translateX(2px);
}

.loja-cta svg {
  transition: transform 0.25s ease;
  flex-shrink: 0;
}

.home-loja-card:hover .loja-cta svg {
  transform: translateX(4px);
}

.lojas-more-text {
  text-align: center;
  margin-top: 3.5rem;
  padding-top: 2rem;
  border-top: 1px solid var(--color-gray-light);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  opacity: 0.5;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.lojas-contacta {
  color: var(--color-text);
  font-weight: 800;
  opacity: 1;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}
.lojas-contacta:hover { text-decoration: underline; }

/* Serviços */
.servicos-section {
  margin-top: 5rem;
}

.servicos-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1rem;
  margin-top: 2rem;
}

.servico-card {
  position: relative;
  border-radius: var(--radius-md);
  padding: 1.5rem 1.25rem;
  min-height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s;
  cursor: pointer;
  transform-style: preserve-3d;
  will-change: transform;
  overflow: hidden;
}

.servico-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 40%, rgba(0,0,0,0.1) 100%);
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
  z-index: 10;
}

.servico-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 16px 32px rgba(0,0,0,0.15);
}

.servico-card:hover::after {
  opacity: 1;
}

.serv-label {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.65;
  margin-bottom: 0.5rem;
}

.serv-time {
  font-size: clamp(2rem, 3vw, 2.5rem);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.04em;
  margin-bottom: 0.5rem;
}

.serv-price {
  font-size: 0.75rem;
  font-weight: 600;
  opacity: 0.6;
}

.serv-icon {
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
  opacity: 0.7;
}

/* Trade Banner */
.trade-banner {
  margin-top: 5rem;
}

.trade-banner-inner {
  background-color: var(--color-accent);
  color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
}

.trade-title {
  font-size: clamp(1.75rem, 3vw, 2.75rem);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 1rem;
}

.trade-desc {
  font-size: 0.95rem;
  opacity: 0.7;
  line-height: 1.6;
  margin-bottom: 2rem;
  max-width: 480px;
}

.btn-trade {
  background: transparent;
  color: var(--color-white);
  border: 1px solid rgba(255,255,255,0.4);
  padding: 0.9rem 2rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  font-size: 0.875rem;
  letter-spacing: 0.5px;
  transition: all 0.2s;
}
.btn-trade:hover {
  background: var(--color-white);
  color: var(--color-accent);
}

.trade-illustration {
  flex-shrink: 0;
}

.trade-illustration img {
  width: 300px;
  border-radius: var(--radius-md);
  opacity: 0.85;
  will-change: transform;
}

/* Zonas */
.zonas-section {
  margin-top: 5rem;
}

.zonas-tags {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.zona-tag {
  padding: 0.5rem 1.5rem;
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 800;
  cursor: pointer;
  letter-spacing: 1px;
  transition: all 0.2s;
}

.zona-tag:hover,
.zona-tag.active {
  background-color: var(--color-accent);
  color: var(--color-white);
}

/* Como Funciona Sticky Glassmorphism */
.cf-wrapper {
  height: 500vh;
  position: relative;
  margin-top: 5rem;
}

.cf-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  background: linear-gradient(135deg, #1a1614 0%, #2d2420 50%, #1a1614 100%);
  color: var(--color-white);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Blobs para o glassmorphism ter algo para desfocar */
.cf-blob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.cf-blob-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(139,100,80,0.35) 0%, transparent 70%);
  top: -150px;
  right: -100px;
  filter: blur(60px);
}

.cf-blob-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(200,169,80,0.2) 0%, transparent 70%);
  bottom: -80px;
  left: -60px;
  filter: blur(80px);
}

.cf-blob-3 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
  top: 50%;
  left: 30%;
  transform: translate(-50%, -50%);
  filter: blur(50px);
}

.cf-eyebrow {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 5px;
  opacity: 0.4;
  margin-bottom: 2.5rem;
  position: relative;
  z-index: 2;
}

.cf-stage {
  position: relative;
  width: 100%;
  max-width: 680px;
  height: 380px;
  padding: 0 2rem;
  z-index: 2;
}

.cf-step {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Glass card */
.cf-glass-card {
  background: rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.13);
  border-radius: 28px;
  padding: 2.5rem 3rem;
  width: 100%;
  text-align: center;
  box-shadow: 0 8px 48px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1);
  position: relative;
  overflow: hidden;
  transform-style: preserve-3d;
  will-change: transform;
}

.cf-glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
}

.cf-step-badge {
  display: inline-block;
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 2px;
  opacity: 0.45;
  margin-bottom: 1rem;
  padding: 0.3rem 0.9rem;
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 100px;
}

.cf-num {
  font-size: clamp(4.5rem, 14vw, 9rem);
  font-weight: 900;
  line-height: 0.85;
  letter-spacing: -0.05em;
  opacity: 0.1;
  margin-bottom: -0.75rem;
  pointer-events: none;
  user-select: none;
}

.cf-title {
  font-size: clamp(1.5rem, 3.5vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.05;
  margin-bottom: 1rem;
}

.cf-desc {
  font-size: 0.95rem;
  opacity: 0.55;
  line-height: 1.7;
  max-width: 420px;
  margin: 0 auto;
}

.cf-icon {
  margin-top: 1.75rem;
  display: flex;
  justify-content: center;
  opacity: 0.35;
}

/* Progress */
.cf-progress-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-top: 2.5rem;
  z-index: 2;
}

.cf-progress-track {
  width: 200px;
  height: 2px;
  background: rgba(255,255,255,0.15);
  border-radius: 2px;
  overflow: hidden;
}

.cf-progress-fill {
  height: 100%;
  width: 0%;
  background: rgba(255,255,255,0.7);
  border-radius: 2px;
}

.cf-dots-row {
  display: flex;
  gap: 0.5rem;
}

.cf-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: rgba(255,255,255,0.25);
  display: block;
}

/* Testimonials */
.testimonials-section {
  margin-top: 5rem;
  padding-bottom: 4rem;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.testimonial-card {
  border-radius: var(--radius-lg);
  padding: 2rem;
}

.stars {
  color: #c8a950;
  font-size: 1rem;
  margin-bottom: 1rem;
  letter-spacing: 2px;
}

.testimonial-text {
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  opacity: 0.85;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.author-avatar {
  width: 36px;
  height: 36px;
  background-color: var(--color-accent);
  color: var(--color-white);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  font-weight: 800;
  flex-shrink: 0;
}

.author-name {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  display: block;
}

.author-role {
  font-size: 0.7rem;
  opacity: 0.55;
  margin-top: 0.15rem;
}

@media (max-width: 1024px) {
  .servicos-grid { grid-template-columns: repeat(3, 1fr); }
  .hero-banner { padding: 3rem 2.5rem; min-height: 70vh; }
}

@media (max-width: 900px) {
  .hero-banner { padding: 2.5rem 1.75rem; min-height: 60vh; border-radius: var(--radius-md); }
  .hero-banner-bg::after { background: linear-gradient(to right, rgba(15,10,5,0.92) 55%, rgba(15,10,5,0.55) 100%); }
  .hero-title { font-size: clamp(2.5rem, 9vw, 4.5rem); }
  .hero-subtitle br { display: none; }
  .hero-actions { flex-wrap: wrap; }
  .hero-actions .btn-hero-primary,
  .hero-actions .btn-hero-outline { flex: 1; min-width: 160px; justify-content: center; text-align: center; }
  .hero-social { flex-wrap: wrap; gap: 0.5rem; }

  .stats-inner { grid-template-columns: 1fr 1fr; row-gap: 1.5rem; padding: 1.5rem 0; }
  .stat-divider { display: none; }

  .home-lojas-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
  .lojas-preview,
  .servicos-section,
  .trade-banner,
  .zonas-section,
  .cf-wrapper,
  .testimonials-section { margin-top: 3.5rem; }

  .servicos-grid { grid-template-columns: repeat(2, 1fr); }

  .trade-banner-inner { flex-direction: column-reverse; padding: 2.5rem; gap: 2rem; text-align: center; }
  .trade-desc { max-width: none; margin-left: auto; margin-right: auto; }
  .trade-illustration img { width: 240px; }

  .cf-stage { height: 280px; }
  .cf-desc { font-size: 0.95rem; }

  .testimonials-grid { grid-template-columns: 1fr; }

  .zonas-tags { flex-wrap: wrap; }
}

@media (max-width: 600px) {
  .hero-banner { padding: 2rem 1.25rem; min-height: 520px; align-items: flex-end; }
  .hero-badge { font-size: 0.6rem; padding: 0.35rem 0.85rem; }
  .hero-title { font-size: clamp(2.2rem, 11vw, 3.5rem); }
  .hero-subtitle { font-size: 0.9rem; }
  .hero-actions { gap: 0.6rem; }
  .hero-actions .btn-hero-primary,
  .hero-actions .btn-hero-outline { padding: 0.8rem 1.25rem; font-size: 0.8rem; }

  .stats-inner { grid-template-columns: 1fr; }
  .stat-col { padding: 0.5rem; }

  .home-lojas-grid { grid-template-columns: 1fr; }
  .home-loja-logo { height: 100px; }

  .servicos-grid { grid-template-columns: 1fr 1fr; gap: 0.75rem; }
  .servico-card { min-height: 180px; padding: 1.25rem 1rem; }
  .serv-time { font-size: 1.6rem; }

  .trade-banner-inner { padding: 2rem 1.5rem; }
  .trade-illustration img { width: 200px; }

  .steps-grid { grid-template-columns: 1fr; gap: 1.5rem; }
  .step-number { width: 52px; height: 52px; margin-bottom: 1rem; }

  .testimonial-card { padding: 1.5rem; }
  .testimonial-text { font-size: 0.9rem; }

  .zona-tag { padding: 0.45rem 1.1rem; font-size: 0.7rem; }
  .lojas-more-text { flex-direction: column; gap: 0.5rem; }
}
</style>
