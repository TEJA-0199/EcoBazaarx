export async function getCart(req, res, next) {
  try {
    // Placeholder implementation; wired as protected route.
    return res.json({
      status: 'ok',
      userId: req.user.id,
      items: [],
    })
  } catch (err) {
    return next(err)
  }
}

