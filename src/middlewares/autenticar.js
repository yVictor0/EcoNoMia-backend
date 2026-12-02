require('dotenv').config();
const jwt = require("jsonwebtoken");

const email_livre = process.env.EMAIL_ADM;

function autenticarToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ erro: "TOKEN NÃO FORNECIDO" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, usuarioDecodificado) => {
    if (err) {
      return res.status(403).json({ erro: "TOKEN INVÁLIDO OU EXPIRADO" });
    }

    req.usuario = usuarioDecodificado;
    next();
  });
}

function adm_on(req, res, next) {
  const eadm = req.usuario?.role === "admin" || req.usuario?.role === "dev";
  const email_liberado = email_livre.includes(req.usuario?.email);

  if (!eadm && !email_liberado) {
    return res.status(403).json({ erro: "ACESSO NEGADO" });
  }
  return next();
}

module.exports = { autenticarToken, adm_on };