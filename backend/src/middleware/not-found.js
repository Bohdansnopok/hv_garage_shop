const HttpError = require("../utils/http-error");

function notFound(request, response, next) {
  next(new HttpError(404, `Route ${request.method} ${request.path} not found`));
}

module.exports = notFound;
