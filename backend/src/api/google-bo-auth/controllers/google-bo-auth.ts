export default {
  async callback(ctx: any) {
    const { access_token } = ctx.query
    if (!access_token) return ctx.badRequest('access_token é obrigatório.')

    // Valida o token com a API do Google e obtém o email
    const googleRes = await fetch(
      `https://www.googleapis.com/oauth2/v3/userinfo?access_token=${access_token}`
    )
    if (!googleRes.ok) return ctx.badRequest('Token do Google inválido.')
    const googleUser: any = await googleRes.json()

    const email: string = googleUser.email
    if (!email) return ctx.badRequest('Não foi possível obter o email do Google.')

    // Procura o utilizador no Strapi pelo email
    const user = await strapi.query('plugin::users-permissions.user').findOne({
      where: { email },
      populate: ['role']
    })

    if (!user) {
      return ctx.unauthorized('Não existe nenhuma conta Strapi com este email. Contacta o administrador.')
    }

    // Verifica se tem role BackOffice
    const roleName: string = user.role?.name ?? ''
    const roleType: string = user.role?.type ?? ''
    if (roleName !== 'BackOffice' && roleType !== 'backoffice') {
      return ctx.forbidden('Acesso negado. Esta conta não tem permissões de Back Office.')
    }

    // Gera o JWT do Strapi para este utilizador
    const jwt = strapi.plugin('users-permissions').service('jwt').issue({ id: user.id })

    return ctx.send({ jwt, user })
  }
}
