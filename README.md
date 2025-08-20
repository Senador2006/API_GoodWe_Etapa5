# API GoodWe

API REST construída com Node.js e Express para gerenciamento de dados.

## 🚀 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **CORS** - Middleware para Cross-Origin Resource Sharing
- **Helmet** - Middleware de segurança
- **Morgan** - Logger de requisições HTTP
- **Dotenv** - Gerenciamento de variáveis de ambiente
- **Nodemon** - Auto-restart durante desenvolvimento

## 📁 Estrutura do Projeto

```
API_GoodWe/
├── config/           # Configurações (banco de dados, etc.)
├── controllers/      # Controladores da aplicação
├── middlewares/      # Middlewares customizados
├── models/          # Modelos de dados
├── routes/          # Rotas da API
├── .env.example     # Exemplo de variáveis de ambiente
├── .gitignore       # Arquivos ignorados pelo Git
├── index.js         # Arquivo principal da aplicação
├── package.json     # Dependências e scripts
└── README.md        # Este arquivo
```

## 🔧 Instalação

1. **Clone o repositório:**
   ```bash
   git clone <url-do-repositorio>
   cd API_GoodWe
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   ```bash
   # Copie o arquivo de exemplo
   copy .env.example .env
   
   # Edite o arquivo .env com suas configurações
   ```

4. **Execute a aplicação:**
   
   **Desenvolvimento (com auto-restart):**
   ```bash
   npm run dev
   ```
   
   **Produção:**
   ```bash
   npm start
   ```

## 🌐 Endpoints Disponíveis

### Rotas Básicas

- `GET /` - Rota principal com informações da API
- `GET /health` - Health check da aplicação
- `GET /api` - Informações sobre rotas disponíveis

### Exemplo de Resposta

```json
{
  "message": "API GoodWe funcionando!",
  "version": "1.0.0",
  "timestamp": "2024-01-20T10:30:00.000Z"
}
```

## 📊 Health Check

Acesse `GET /health` para verificar o status da aplicação:

```json
{
  "status": "OK",
  "uptime": 3600,
  "timestamp": "2024-01-20T10:30:00.000Z"
}
```

## 🔐 Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env` e configure:

```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=goodwe_dev
DB_USER=root
DB_PASS=
API_KEY=your_api_key_here
JWT_SECRET=your_jwt_secret_here
LOG_LEVEL=debug
```

## 🚀 Scripts Disponíveis

- `npm start` - Inicia a aplicação em modo produção
- `npm run dev` - Inicia a aplicação em modo desenvolvimento com nodemon
- `npm test` - Executa os testes (ainda não implementado)

## 🛠️ Desenvolvimento

### Adicionando Novas Rotas

1. Crie um arquivo na pasta `routes/`
2. Defina suas rotas usando o Router do Express
3. Importe e use no arquivo principal

### Adicionando Controladores

1. Crie um arquivo na pasta `controllers/`
2. Implemente a lógica de negócio
3. Exporte as funções para uso nas rotas

### Adicionando Middlewares

1. Crie um arquivo na pasta `middlewares/`
2. Implemente seu middleware
3. Use nas rotas que precisarem

## 📝 Próximos Passos

- [ ] Implementar autenticação JWT
- [ ] Adicionar conexão com banco de dados
- [ ] Implementar validação de dados
- [ ] Adicionar testes unitários
- [ ] Documentação com Swagger
- [ ] Implementar rate limiting
- [ ] Adicionar logs estruturados

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo `LICENSE` para mais detalhes.
