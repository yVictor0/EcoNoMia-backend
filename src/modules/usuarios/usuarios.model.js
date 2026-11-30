const { pool } = require("../../database/db")

const usuarios_models = {
    async listar_usuarios() {
        const resultado = await pool.query(`
            SELECT *
            FROM usuarios
            ORDER BY id DESC`
        )
        return resultado.rows
    },
    async listar_usuarios_id(usuarios_id) {
        const resultados = await pool.query(
            `SELECT *
        FROM usuarios
        WHERE id = $1`,
            [usuarios_id])
        return resultados.rows[0]
    },
    async criar_usuario({ nome, email, senha_hash }) {
        try {
            const resultado = await pool.query(
                `
            INSERT INTO usuarios (
                nome,
                email,
                senha_hash
            )
            VALUES ($1, $2, $3)
            RETURNING *
            `,
                [nome, email, senha_hash]
            );
            return resultado.rows[0];
        } catch (error) {
            console.error("ERRO AO CRIAR USUARIO", error);
            throw error;
        }
    },
    async buscar_por_email(email){
        try{
            const resultado = await pool.query(
            `select id, nome, email, senha_hash
            from usuarios
            where email = $1`,
            [email]
        )
        return resultado.rows[0]
        }catch(error){
            console.error("ERRO AO PROCURAR EMAIL DE USUARIO", error)
            throw error
        }
    },
}

module.exports = usuarios_models