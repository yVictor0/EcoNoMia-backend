require('dotenv').config();

const express = require('express');
const usuarios_route = require('./src/router/usuarios.route');
const despesas_route = require('./src/router/despesas.route');

const app = express();

app.use(express.json());

app.use('/despesas', despesas_route);
app.use('/usuarios', usuarios_route);

module.exports = app