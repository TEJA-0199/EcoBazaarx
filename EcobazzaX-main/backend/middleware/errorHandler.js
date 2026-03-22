export function notFoundHandler(req, res, next) {
  res.status(404).json({
    status: 'error',
    message: `Route not found: ${req.originalUrl}`,
  })
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  let status = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : err.status || 500
  let message = err.message || 'Internal server error'

  if (err.code === 'ER_DUP_ENTRY') {
    status = 409
    message = 'Duplicate entry violates unique constraint.'
  } else if (err.code === 'ER_NO_REFERENCED_ROW_2' || err.code === 'ER_ROW_IS_REFERENCED_2') {
    status = 409
    message = 'Operation violates foreign key constraint.'
  } else if (err.code === 'ER_TRUNCATED_WRONG_VALUE_FOR_FIELD' || err.code === 'ER_TRUNCATED_WRONG_VALUE') {
    status = 400
    message = 'Invalid value for one or more fields.'
  }

  // eslint-disable-next-line no-console
  console.error('🔥 BACKEND ERROR:', err)

  res.status(status).json({
    status: 'error',
    message,
  })
}
