require('dotenv').config();


const despesas_models = require("./despesas.model");

const erro500 = "ERRO INTERNO DO SERVER";
const email_livre = process.env.EMAIL_ADM;

const despesas_controller = {
  async listar_despesas(req, res) {
    try {
      const { id, role, email } = req.usuario;
      const acesso_livre = role === "dev" || role === "admin" || email_livre.includes(email);

      if (acesso_livre) {
        const despesas = await despesas_models.listar_despesas();
        return res.status(200).json({ sucesso: "DESPESAS ENCONTRADAS!", despesas });
      }

      const minhas_despesas = await despesas_models.buscar_usuario_despesa(id);
      return res.status(200).json({ sucesso: "DESPESAS ENCONTRADAS!", despesas: minhas_despesas });
    } catch (error) {
      console.error("ERRO AO LISTAR DESPESAS:", error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async listar_despesas_id(req, res) {
    const despesas_id = Number(req.params.id);
    if (!Number.isInteger(despesas_id) || despesas_id <= 0) {
      return res.status(400).json({ erro: "ID INVALIDO" });
    }

    try {
      const { id: usuario_id, role, email } = req.usuario;
      const despesas = await despesas_models.listar_despesas_id(despesas_id);

      if (!despesas) {
        return res.status(404).json({ erro: "DESPESA NÃO ENCONTRADA" });
      }

      const acesso_livre = role === "dev" || role === "admin" || email_livre.includes(email);

      if (!acesso_livre && despesas.usuarios_id !== usuario_id) {
        return res.status(403).json({ erro: "ACESSO NEGADO A ESTA DESPESA" });
      }

      return res.status(200).json({ sucesso: "DESPESA ENCONTRADA!", despesas });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async buscar_usuario_despesa(req, res) {
    const usuarios_despesas = Number(req.params.id);
    if (!Number.isInteger(usuarios_despesas) || usuarios_despesas <= 0) {
      return res.status(400).json({ erro: "ID INVALIDO" });
    }

    try {
      const { id: usuario_id_on, role, email } = req.usuario;
      if (!usuario_id_on) {
        return res.status(401).json({ erro: "USUARIO NÃO IDENTIFICADO" });
      }

      const acesso_livre = role === "dev" || role === "admin" || email_livre.includes(email);

      if (!acesso_livre && usuarios_despesas !== usuario_id_on) {
        return res.status(403).json({ erro: "ACESSO NEGADO ÀS DESPESAS DE OUTRO USUÁRIO" });
      }

      const usuario_despesa = await despesas_models.buscar_usuario_despesa(usuarios_despesas);
      if (!usuario_despesa || usuario_despesa.length === 0) {
        return res.status(404).json({ erro: "ESSE USUARIO N POSSUI DESPESA" });
      }

      return res.status(200).json({ sucesso: "DESPESAS DO USUARIO", usuario_despesa });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async criar_despesas(req, res) {
    const usuarios_id = req.usuario?.id ?? req.usuario?.usuarioId;
    if (!usuarios_id) {
      return res.status(401).json({ erro: "USUÁRIO NÃO IDENTIFICADO NO TOKEN" });
    }

    try {
      const despesa = await despesas_models.criar_despesas({
        ...req.body,
        usuarios_id,
      });
      return res.status(201).json({ sucesso: "DESPESA FOI CRIADA", despesa });
    } catch (error) {
      console.error("ERRO AO CRIAR DESPESA", error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async deletar_despesas(req, res) {
    const despesas_id = Number(req.params.id);
    if (!Number.isInteger(despesas_id) || despesas_id <= 0) {
      return res.status(400).json({ erro: "ID INVALIDO" });
    }

    try {
      const deletar = await despesas_models.deletar_despesas(despesas_id);
      if (!deletar) {
        return res.status(404).json({ erro: "DESPESA NÃO ENCONTRADA" });
      }

      return res.json({ sucesso: "DESPESA DELETADA", despesa: deletar });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async atualizar_despesas(req, res) {
    const despesas_id = Number(req.params.id);
    if (!Number.isInteger(despesas_id) || despesas_id <= 0) {
      return res.status(400).json({ erro: "ID INVALIDO" });
    }

    try {
      const atualizar = await despesas_models.atualizar_despesas(despesas_id, req.body);

      if (!atualizar) {
        return res.status(404).json({ erro: "DESPESA NÃO ENCONTRADA" });
      }

      return res.json({ sucesso: "DESPESA ATUALIZADA", despesa: atualizar });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ erro: erro500 });
    }
  },
};

module.exports = despesas_controller;