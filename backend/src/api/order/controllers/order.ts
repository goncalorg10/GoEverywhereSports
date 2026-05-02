import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::order.order' as any, ({ strapi }: any) => ({
  async create(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    const rawData = ctx.request.body?.data || {}
    const { status: _ignored, ...safeData } = rawData
    const entry = await strapi.documents('api::order.order').create({
      data: { ...safeData, user: user.id, orderStatus: 'pendente' }
    })

    return { data: entry }
  },

  async find(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    const entries = await strapi.documents('api::order.order').findMany({
      filters: { user: { id: { $eq: user.id } } },
      populate: { store: true, deliveryAddress: true, items: { populate: { product: true } } },
      sort: 'createdAt:desc'
    })

    return { data: entries || [] }
  }
}))
