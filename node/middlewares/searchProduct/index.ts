export async function searchProduct(
  ctx: Context,
  next: () => Promise<unknown>
) {
  ctx.vtex.locale = 'pt-BR'
  const {
    clients: { catalogGraphQL },
    vtex: { route },
  } = ctx
  const { productId } = route.params as { productId: string }

  if (!productId) {
    ctx.status = 400
    ctx.body = { error: 'productId não informado' }
    return
  }
  try {
    await catalogGraphQL.product(productId)
    ctx.status = 200
    ctx.body = { message: 'success' }
  } catch (error) {
    ctx.status = 400
    ctx.body = { error }
  }
  await next()
}
