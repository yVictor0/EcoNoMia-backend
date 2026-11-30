const openAPIDocument = {
  openapi: "3.0.0",
  info: {
    title: "EcoNoMia API",
    version: "1.0.0",
    description: "API para controle de despesas e gestão financeira pessoal.",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor de Desenvolvimento",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  paths: {
    "/usuarios": {
      post: {
        tags: ["Usuários"],
        summary: "Cadastra um novo usuário",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["nome", "email", "senha"],
                properties: {
                  nome: { type: "string", example: "Victor" },
                  email: { type: "string", example: "victor@email.com" },
                  senha: { type: "string", example: "123456" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Usuário criado com sucesso" },
          400: { description: "Dados inválidos" },
        },
      },
    },
    "/despesas": {
      get: {
        tags: ["Despesas"],
        summary: "Lista todas as despesas do usuário",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Lista de despesas retornada com sucesso" },
          401: { description: "Não autorizado (Token inválido ou ausente)" },
        },
      },
      post: {
        tags: ["Despesas"],
        summary: "Cria uma nova despesa",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["descricao", "valor"],
                properties: {
                  descricao: { type: "string", example: "Supermercado" },
                  valor: { type: "number", example: 150.5 },
                  categoria: { type: "string", example: "Alimentação" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Despesa cadastrada com sucesso" },
          400: { description: "Erro de validação" },
        },
      },
    },
  },
};


module.exports = { openAPIDocument };