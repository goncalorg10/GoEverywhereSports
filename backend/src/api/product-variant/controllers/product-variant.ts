import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::product-variant.product-variant' as any, ({ strapi }: any) => ({
  async byProduct(ctx: any) {
    const { productId } = ctx.params
    if (!productId) return ctx.badRequest('productId obrigatório.')

    const variants = await strapi.documents('api::product-variant.product-variant').findMany({
      filters: { product: { documentId: { $eq: productId } } },
      fields: ['size', 'stock']
    })

    return { data: variants || [] }
  }
}))
