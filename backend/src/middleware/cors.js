const { frontendUrl } = require("../config/env");

function cors(request, response, next) {
  response.setHeader("Access-Control-Allow-Origin", frontendUrl);
  response.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST,PATCH,DELETE,OPTIONS",
  );
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (request.method === "OPTIONS") {
    return response.sendStatus(204);
  }

  next();
}

module.exports = cors;
