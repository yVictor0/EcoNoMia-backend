const Criar_Erro = require("../../utils/criar_error");
const jwt = require("jsonwebtoken");
const usuario_model = require("../usuarios/usuarios.model");
const criar_Erros = require("../../utils/criar_error");

const auth_controller = {
  async login(req, res, next) {
    try {
      const { email, senha_hash } = req.body;

      if (!email || !senha_hash) {
        throw Criar_Erro(400, "SENHA E EMAIL É NECESSÁRIO");
      }

      const usuario = await usuario_model.buscar_por_email(email);
      if (!usuario) {
        throw Criar_Erro(401, "DADOS INVALIDOS");
      }

      if(usuario.senha_hash !== senha_hash )
        throw criar_Erros(401, "DADOS INVALIDOS")

      const token = jwt.sign(
        {id: usuario.id, nome: usuario.nome, email: usuario.email},
        process.env.JWT_SECRET,
        { expiresIn: '8h' }
      )

      res.json({
        token,
        usuario: { id: usuario.id, nome: usuario.nome }
      })
    } catch (error) {
      next(error);
    }
  },
};

module.exports = auth_controller;