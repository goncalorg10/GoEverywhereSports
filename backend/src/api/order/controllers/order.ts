import { factories } from '@strapi/strapi';

function isBackOfficeUser(user: any) {
  return user?.role?.name === 'BackOffice' || user?.role?.type === 'backoffice'
}

function isCourierUser(user: any) {
  return user?.role?.name === 'Courier' || user?.role?.type === 'courier'
}

const COURIER_ORDER_POPULATE = {
  store: true,
  deliveryAddress: true,
  user: true,
  items: { populate: { product: { populate: { image: true } } } },
  courier: { populate: { user: true, avatar: true } }
}

const COURIER_STATUS_TRANSITIONS: Record<string, string> = {
  atribuido: 'em_recolha',
  em_recolha: 'em_transito',
  em_transito: 'no_destino',
  no_destino: 'entregue'
}

function generateOrderNumber(): string {
  return 'EX-' + Date.now().toString(36).toUpperCase()
}

export default factories.createCoreController('api::order.order' as any, ({ strapi }: any) => ({
  async create(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    const rawData = ctx.request.body?.data || {}

    // Troca de encomenda — criada pelo courier
    if (rawData.isExchange && isCourierUser(user)) {
      const { originalOrderId, items } = rawData

      if (!originalOrderId || !Array.isArray(items) || items.length === 0)
        return ctx.badRequest('Dados de troca inválidos.')

      // Validar que o courier é dono da encomenda original
      const originalOrder = await strapi.documents('api::order.order').findOne({
        documentId: originalOrderId,
        populate: { store: true, deliveryAddress: true, user: true, courier: { populate: { user: true } } }
      })
      if (!originalOrder) return ctx.notFound('Encomenda original não encontrada.')
      if (originalOrder.courier?.user?.id !== user.id) return ctx.forbidden()

      // Obter o courier profile do utilizador
      const courierProfiles = await strapi.documents('api::courier-profile.courier-profile').findMany({
        filters: { user: { id: { $eq: user.id } } }
      })
      const courierProfile = courierProfiles[0]
      if (!courierProfile) return ctx.badRequest('Perfil de estafeta não encontrado.')

      // Criar a nova encomenda de troca
      const newOrder = await strapi.documents('api::order.order').create({
        data: {
          orderNumber: generateOrderNumber(),
          orderStatus: 'em_recolha',
          isExchange: true,
          priority: originalOrder.priority || 'standard',
          store: originalOrder.store?.documentId,
          deliveryAddress: originalOrder.deliveryAddress?.documentId,
          user: originalOrder.user?.documentId,
          courier: courierProfile.documentId,
          totalDistanceKm: rawData.totalDistanceKm != null ? parseFloat(parseFloat(rawData.totalDistanceKm).toFixed(1)) : null,
          etaMinutes:      rawData.etaMinutes      != null ? Math.round(rawData.etaMinutes)                             : null,
          distanceKm:      rawData.distanceKm      != null ? parseFloat(parseFloat(rawData.distanceKm).toFixed(1))      : originalOrder.distanceKm,
          distanceMin:     rawData.distanceMin      != null ? Math.round(rawData.distanceMin)                            : originalOrder.distanceMin,
          total: originalOrder.total,
          subtotal: originalOrder.subtotal,
          deliveryCost: originalOrder.deliveryCost,
        }
      })

      // Criar os order-items da nova encomenda
      for (const item of items) {
        await strapi.documents('api::order-item.order-item').create({
          data: {
            order: newOrder.documentId,
            product: item.productDocumentId,
            variant: item.variantDocumentId,
            quantity: item.quantity ?? 1,
            unitPrice: item.unitPrice ?? 0,
          }
        })
      }

      // Marcar encomenda original como trocada
      await strapi.documents('api::order.order').update({
        documentId: originalOrderId,
        data: { orderStatus: 'trocado' }
      })

      return { data: newOrder }
    }

    // Encomenda normal (cliente)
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

    if (isCourierUser(user)) {
      const entries = await strapi.documents('api::order.order').findMany({
        filters: { courier: { user: { id: { $eq: user.id } } } },
        populate: COURIER_ORDER_POPULATE,
        sort: 'updatedAt:desc'
      })
      return { data: entries || [] }
    }

    // Cliente — só as suas próprias encomendas
    const entries = await strapi.documents('api::order.order').findMany({
      filters: { user: { id: { $eq: user.id } } },
      populate: { store: true, deliveryAddress: true, items: { populate: { product: true } }, courier: { populate: { user: true } } },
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
      populate: { store: true, deliveryAddress: true, items: { populate: { product: true, variant: true } }, user: true, courier: { populate: { user: true } } }
    })

    if (!entry) return ctx.notFound()

    if (isCourierUser(user)) {
      if (entry.courier?.user?.id !== user.id) return ctx.forbidden()
      return { data: entry }
    }

    if (entry.user?.id !== user.id) return ctx.forbidden()
    return { data: entry }
  },

  async update(ctx: any) {
    const user = ctx.state.user
    if (!user) return ctx.unauthorized()

    if (isBackOfficeUser(user)) return super.update(ctx)

    if (isCourierUser(user)) {
      const { id } = ctx.params
      const entry = await strapi.documents('api::order.order').findOne({
        documentId: id,
        populate: { courier: { populate: { user: true } } }
      })

      if (!entry) return ctx.notFound()
      if (entry.courier?.user?.id !== user.id) return ctx.forbidden()

      const { orderStatus, etaMinutes, totalDistanceKm, currentEta } = ctx.request.body?.data || {}

      // Rejeição: atribuido → confirmado (remove courier)
      if (orderStatus === 'confirmado' && entry.orderStatus === 'atribuido') {
        const updated = await strapi.documents('api::order.order').update({
          documentId: id,
          data: { orderStatus: 'confirmado', courier: null }
        })
        return { data: updated }
      }

      // Actualização de ETA em curso sem mudança de estado
      if (!orderStatus && currentEta != null) {
        const updated = await strapi.documents('api::order.order').update({
          documentId: id,
          data: { currentEta: Math.round(currentEta) }
        })
        return { data: updated }
      }

      if (!orderStatus || COURIER_STATUS_TRANSITIONS[entry.orderStatus] !== orderStatus) {
        return ctx.badRequest('Transição de estado inválida.')
      }

      const updateData: any = { orderStatus }
      // Ao aceitar (atribuido → em_recolha), guarda ETA e distância total calculados no PWA
      if (orderStatus === 'em_recolha') {
        if (etaMinutes != null) updateData.etaMinutes = Math.round(etaMinutes)
        if (totalDistanceKm != null) updateData.totalDistanceKm = parseFloat(parseFloat(totalDistanceKm).toFixed(1))
      }

      const updated = await strapi.documents('api::order.order').update({
        documentId: id,
        data: updateData
      })

      // Decrementa stock das variantes ao entregar
      if (orderStatus === 'entregue') {
        try {
          const orderWithItems = await strapi.documents('api::order.order').findOne({
            documentId: id,
            populate: { items: { populate: { variant: true } } }
          })
          for (const item of (orderWithItems?.items || [])) {
            if (!item.variant?.documentId) continue
            const newStock = Math.max(0, (item.variant.stock ?? 0) - (item.quantity ?? 1))
            await strapi.documents('api::product-variant.product-variant').update({
              documentId: item.variant.documentId,
              data: { stock: newStock }
            })
          }
        } catch (e) {
          strapi.log.error('Erro ao decrementar stock após entrega:', e)
          console.error('[stock] error:', e)
        }
      }

      return { data: updated }
    }

    return ctx.forbidden()
  }
}))
