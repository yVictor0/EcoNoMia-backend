// src/router/despesas.route.js
const express = require("express");
const router = express.Router();
const despesas_controller = require("../controllers/despesas.controller");
const despesas_controler = require("../controllers/despesas.controller");

router.get("/despesas", despesas_controller.listar_despesas);
router.post("/despesas", despesas_controller.criar_despesas);
router.delete("/despesas/:id", despesas_controller.deletar_despesas)

module.exports = router;