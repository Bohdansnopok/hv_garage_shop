const HttpError = require("../../utils/http-error");

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function validateRegistration(payload) {
  if (!payload || Array.isArray(payload) || typeof payload !== "object") {
    throw new HttpError(400, "Request body must be a JSON object");
  }

  const name = String(payload.name || "").trim();
  const email = normalizeEmail(payload.email);
  const password = String(payload.password || "");

  if (name.length < 2 || name.length > 120) {
    throw new HttpError(400, "Name must contain 2 to 120 characters");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, "Invalid email");
  }

  if (password.length < 8 || password.length > 72) {
    throw new HttpError(400, "Password must contain 8 to 72 characters");
  }

  return { name, email, password };
}

function validateLogin(payload) {
  if (!payload || Array.isArray(payload) || typeof payload !== "object") {
    throw new HttpError(400, "Request body must be a JSON object");
  }

  const email = normalizeEmail(payload.email);
  const password = String(payload.password || "");

  if (!email || !password) {
    throw new HttpError(400, "Email and password are required");
  }

  return { email, password };
}

module.exports = { validateRegistration, validateLogin };
