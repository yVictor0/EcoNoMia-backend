const despesas_models = require("./despesas.model");

const erro500 = "ERRO INTERNO DO SERVER";

function parseId(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

const despesas_controller = {
  async listar_despesas(req, res) {
    try {
      const despesas = await despesas_models.listar_despesas();
      return res.status(200).json(despesas);
    } catch (error) {
      console.error("ERRO AO LISTAR DESPESAS:", error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async listar_despesas_id(req, res) {
    const despesas_id = parseId(req.params.id);
    if (!despesas_id) {
      return res.status(400).json({ erro: "ID INVALIDO" });
    }

    try {
      const despesas = await despesas_models.listar_despesas_id(despesas_id);
      if (!despesas) {
        return res.status(404).json({ erro: "DESPESA NÃO ENCONTRADA" });
      }
      return res.status(200).json({ sucesso: "DESPESA ENCONTRADA!", despesas });
    } catch (error) {
      console.error("ERRO AO BUSCAR DESPESA POR ID:", error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async buscar_usuario_despesa(req, res) {
    const usuarios_despesas = parseId(req.params.id);
    if (!usuarios_despesas) {
      return res.status(400).json({ erro: "ID INVALIDO" });
    }

    try {
      const usuario_despesa = await despesas_models.buscar_usuario_despesa(usuarios_despesas);
      if (!usuario_despesa || usuario_despesa.length === 0) {
        return res.status(404).json({ erro: "ESSE USUARIO N POSSUI DESPESA" });
      }
      return res.status(200).json({ sucesso: "DESPESAS DO USUARIO", usuario_despesa });
    } catch (error) {
      console.error("ERRO AO BUSCAR DESPESAS DO USUARIO:", error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async criar_despesas(req, res) {
    const usuarios_id = req.usuario?.id ?? req.usuario?.usuarioId;
    if (!usuarios_id) {
      return res.status(401).json({ erro: "USUÁRIO NÃO IDENTIFICADO NO TOKEN" });
    }

    const { icone, descricao, valor } = req.body;
    if (!icone || !descricao || valor === undefined || valor === null) {
      return res.status(400).json({ erro: "PREENCHA ICONE, DESCRICAO E VALOR" });
    }

    try {
      const despesa = await despesas_models.criar_despesas({
        icone,
        descricao,
        valor,
        usuarios_id,
      });
      return res.status(201).json({ sucesso: "DESPESA FOI CRIADA", despesa });
    } catch (error) {
      console.error("ERRO AO CRIAR DESPESA:", error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async deletar_despesas(req, res) {
    const despesas_id = parseId(req.params.id);
    if (!despesas_id) {
      return res.status(400).json({ erro: "ID INVALIDO" });
    }

    try {
      const deletar = await despesas_models.deletar_despesas(despesas_id);
      if (!deletar) {
        return res.status(404).json({ erro: "DESPESA NÃO ENCONTRADA" });
      }
      return res.status(200).json({ sucesso: "DESPESA DELETADA", despesa: deletar });
    } catch (error) {
      console.error("ERRO AO DELETAR DESPESA:", error);
      return res.status(500).json({ erro: erro500 });
    }
  },

  async atualizar_despesas(req, res) {
    const despesas_id = parseId(req.params.id);
    if (!despesas_id) {
      return res.status(400).json({ erro: "ID INVALIDO" });
    }

    try {
      const atualizar = await despesas_models.atualizar_despesas(despesas_id, req.body);
      if (!atualizar) {
        return res.status(404).json({ erro: "DESPESA NÃO ENCONTRADA" });
      }
      return res.status(200).json({ sucesso: "DESPESA ATUALIZADA", despesa: atualizar });
    } catch (error) {
      console.error("ERRO AO ATUALIZAR DESPESA:", error);
      return res.status(500).json({ erro: erro500 });
    }
  },
};

module.exports = despesas_controller;
