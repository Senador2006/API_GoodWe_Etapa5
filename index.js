const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet()); // Segurança
app.use(cors()); // CORS
app.use(morgan('combined')); // Logs
app.use(express.json()); // Parse JSON
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded

// Importar rotas
const dataRoutes = require('./routes/data');
const analyticsRoutes = require('./routes/analytics');
const searchRoutes = require('./routes/search');

// Usar rotas
app.use('/data', dataRoutes);
app.use('/analytics', analyticsRoutes);
app.use('/search', searchRoutes);

// Rota de teste
app.get('/', (req, res) => {
  res.json({
    message: 'API GoodWe funcionando!',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    availableEndpoints: {
      'GET /': 'Esta página',
      'GET /health': 'Health check',
      'GET /data': 'Acesso aos dados da GoodWe',
      'GET /data/info': 'Informações sobre endpoints de dados',
      'GET /analytics': 'Análises e estatísticas',
      'GET /analytics/info': 'Informações sobre endpoints de análise',
      'GET /search': 'Busca avançada e filtros',
      'GET /search/info': 'Informações sobre endpoints de busca'
    }
  });
});

// Rota de health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.originalUrl,
    method: req.method
  });
});

// Middleware para tratamento de erros
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Erro interno do servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Algo deu errado!'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}`);
});
