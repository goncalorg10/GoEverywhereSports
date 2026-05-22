export default {
  routes: [
    {
      method: 'GET',
      path: '/product-variants/by-product/:productId',
      handler: 'product-variant.byProduct',
      config: { auth: { scope: [] } }
    }
  ]
}
