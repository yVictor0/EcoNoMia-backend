const express = require("express");
const router = express.Router();
const despesas_controller = require("./despesas.controller");
const {autenticarToken, adm_on}  = require("../../middlewares/autenticar");

router.get("/", autenticarToken, despesas_controller.listar_despesas);
router.get("/usuario/:id", autenticarToken, despesas_controller.buscar_usuario_despesa);
router.get("/:id", autenticarToken, despesas_controller.listar_despesas_id);

router.post("/", autenticarToken, despesas_controller.criar_despesas);
router.delete("/:id", despesas_controller.deletar_despesas)
router.put("/:id", despesas_controller.atualizar_despesas)

module.exports = router;