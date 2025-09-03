const express = require('express');
const router = express.Router();
const dataController = require('../controllers/dataController');

// Rotas para acesso aos dados
router.get('/', dataController.getAllData);
router.get('/paginated', dataController.getDataPaginated);
router.get('/period', dataController.getDataByPeriod);
router.get('/hour/:hour', dataController.getDataByHour);

// Rota de informações sobre os endpoints de dados
router.get('/info', (req, res) => {
  res.json({
    message: 'Endpoints de Dados da GoodWe',
    description: 'Acesso aos dados brutos e filtrados do sistema de monitoramento',
    endpoints: {
      'GET /data': 'Obter todos os dados',
      'GET /data/paginated': 'Obter dados com paginação (?page=1&limit=100)',
      'GET /data/period': 'Obter dados por período (?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD)',
      'GET /data/hour/:hour': 'Obter dados por hora específica (0-23)',
      'GET /data/info': 'Esta página de informações'
    },
         data_structure: {
       id: 'Identificador único do registro',
       timestamp: 'Data e hora do registro',
       fv_power: 'Potência fotovoltaica (W)',
       soc_percentage: 'Estado de carga da bateria (%)',
       battery_power: 'Potência da bateria (W)',
       grid_power: 'Potência da rede elétrica (W)',
       load_power: 'Potência da carga (W)',
       date: 'Objeto Date para filtros temporais',
       hour: 'Hora do dia (0-23)',
       date_only: 'Data no formato YYYY-MM-DD'
     },
    examples: {
      'Obter dados paginados': '/data/paginated?page=1&limit=50',
      'Dados de um período': '/data/period?start_date=2025-08-19&end_date=2025-08-20',
      'Dados de uma hora': '/data/hour/12'
    }
  });
});

module.exports = router;
