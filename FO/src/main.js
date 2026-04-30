import './assets/main.css'

import { createApp, nextTick } from 'vue'
import App from './App.vue'
import router from './router'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'

gsap.registerPlugin(ScrollTrigger)

const app = createApp(App)

app.use(router)

router.afterEach(() => {
  nextTick(() => {
    ScrollTrigger.refresh()
  })
})

app.mount('#app')
