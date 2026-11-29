const usuarios_model = require("../models/usuarios.model")

const usuarios_controller = {
    async listar_usuarios(req, res){
        try{
            const usuarios = await usuarios_model.listar_usuarios()
            return res.json(usuarios)
        }catch(error){
            console.error("ERRO AO LISTAR USUARIOS", error)
            return res.status(500).json({ erro: "ERRO INTERNO DO SERVIDOR" })
        }
    }
}

module.exports = usuarios_controller