const express = require("express")
const router = express.Router()
const usuarios_controller = require("../controllers/usuarios.controller")


router.get("/", usuarios_controller.listar_usuarios)

module.exports = router;