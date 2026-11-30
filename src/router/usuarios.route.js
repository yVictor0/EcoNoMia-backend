const express = require("express")
const router = express.Router()
const usuarios_controller = require("../controllers/usuarios.controller")


router.get("/", usuarios_controller.listar_usuarios)
router.get("/:id", usuarios_controller.listar_usuarios_id)
router.post("/", usuarios_controller.criar_usuario)


module.exports = router;