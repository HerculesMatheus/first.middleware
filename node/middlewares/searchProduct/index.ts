export async function searchProduct(
  ctx: Context,
  next: () => Promise<unknown>
) {
  const {
    clients: { catalogGraphQL },
    vtex: { route },
  } = ctx
  const { productId } = route.params as { productId: string }

  if (!productId || productId == '') {
    ctx.status = 400
    ctx.body = { error: 'productId não informado' }
    return
  }

  try {
    const product = await catalogGraphQL.product(productId)
    ctx.status = 200
    ctx.body = { message: 'success', product }
  } catch (error) {
    ctx.status = 400
    ctx.body = { error }
  }
  await next()
}
