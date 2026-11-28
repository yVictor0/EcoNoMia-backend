const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("connect", () => {
  console.log("Conectado ao banco de dados");
});

pool.on("error", (err) => {
  console.error("Erro inesperado no pool do banco", err);
  process.exit(1);
});

module.exports = { pool };