# 💰 EcoNoMia - Backend

API RESTful desenvolvida em Node.js para o controlo e gestão de finanças pessoais, permitindo o registo de usuários e o acompanhamento detalhado de despesas.

## 🚀 Tecnologias Utilizadas

* **Node.js** & **Express** — Estrutura principal do servidor e gestão de rotas.
* **PostgreSQL** (`pg`) — Base de dados relacional utilizando queries SQL parametrizadas com `Pool` de ligações.
* **Prisma** — Estruturação de schema da base de dados.
* **OpenAPI / Swagger** — Documentação interativa dos endpoints.
* **Nodemon** — Reinicialização automática em ambiente de desenvolvimento.

## 📂 Arquitetura do Projeto

O projeto segue uma **Arquitetura Modular (Domain-Driven)**, agrupando rotas, controladores e modelos por domínio funcional dentro de `src/`:

```text
EcoNoMia-backend/
├── prisma/
│   └── schema.prisma           # Definição das tabelas e modelos do banco
├── src/
│   ├── config/
│   │   └── env.js              # Validação e exportação de variáveis de ambiente
│   ├── database/
│   │   └── db.js               # Configuração do Pool de ligação com o PostgreSQL
│   ├── docs/
│   │   └── openAPI.js          # Especificação e documentação da API
│   ├── middlewares/
│   │   └── autenticar.js       # Middleware de autenticação e proteção de rotas
│   ├── modules/
│   │   ├── despesas/
│   │   │   ├── despesas.controller.js
│   │   │   ├── despesas.model.js
│   │   │   └── despesas.route.js
│   │   └── usuarios/
│   │       ├── usuarios.controller.js
│   │       ├── usuarios.model.js
│   │       └── usuarios.route.js
│   ├── utils/
│   │   └── criar_error.js      # Padronização de tratamento de erros
│   ├── app.js                  # Configuração da aplicação Express e middlewares
│   └── server.js               # Ponto de entrada e inicialização do servidor HTTP
├── tests/                      # Testes unitários e de integração
├── .env                        # Variáveis de ambiente locais (não versionado)
├── .env.example                # Modelo de variáveis de ambiente necessárias
└── package.json
