import { reactive, computed } from 'vue'

const state = reactive({
  user: null,
  token: localStorage.getItem('jwt') || null
})

export const isLoggedIn = computed(() => state.user !== null)
export const currentUser = computed(() => state.user)
export const authToken = computed(() => state.token)

export function login({ user, token }) {
  state.user = user
  state.token = token
  localStorage.setItem('jwt', token)
}

export function logout() {
  state.user = null
  state.token = null
  localStorage.removeItem('jwt')
}

export function updateUser(patch) {
  if (state.user) {
    Object.assign(state.user, patch)
  }
}

export function restoreSession(user) {
  state.user = user
}
