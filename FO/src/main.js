import './assets/main.css'

import { createApp, nextTick } from 'vue'
import App from './App.vue'
import router from './router'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { authService } from './services/api'
import { restoreSession } from './stores/auth'

gsap.registerPlugin(ScrollTrigger)

// Restaurar sessão antes de montar para que as views encontrem isLoggedIn correto
const token = localStorage.getItem('jwt')
if (token) {
  try {
    const user = await authService.getMe()
    restoreSession(user)
  } catch {
    localStorage.removeItem('jwt')
  }
}

const app = createApp(App)

app.use(router)

router.afterEach(() => {
  nextTick(() => {
    ScrollTrigger.refresh()
  })
})

app.mount('#app')
