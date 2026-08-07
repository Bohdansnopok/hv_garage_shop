const express = require("express");
const path = require("node:path");
const helmet = require("helmet");
const routes = require("./routes");
const cors = require("./middleware/cors");
const notFound = require("./middleware/not-found");
const errorHandler = require("./middleware/error-handler");

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors);
app.use(express.json({ limit: "1mb" }));
app.use("/uploads", express.static(path.resolve(__dirname, "../uploads"), {
  fallthrough: false,
  maxAge: "7d",
}));

app.get("/health", (request, response) => {
  response.json({ status: "ok" });
});

app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
