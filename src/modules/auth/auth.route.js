const express = require('express')
const router = express.Router()
const auth_controller = require("./auth.controller")
const usuarios_controller = require("../usuarios/usuarios.controller")

router.post("/login", auth_controller.login)
router.post("/register", usuarios_controller.criar_usuario)

module.exports = router