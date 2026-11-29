const express = require("express");
const router = express.Router();
const despesas_controller = require("../controllers/despesas.controller");
const despesas_controler = require("../controllers/despesas.controller");

router.get("/", despesas_controller.listar_despesas);
router.get("/:id", despesas_controler.listar_despesas_id)
router.post("/", despesas_controller.criar_despesas);
router.delete("/:id", despesas_controller.deletar_despesas)
router.put("/:id", despesas_controler.atualizar_despesas)
module.exports = router;