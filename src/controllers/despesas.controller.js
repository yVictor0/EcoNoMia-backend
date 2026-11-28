// src/controllers/despesas.controller.js
const despesas_models = require("../models/despesas.model");

const despesas_controler = {
  async listar_despesas(req, res) {
    try {
      const despesas = await despesas_models.listar_despesas();
      return res.json(despesas);
    } catch (error) {
      console.error("ERRO AO LISTAR DESPESAS:", error);
      return res.status(500).json({ erro: "ERRO INTERNO DO SERVIDOR" });
    }
  },
};

module.exports = despesas_controler;