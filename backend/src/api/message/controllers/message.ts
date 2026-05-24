import { factories } from '@strapi/strapi';

function isCourierUser(user: any) {
  return user?.role?.name === 'Courier' || user?.role?.type === 'courier'
}

function isBackOfficeUser(user: any) {
  return user?.role?.name === 'BackOffice' || user?.role?.type === 'backoffice'
}

async function resolveUser(ctx: any, strapi: any) {
  if (ctx.state.user) return ctx.state.user
  const authHeader: string = ctx.request.header?.authorization ?? ''
  if (!authHeader.startsWith('Bearer ')) return null
  const token = authHeader.slice(7)
  try {
    const jwtService = strapi.plugin('users-permissions').service('jwt')
    const { id } = await jwtService.verify(token)
    return await strapi.query('plugin::users-permissions.user').findOne({
      where: { id: Number(id) },
      populate: ['role']
    })
  } catch { return null }
}

export default factories.createCoreController('api::message.message' as any, ({ strapi }: any) => ({
  async find(ctx: any) {
    const user = await resolveUser(ctx, strapi)
    if (!user) return ctx.unauthorized()

    const { orderId } = ctx.query
    if (!orderId) return ctx.badRequest('orderId é obrigatório.')

    const order = await strapi.documents('api::order.order').findOne({
      documentId: orderId,
      populate: { user: true, courier: { populate: { user: true } } }
    })
    if (!order) return ctx.notFound()

    const isClient = order.user?.id === user.id
    const isCourier = order.courier?.user?.id === user.id
    if (!isClient && !isCourier && !isBackOfficeUser(user)) return ctx.forbidden()

    const messages = await strapi.documents('api::message.message').findMany({
      filters: { order: { documentId: { $eq: orderId } } },
      populate: { sender: { fields: ['username'] } },
      sort: 'createdAt:asc',
      pagination: { pageSize: 200 }
    })

    return { data: messages || [] }
  },

  async create(ctx: any) {
    const user = await resolveUser(ctx, strapi)
    if (!user) return ctx.unauthorized()

    const { text, orderId } = ctx.request.body?.data || {}
    if (!text?.trim()) return ctx.badRequest('Texto é obrigatório.')
    if (!orderId) return ctx.badRequest('orderId é obrigatório.')

    const order = await strapi.documents('api::order.order').findOne({
      documentId: orderId,
      populate: { user: true, courier: { populate: { user: true } } }
    })
    if (!order) return ctx.notFound()

    const isClient = order.user?.id === user.id
    const isCourier = order.courier?.user?.id === user.id
    if (!isClient && !isCourier && !isBackOfficeUser(user)) return ctx.forbidden()

    const senderRole = isCourierUser(user) ? 'courier' : 'client'

    const message = await strapi.documents('api::message.message').create({
      data: {
        text: text.trim(),
        senderRole,
        order: orderId,
        sender: user.id
      }
    })

    return { data: message }
  }
}))
