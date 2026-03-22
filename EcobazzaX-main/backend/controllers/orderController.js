export async function listOrders(req, res, next) {
  try {
    // Placeholder implementation; wired as protected route.
    return res.json({
      status: 'ok',
      userId: req.user.id,
      orders: [],
    })
  } catch (err) {
    return next(err)
  }
}

