require('dotenv').config();

const express = require('express');
const swaggerUi = require('swagger-ui-express');
const { openAPIDocument } = require('./docs/openAPI');

const usuarios_route = require('./modules/usuarios/usuarios.route');
const despesas_route = require('./modules/despesas/despesas.route');
const auth_route = require('./modules/auth/auth.route');

const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ status: "ok", service: "eco-no-mia-api" });
});

app.use("/auth", auth_route);
app.use('/despesas', despesas_route);
app.use('/usuarios', usuarios_route);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openAPIDocument));

module.exports = app;