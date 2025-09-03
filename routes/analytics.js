const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

// Rotas para análises e estatísticas
router.get('/stats', analyticsController.getGeneralStats);
router.get('/hourly', analyticsController.getHourlyAnalysis);
router.get('/efficiency', analyticsController.getEnergyEfficiency);
router.get('/trends', analyticsController.getTrendAnalysis);

// Rota de informações sobre os endpoints de análise
router.get('/info', (req, res) => {
  res.json({
    message: 'Endpoints de Análise da GoodWe',
    description: 'Análises estatísticas e insights sobre o desempenho do sistema',
    endpoints: {
      'GET /analytics/stats': 'Estatísticas gerais do sistema',
      'GET /analytics/hourly': 'Análise por hora do dia',
      'GET /analytics/efficiency': 'Análise de eficiência energética',
      'GET /analytics/trends': 'Análise de tendências por período',
      'GET /analytics/info': 'Esta página de informações'
    },
    analytics_types: {
      'Estatísticas Gerais': {
        description: 'Mínimo, máximo, média e total para cada métrica',
        metrics: ['fv_power', 'soc_percentage', 'battery_power', 'grid_power', 'load_power']
      },
      'Análise Horária': {
        description: 'Estatísticas agrupadas por hora do dia (0-23)',
        insights: 'Identifica padrões de consumo e geração por hora'
      },
      'Eficiência Energética': {
        description: 'Análise de autossuficiência e eficiência do sistema',
        metrics: ['self_consumption_rate', 'battery_efficiency', 'energy_autonomy', 'grid_dependency']
      },
      'Análise de Tendências': {
        description: 'Comparação entre períodos do dia',
        periods: ['Manhã (06:00-12:00)', 'Tarde (12:00-18:00)', 'Noite (18:00-24:00)', 'Madrugada (00:00-06:00)']
      }
    },
    use_cases: {
      'Monitoramento': 'Use /analytics/stats para visão geral do sistema',
      'Otimização': 'Use /analytics/hourly para identificar horários de pico',
      'Eficiência': 'Use /analytics/efficiency para avaliar autossuficiência',
      'Planejamento': 'Use /analytics/trends para entender padrões de uso'
    }
  });
});

module.exports = router;
