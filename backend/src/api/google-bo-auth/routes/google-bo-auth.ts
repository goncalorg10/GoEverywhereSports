export default {
  routes: [
    {
      method: 'GET',
      path: '/bo-google/login',
      handler: 'google-bo-auth.callback',
      config: { auth: false }
    }
  ]
}
