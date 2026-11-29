require('dotenv').config();

const express = require('express');
const despesas_route = require('./src/router/despesas.route');

const app = express();

app.use(express.json());

app.use('/despesas', despesas_route);

module.exports = app