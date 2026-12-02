const express = require("express")
const router = express.Router()
const usuarios_controller = require("./usuarios.controller")
const {autenticarToken, adm_on}  = require("../../middlewares/autenticar");

router.get("/", autenticarToken, usuarios_controller.listar_usuarios)
router.get("/:id", autenticarToken, usuarios_controller.listar_usuarios_id)
router.post("/", autenticarToken, usuarios_controller.criar_usuario)


module.exports = router;