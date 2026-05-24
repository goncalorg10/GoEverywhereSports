export default {
  routes: [
    {
      method: 'GET',
      path: '/messages',
      handler: 'api::message.message.find',
      config: { auth: false, policies: [], middlewares: [] }
    },
    {
      method: 'POST',
      path: '/messages',
      handler: 'api::message.message.create',
      config: { auth: false, policies: [], middlewares: [] }
    }
  ]
}
