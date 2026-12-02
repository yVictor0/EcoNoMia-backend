require('dotenv').config();

const usuarios_models = require("./usuarios.model")


const email_livre = process.env.EMAIL_ADM;

const usuarios_controller = {
    async listar_usuarios(req, res){
        try{
            const { id, role, email } = req.usuario;
            const acesso_livre = role === "dev" || role === "admin" || email_livre.includes(email);

            if (acesso_livre) {
                const usuarios = await usuarios_models.listar_usuarios()
                return res.status(200).json({  sucesso: "USUARIOS ENCONTRADOS!", usuarios })
            }
            
            const meu_usuario = await usuarios_models.listar_usuarios_id(id)
            return res.status(200).json({  sucesso: "SEU USUARIO:", meu_usuario })
            
        }catch(error){
            console.error("ERRO AO LISTAR USUARIOS", error)
            return res.status(500).json({ erro: "ERRO INTERNO DO SERVIDOR" })
        }
    },
    async listar_usuarios_id(req, res){
        const usuarios_id = Number(req.params.id)
        if(!Number.isInteger(usuarios_id)|| usuarios_id <= 0){
            return res.status(400).json({ erro: "ID INVALIDO" })
        }
        try{
            const usuarios = await usuarios_models.listar_usuarios_id(usuarios_id)
            if(!usuarios){
                return res.status(404).json({ erro: "USUARIO NÃO ENCONTRADO" })
            }
            return res.status(200).json({ sucesso: "USUARIOS ENCONTRADO!", usuarios: usuarios })
        }catch(error){
            console.error(error)
            return res.status(500).json({ erro: "ERRO INTERNO DO SERVIDOR" })
        }
    },
    async criar_usuario(req, res){
        try{
            const usuario = await usuarios_models.criar_usuario(req.body)
            return res.status(201).json({ sucesso: "USUARIO CRIADO", usuario })
        }catch(error){
            console.error("ERRO AO CRIAR USUARIO", error)
            return res.status(500).json({ erro: "ERRO INTERNO DO SERVIDOR" })
        }
    },
}

module.exports = usuarios_controller