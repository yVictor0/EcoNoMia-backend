const { atualizar_despesas } = require("../controllers/despesas.controller");
const { pool } = require("../database/db");

const despesas_models = {
  async listar_despesas() {
    const resultado = await pool.query("SELECT * FROM despesas ORDER BY id DESC");
    return resultado.rows;
  },
  async listar_despesas_id(despesa_id){
    const resultado = await pool.query(`SELECT * FROM despesas where id = $1`,[despesa_id])
    return resultado.rows[0]
  },
  async criar_despesas({ descricao, valor, icone }) {
    try {
      const resultados = await pool.query(`
      insert into despesas(
      icone,
      descricao, 
      valor
      )
    values($1, $2, $3)
    RETURNING *`,
        [ icone, descricao, valor ]
      )
      return resultados.rows[0]
    } catch (error) {
      console.error("ERRO AO CRIAR DESPESA", error)
      throw error
    }
  },
  async deletar_despesas(despesas_id) {
    try {
      const resultados = await pool.query(
        `DELETE FROM despesas
         where id = $1
         RETURNING *`,
        [despesas_id]
      )
      return resultados.rows[0]
    } catch (error) {
      console.error("ERRROR AO DELETAR DESPESA", error)
      throw error
    }
  },

  async atualizar_despesas(despesas_id, {descricao, valor, icone}) {
    try {
      const resultados = await pool.query(
        ` update despesas 
          set 
            icone = COALESCE($1, icone),
            descricao = COALESCE($2, descricao),
            valor = COALESCE($3, valor)
          where id = $4
          RETURNING *`,
          [ icone, descricao, valor, despesas_id ]
      )
      return resultados.rows[0]
    } catch (error) {
      throw error
    }
  },

}
module.exports = despesas_models;