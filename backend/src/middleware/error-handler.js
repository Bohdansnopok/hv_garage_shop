function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    return next(error);
  }

  if (error.code === "23505") {
    return response.status(409).json({
      error: "A record with this unique value already exists",
    });
  }

  if (error.code === "LIMIT_FILE_SIZE") {
    return response.status(413).json({ error: "Зображення має бути не більше 5 МБ" });
  }

  const status = error.status || 500;

  if (status >= 500) {
    console.error(error);
  }

  response.status(status).json({
    error: status >= 500 ? "Internal server error" : error.message,
    ...(error.details && { details: error.details }),
  });
}

module.exports = errorHandler;
