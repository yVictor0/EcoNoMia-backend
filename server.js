require('dotenv').config();

const express = require('express');
// const cors = require('cors');
const despesas_route = require('./src/router/despesas.route');

const server = express();
const porta = process.env.PORT || 3000;

// server.use(cors());
server.use(express.json());

server.use('/', despesas_route);

server.listen(porta, () => {
    console.log(`SERVER LIGADO, ENTRE EM >> http://localhost:${porta} <<`);
});