const { pool } = require("../database/db")

const usuarios_models = {
    async listar_usuarios(){
        const resultado = await pool.query(`
            SELECT *
            FROM usuarios
            ORDER BY id DESC`
        )
        return resultado.rows
    }
}

module.exports = usuarios_models