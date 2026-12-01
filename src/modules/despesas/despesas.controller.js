const despesas_models = require("./despesas.model");

const despesas_controller = {
  async listar_despesas(req, res) {
    try {
      const despesas = await despesas_models.listar_despesas();
      return res.json(despesas);
    } catch (error) {
      console.error("ERRO AO LISTAR DESPESAS:", error);
      return res.status(500).json({ erro: "ERRO INTERNO DO SERVIDOR" });
    }
  },

  async listar_despesas_id(req, res){
    const despesas_id = Number(req.params.id)
    if(!Number.isInteger(despesas_id)|| despesas_id <= 0){
      return res.status(400).json({ erro: "ID INVALIDO" })
    }
    try{
      const despesas = await despesas_models.listar_despesas_id(despesas_id)
      if(!despesas){
        return res.status(404).json({ erro: "DESPESA NÃO ENCONTRADA" })
      }
      return res.status(200).json({ sucesso: "DESPESA ENCONTRADA!", despesas: despesas })
    }catch(error){
      console.error(error)
      return res.status(500).json({ erro: "ERRO INTERNO DO SERVIDOR" })
    }
  },

  async buscar_usuario_despesa(req, res){
    const usuarios_despesas = Number(req.params.id)
      if(!Number.isInteger(usuarios_despesas) || usuarios_despesas <= 0){
        return res.status(400).json({ erro: "ID INVALIDO" })
      }
    try{
        const usuario_despesa = await despesas_models.buscar_usuario_despesa(usuarios_despesas);
        if(!usuario_despesa || usuario_despesa.length === 0){
          return res.status(404).json({ erro: "ESSE USUARIO N POSSUI DESPESA" })
        }
        return res.status(200).json({ sucesso: "USUARIO ENCONTRADO",usuario_despesa : usuario_despesa  })
    }catch(error){
      console.error(error)
      return res.status(500).json({ erro: "ERRO INTERNO DO SERVIDRO"})
    }
  },

  async criar_despesas(req, res){
    try{
      const despesa = await despesas_models.criar_despesas(req.body)
      return res.status(201).json({ sucesso: "DESPESA FOI CRIADA", despesa})
    }catch (error){
      console.error("ERRO AO CRIAR DESPESA", error)
      return res.status(500).json({ erro:"ERRO INTERNO DO SERVIDOR" })
    }
  },

  async deletar_despesas(req, res){
    const despesas_id = Number(req.params.id)
      if(!Number.isInteger(despesas_id) || despesas_id <= 0){
        return res.status(400).json({ erro: "ID INVALIDO"})
      }
    try{
        const deletar = await despesas_models.deletar_despesas(despesas_id)
        if(!deletar){
          return res.status(404).json({ erro: "DESPESA NÃO ENCONTRADA" })
        }

        return res.json({ sucesso: "DESPESA DELETADA", despesa: deletar })
    }catch(error){
      console.error(error)
      return res.status(500).json({ error: "ERRO INTERNO NO SERVIDOR"})
    }
  },

  async atualizar_despesas(req, res){
    const despesas_id = Number(req.params.id)
    if(!despesas_id){
      return res.status(400).json({ erro: "ID INVALIDO" })
    }
    try{
      const atualizar = await despesas_models.atualizar_despesas(despesas_id, req.body)

      if(!atualizar){
        return res.status(404).json({ erro: "DESPESA NÃO ENCONTRADA" })
      }

      return res.json({ sucesso: "DESPESA ATUALIZADA", despesa: atualizar })
    }catch(error){
      console.error(error)
      return res.status(500).json({ error: "ERRO INTERNO DO SERVER"})    }
  },
};

module.exports = despesas_controller;