const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');

// Rotas para busca e filtros avançados
router.get('/advanced', searchController.advancedSearch);
router.get('/value', searchController.searchByValue);
router.get('/peaks', searchController.searchEnergyPeaks);
router.get('/anomalies', searchController.searchAnomalies);
router.get('/patterns', searchController.searchTemporalPatterns);

// Rota de informações sobre os endpoints de busca
router.get('/info', (req, res) => {
  res.json({
    message: 'Endpoints de Busca da GoodWe',
    description: 'Busca avançada e filtros para análise detalhada dos dados',
    endpoints: {
      'GET /search/advanced': 'Busca avançada com múltiplos filtros',
      'GET /search/value': 'Busca por valores específicos com operadores',
      'GET /search/peaks': 'Busca picos de energia',
      'GET /search/anomalies': 'Busca anomalias nos dados',
      'GET /search/patterns': 'Busca padrões temporais',
      'GET /search/info': 'Esta página de informações'
    },
    search_types: {
      'Busca Avançada': {
        description: 'Filtros múltiplos com paginação e ordenação',
        parameters: {
          'Filtros temporais': ['start_date', 'end_date'],
          'Filtros de valores': ['min_fv_power', 'max_fv_power', 'min_soc', 'max_soc', 'min_battery_power', 'max_battery_power', 'min_grid_power', 'max_grid_power', 'min_load_power', 'max_load_power'],
          'Ordenação': ['sort_by', 'sort_order (asc/desc)'],
          'Limite': ['limit']
        }
      },
      'Busca por Valor': {
        description: 'Busca com operadores de comparação',
        parameters: {
          'field': 'Campo a ser pesquisado (fv_power, soc_percentage, battery_power, grid_power, load_power)',
          'operator': 'Operador (eq, gt, gte, lt, lte, ne)',
          'value': 'Valor a ser comparado'
        }
      },
      'Busca de Picos': {
        description: 'Encontra valores acima de um threshold',
        parameters: {
          'field': 'Campo a ser analisado',
          'threshold': 'Valor mínimo para considerar pico',
          'limit': 'Número máximo de resultados'
        }
      },
      'Busca de Anomalias': {
        description: 'Encontra valores que se desviam significativamente da média',
        parameters: {
          'field': 'Campo a ser analisado',
          'deviation': 'Número de desvios padrão (padrão: 2)',
          'limit': 'Número máximo de resultados'
        }
      },
      'Padrões Temporais': {
        description: 'Análise de padrões por horário e dia da semana',
        parameters: {
          'start_hour': 'Hora inicial (0-23)',
          'end_hour': 'Hora final (0-23)',
          'days_of_week': 'Dias da semana (0=domingo, 1=segunda, etc.)',
          'pattern_type': 'Tipo de padrão (daily)'
        }
      }
    },
    examples: {
      'Busca avançada': '/search/advanced?start_date=2025-08-19&min_fv_power=1000&sort_by=fv_power&sort_order=desc&limit=50',
      'Busca por valor': '/search/value?field=fv_power&operator=gt&value=2000',
      'Picos de energia': '/search/peaks?field=fv_power&threshold=3000&limit=20',
      'Anomalias': '/search/anomalies?field=soc_percentage&deviation=2.5&limit=30',
      'Padrões temporais': '/search/patterns?start_hour=6&end_hour=18&days_of_week=1,2,3,4,5&pattern_type=daily'
    },
    operators: {
      'eq': 'Igual a',
      'gt': 'Maior que',
      'gte': 'Maior ou igual a',
      'lt': 'Menor que',
      'lte': 'Menor ou igual a',
      'ne': 'Diferente de'
    }
  });
});

module.exports = router;
