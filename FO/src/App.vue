<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { useRoute } from 'vue-router'
import { authService } from '@/services/api'
import { restoreSession } from '@/stores/auth'

const route = useRoute()

onMounted(async () => {
  const token = localStorage.getItem('jwt')
  if (token) {
    try {
      const user = await authService.getMe()
      restoreSession(user)
    } catch {
      localStorage.removeItem('jwt')
    }
  }
})
</script>

<template>
  <div class="app-layout">
    <SiteHeader v-if="!['login', 'registo', 'contactar-estafeta'].includes(route.name)" />
    <main class="main-content">
      <RouterView v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </main>
    <SiteFooter v-if="!['login', 'registo', 'contactar-estafeta'].includes(route.name)" />
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
}

</style>
