import { reactive, computed } from 'vue'

const state = reactive({
  user: null
})

export const isLoggedIn = computed(() => state.user !== null)
export const currentUser = computed(() => state.user)

export function login({ email, name = 'Ricardo Silva', phone = '+351 912 345 678' }) {
  state.user = { email, name, phone }
}

export function logout() {
  state.user = null
}

export function updateUser(patch) {
  if (state.user) {
    Object.assign(state.user, patch)
  }
}
