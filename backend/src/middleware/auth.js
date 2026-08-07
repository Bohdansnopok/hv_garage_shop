const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/env");
const HttpError = require("../utils/http-error");

function authenticate(request, response, next) {
  const authorization = request.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return next(new HttpError(401, "Authentication required"));
  }

  try {
    const token = authorization.slice("Bearer ".length);
    const payload = jwt.verify(token, jwtSecret);

    request.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };

    next();
  } catch {
    next(new HttpError(401, "Invalid or expired token"));
  }
}

function requireRole(role) {
  return (request, response, next) => {
    if (request.user?.role !== role) {
      return next(new HttpError(403, "Insufficient permissions"));
    }

    next();
  };
}

module.exports = { authenticate, requireRole };
