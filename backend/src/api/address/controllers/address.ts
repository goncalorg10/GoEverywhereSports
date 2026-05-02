import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::address.address' as any, ({ strapi }: any) => ({
  async find(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    const entries = await strapi.documents('api::address.address').findMany({
      filters: { user: { id: { $eq: user.id } } }
    })

    return { data: entries || [] }
  },

  async create(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    const rawData = ctx.request.body?.data || {}
    const entry = await strapi.documents('api::address.address').create({
      data: { ...rawData, user: user.id }
    })

    return { data: entry }
  },

  async update(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    const rawData = ctx.request.body?.data || {}
    const entry = await strapi.documents('api::address.address').update(ctx.params.id, {
      data: rawData
    })

    return { data: entry }
  },

  async delete(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    await strapi.documents('api::address.address').delete(ctx.params.id)
    return { data: null }
  }
}))
