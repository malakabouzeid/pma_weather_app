export function notFoundHandler(req, res, next) {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.status = 404;
  next(error);
}

export function errorHandler(error, _req, res, _next) {
  const status = error.status || error.response?.status || 500;
  const message =
    status === 500 ? "An unexpected server error occurred." : error.message;

  res.status(status).json({
    message,
    details: process.env.NODE_ENV === "production" ? undefined : error.details
  });
}
