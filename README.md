# API GoodWe - Sistema de Monitoramento de Energia Solar

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.18+-blue.svg)](https://expressjs.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-ISC-yellow.svg)](LICENSE)

Uma API REST robusta e eficiente para distribuição e análise de dados de monitoramento de sistemas de energia solar da GoodWe. A API oferece endpoints especializados para acesso aos dados, análises estatísticas avançadas e busca inteligente.

## 🚀 Características Principais

- **Distribuição Eficiente de Dados**: API otimizada para servir dados de monitoramento de energia solar
- **Análises Estatísticas**: Estatísticas gerais, análise por hora, eficiência energética e tendências
- **Busca Avançada**: Filtros múltiplos, busca por valores, detecção de picos e anomalias
- **Padrões Temporais**: Análise de padrões por horário e dia da semana
- **Docker Ready**: Configuração completa para containerização
- **Documentação Completa**: API bem documentada com exemplos práticos

## 📊 Estrutura dos Dados

A API trabalha com dados de monitoramento contendo as seguintes métricas:

| Campo | Descrição |
|-------|-----------|
| `fv_power` | Potência fotovoltaica (W) |
| `soc_percentage` | Estado de carga da bateria (%) |
| `battery_power` | Potência da bateria (W) |
| `grid_power` | Potência da rede elétrica (W) |
| `load_power` | Potência da carga (W) |

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **CORS** - Middleware para CORS
- **Helmet** - Middleware de segurança
- **Morgan** - Middleware de logging
- **Docker** - Containerização

## 📋 Pré-requisitos

- Node.js 18+ 
- Docker e Docker Compose (opcional)
- Git

## 🚀 Instalação e Execução

### Opção 1: Execução Local

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/api-goodwe.git
cd api-goodwe
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute a aplicação**
```bash
npm start
```

4. **Acesse a API**
```
http://localhost:3000
```

### Opção 2: Docker

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/api-goodwe.git
cd api-goodwe
```

2. **Execute com Docker Compose**
```bash
# Produção
docker-compose up -d

# Desenvolvimento
docker-compose -f docker-compose.dev.yml up -d
```

3. **Acesse a API**
```
http://localhost:3000
```

## 📚 Documentação da API

### Endpoints Principais

#### 📊 Dados (`/data`)
- `GET /data` - Obter todos os dados
- `GET /data/paginated` - Dados com paginação
- `GET /data/period` - Dados por período
- `GET /data/hour/:hour` - Dados por hora específica

#### 📈 Análises (`/analytics`)
- `GET /analytics/stats` - Estatísticas gerais
- `GET /analytics/hourly` - Análise por hora
- `GET /analytics/efficiency` - Eficiência energética
- `GET /analytics/trends` - Análise de tendências

#### 🔍 Busca (`/search`)
- `GET /search/advanced` - Busca avançada com filtros
- `GET /search/value` - Busca por valores específicos
- `GET /search/peaks` - Busca picos de energia
- `GET /search/anomalies` - Busca anomalias
- `GET /search/patterns` - Padrões temporais

### Exemplos de Uso

#### Obter estatísticas gerais
```bash
curl -X GET "http://localhost:3000/analytics/stats"
```

#### Buscar dados de alta geração solar
```bash
curl -X GET "http://localhost:3000/search/advanced?min_fv_power=3000&sort_by=fv_power&sort_order=desc&limit=10"
```

#### Analisar eficiência energética
```bash
curl -X GET "http://localhost:3000/analytics/efficiency"
```

## 📖 Documentação Completa

- [Documentação da API](API_DOCUMENTATION.md) - Documentação completa com todos os endpoints
- [Guia de Busca](SEARCH_GUIDE.md) - Guia detalhado para fazer buscas eficientes

## 🧪 Testando a API

### Health Check
```bash
curl -X GET "http://localhost:3000/health"
```

### Informações dos Endpoints
```bash
# Dados
curl -X GET "http://localhost:3000/data/info"

# Análises
curl -X GET "http://localhost:3000/analytics/info"

# Busca
curl -X GET "http://localhost:3000/search/info"
```

## 🐳 Docker

### Comandos Docker

```bash
# Build da imagem
docker build -t api-goodwe .

# Executar container
docker run -p 3000:3000 api-goodwe

# Docker Compose (produção)
docker-compose up -d

# Docker Compose (desenvolvimento)
docker-compose -f docker-compose.dev.yml up -d

# Parar containers
docker-compose down
```

### Variáveis de Ambiente

| Variável | Descrição | Padrão |
|----------|-----------|---------|
| `NODE_ENV` | Ambiente de execução | `production` |
| `PORT` | Porta da aplicação | `3000` |

## 📁 Estrutura do Projeto

```
api-goodwe/
├── controllers/          # Controladores da API
│   ├── dataController.js
│   ├── analyticsController.js
│   └── searchController.js
├── routes/              # Rotas da API
│   ├── data.js
│   ├── analytics.js
│   └── search.js
├── scr/
│   └── data/           # Dados JSON da GoodWe
├── logs/               # Logs da aplicação
├── docker-compose.yml  # Docker Compose para produção
├── docker-compose.dev.yml # Docker Compose para desenvolvimento
├── Dockerfile          # Imagem Docker
├── index.js           # Arquivo principal
├── package.json       # Dependências do projeto
├── API_DOCUMENTATION.md # Documentação completa
├── SEARCH_GUIDE.md    # Guia de busca
└── README.md          # Este arquivo
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está licenciado sob a Licença ISC - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 📞 Suporte

Para suporte e dúvidas:

- Abra uma [issue](https://github.com/seu-usuario/api-goodwe/issues)
- Consulte a [documentação](API_DOCUMENTATION.md)
- Verifique o [guia de busca](SEARCH_GUIDE.md)

## 🎯 Roadmap

- [ ] Implementação de cache Redis
- [ ] Autenticação e autorização
- [ ] Rate limiting
- [ ] Métricas e monitoramento
- [ ] Testes automatizados
- [ ] CI/CD pipeline

---

**Desenvolvido com ❤️ para análise eficiente de dados de energia solar GoodWe**