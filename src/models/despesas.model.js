// src/models/despesas.model.js
const { pool } = require("../database/db");

const despesas_models = {
  async listar_despesas() {
    const resultado = await pool.query("SELECT * FROM despesas ORDER BY id DESC");
    return resultado.rows;
  },
};

module.exports = despesas_models;