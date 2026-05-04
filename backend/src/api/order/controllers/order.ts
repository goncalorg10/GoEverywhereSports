import { factories } from '@strapi/strapi';

function isBackOfficeUser(user: any) {
  return user?.role?.name === 'BackOffice' || user?.role?.type === 'backoffice'
}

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

    if (isBackOfficeUser(user)) return super.find(ctx)

    const entries = await strapi.documents('api::order.order').findMany({
      filters: { user: { id: { $eq: user.id } } },
      populate: { store: true, deliveryAddress: true, items: { populate: { product: true } } },
      sort: 'createdAt:desc'
    })

    return { data: entries || [] }
  },

  async findOne(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    if (isBackOfficeUser(user)) return super.findOne(ctx)

    const { id } = ctx.params
    const entry = await strapi.documents('api::order.order').findOne({
      documentId: id,
      populate: { store: true, deliveryAddress: true, items: { populate: { product: true } }, user: true }
    })

    if (!entry || entry.user?.id !== user.id) return ctx.forbidden()
    return { data: entry }
  },

  async update(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    if (isBackOfficeUser(user)) return super.update(ctx)

    return ctx.forbidden()
  }
}))
