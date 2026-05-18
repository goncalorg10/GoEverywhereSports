/**
 * courier-profile controller
 */
import { factories } from '@strapi/strapi';

function isBackOfficeUser(user: any) {
  return user?.role?.name === 'BackOffice' || user?.role?.type === 'backoffice'
}

const COURIER_PROFILE_POPULATE = {
  user: { fields: ['id', 'username', 'email'] },
  avatar: { fields: ['url', 'formats'] }
}

export default factories.createCoreController('api::courier-profile.courier-profile', ({ strapi }: any) => ({

  async find(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    if (isBackOfficeUser(user)) return super.find(ctx)

    // Courier (e qualquer outro role) — devolve apenas o seu próprio perfil
    const entries = await strapi.documents('api::courier-profile.courier-profile').findMany({
      filters: { user: { id: { $eq: user.id } } },
      populate: COURIER_PROFILE_POPULATE
    })
    return { data: entries || [] }
  },

  async findOne(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    if (isBackOfficeUser(user)) return super.findOne(ctx)

    const { id } = ctx.params
    const entry = await strapi.documents('api::courier-profile.courier-profile').findOne({
      documentId: id,
      populate: COURIER_PROFILE_POPULATE
    })

    if (!entry) return ctx.notFound()
    if (entry.user?.id !== user.id) return ctx.forbidden()
    return { data: entry }
  },

  async update(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    if (isBackOfficeUser(user)) return super.update(ctx)

    const { id } = ctx.params
    const entry = await strapi.documents('api::courier-profile.courier-profile').findOne({
      documentId: id,
      populate: { user: { fields: ['id'] } }
    })

    if (!entry) return ctx.notFound()
    if (entry.user?.id !== user.id) return ctx.forbidden()

    const updated = await strapi.documents('api::courier-profile.courier-profile').update({
      documentId: id,
      data: ctx.request.body?.data || {}
    })
    return { data: updated }
  }
}))
