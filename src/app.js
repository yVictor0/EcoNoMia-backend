require('dotenv').config();

const express = require('express');
const swaggerUi = require('swagger-ui-express');
const { openAPIDocument } = require('./docs/openAPI');

const usuarios_route = require('./modules/usuarios/usuarios.route');
const despesas_route = require('./modules/despesas/despesas.route');
const auth_route = require("./modules/auth/auth.route")

const cors = require('cors');
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      // quando publicar o frontend na Vercel, coloque a URL dele aqui também
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

app.use("/auth",auth_route)
app.use('/despesas', despesas_route);
app.use('/usuarios', usuarios_route);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openAPIDocument));

module.exports = app;