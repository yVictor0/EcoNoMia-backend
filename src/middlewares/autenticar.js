const jwt = require("jsonwebtoken");

function autenticarToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1]; // pega o que vem depois de "Bearer "

  if (!token) {
    return res.status(401).json({ erro: "TOKEN NÃO FORNECIDO" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = payload; // ex: { id: 10, email: "..." }
    return next();
  } catch (error) {
    return res.status(401).json({ erro: "TOKEN INVÁLIDO OU EXPIRADO" });
  }
}

module.exports = autenticarToken;