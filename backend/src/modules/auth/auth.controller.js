const authService = require("./auth.service");
const {
  validateRegistration,
  validateLogin,
} = require("./auth.validation");
const HttpError = require("../../utils/http-error");

async function register(request, response) {
  const credentials = validateRegistration(request.body);
  const result = await authService.register(credentials);
  response.status(201).json({ data: result });
}

async function login(request, response) {
  const credentials = validateLogin(request.body);
  const result = await authService.login(credentials);
  response.json({ data: result });
}

async function me(request, response) {
  const user = await authService.findPublicUserById(request.user.id);
  if (!user) throw new HttpError(404, "User not found");
  response.json({ data: user });
}

module.exports = { register, login, me };
