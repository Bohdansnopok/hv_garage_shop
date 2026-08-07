const { Pool } = require("pg");
const { database } = require("./env");

const pool = new Pool(database);

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL error:", error);
});

module.exports = pool;
