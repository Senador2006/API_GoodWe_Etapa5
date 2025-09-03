# API GoodWe - Documentação Completa

## Visão Geral

A API GoodWe é uma API REST desenvolvida para distribuir e analisar dados de monitoramento de sistemas de energia solar da GoodWe de forma eficiente. A API oferece endpoints especializados para acesso aos dados, análises estatísticas e busca avançada.

## Base URL

```
http://localhost:3000
```

## Estrutura dos Dados

Os dados da GoodWe contêm as seguintes métricas:

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | Integer | Identificador único do registro |
| `timestamp` | String | Data e hora do registro (formato: DD.MM.YYYY HH:mm:ss) |
| `fv_power` | Float | Potência fotovoltaica em Watts |
| `soc_percentage` | Float | Estado de carga da bateria em porcentagem |
| `battery_power` | Float | Potência da bateria em Watts (positivo = descarga, negativo = carga) |
| `grid_power` | Float | Potência da rede elétrica em Watts (positivo = importação, negativo = exportação) |
| `load_power` | Float | Potência da carga em Watts |
| `date` | Date | Objeto Date para filtros temporais |
| `hour` | Integer | Hora do dia (0-23) extraída do timestamp |
| `date_only` | String | Data no formato YYYY-MM-DD |

## Endpoints Disponíveis

### 1. Endpoints de Dados (`/data`)

#### GET `/data`
Retorna todos os dados disponíveis.

**Resposta:**
```json
{
  "success": true,
  "message": "Dados da GoodWe carregados com sucesso",
  "total_records": 2322,
  "data": [...],
  "metadata": {
    "date_range": {
      "start": "19.08.2025 00:00:00",
      "end": "19.08.2025 23:55:00"
    },
             "columns": ["id", "timestamp", "fv_power", "soc_percentage", "battery_power", "grid_power", "load_power", "date", "hour", "date_only"]
  }
}
```

#### GET `/data/paginated`
Retorna dados com paginação.

**Parâmetros:**
- `page` (opcional): Número da página (padrão: 1)
- `limit` (opcional): Registros por página (padrão: 100)

**Exemplo:**
```
GET /data/paginated?page=1&limit=50
```

#### GET `/data/hour/:hour`
Retorna dados de uma hora específica.

**Parâmetros:**
- `hour` (obrigatório): Hora do dia (0-23)

**Exemplo:**
```
GET /data/hour/12
```

#### GET `/data/info`
Informações sobre os endpoints de dados.

### 2. Endpoints de Análise (`/analytics`)

#### GET `/analytics/stats`
Retorna estatísticas gerais do sistema.

**Resposta:**
```json
{
  "success": true,
  "message": "Estatísticas gerais calculadas",
  "statistics": {
    "total_records": 2322,
    "date_range": {...},
    "fv_power": {
      "min": 0,
      "max": 6763.35,
      "avg": 1234.56,
      "total": 2867890.12
    },
    "soc_percentage": {...},
    "battery_power": {...},
    "grid_power": {...},
    "load_power": {...}
  }
}
```

#### GET `/analytics/hourly`
Análise por hora do dia.

**Resposta:**
```json
{
  "success": true,
  "message": "Análise por hora calculada",
  "hourly_analysis": [
    {
      "hour": 0,
      "count": 12,
      "fv_power": {
        "sum": 0,
        "max": 0,
        "min": 0,
        "avg": 0
      },
      "soc_percentage": {...},
      "battery_power": {...},
      "grid_power": {...},
      "load_power": {...}
    }
  ]
}
```

#### GET `/analytics/efficiency`
Análise de eficiência energética.

**Resposta:**
```json
{
  "success": true,
  "message": "Análise de eficiência energética calculada",
  "efficiency_analysis": {
    "generation": {
      "total_fv_generation": 1234567.89,
      "total_load_consumption": 987654.32,
      "self_consumption_rate": 85.5
    },
    "battery": {
      "total_charge": 123456.78,
      "total_discharge": 98765.43,
      "efficiency": 80.0
    },
    "grid": {
      "total_import": 12345.67,
      "total_export": 23456.78,
      "net_consumption": -11111.11
    },
    "summary": {
      "energy_autonomy": 90.5,
      "grid_dependency": 9.5
    }
  }
}
```

#### GET `/analytics/trends`
Análise de tendências por período.

**Resposta:**
```json
{
  "success": true,
  "message": "Análise de tendências calculada",
  "trend_analysis": {
    "morning": {
      "period": "Manhã (06:00-12:00)",
      "count": 360,
      "avg_fv_power": 2345.67,
      "avg_soc": 75.5,
      "avg_battery_power": 123.45,
      "avg_grid_power": -234.56,
      "avg_load_power": 1234.56
    },
    "afternoon": {...},
    "evening": {...},
    "night": {...}
  }
}
```

#### GET `/analytics/info`
Informações sobre os endpoints de análise.

### 3. Endpoints de Busca (`/search`)

#### GET `/search/advanced`
Busca avançada com múltiplos filtros.

**Parâmetros disponíveis:**
- `start_date`, `end_date`: Filtros temporais
- `min_fv_power`, `max_fv_power`: Filtros de potência fotovoltaica
- `min_soc`, `max_soc`: Filtros de estado de carga
- `min_battery_power`, `max_battery_power`: Filtros de potência da bateria
- `min_grid_power`, `max_grid_power`: Filtros de potência da rede
- `min_load_power`, `max_load_power`: Filtros de potência da carga
- `sort_by`: Campo para ordenação
- `sort_order`: Ordem (asc/desc)
- `limit`: Limite de resultados

**Exemplo:**
```
GET /search/advanced?start_date=2025-08-19&min_fv_power=1000&sort_by=fv_power&sort_order=desc&limit=50
```

#### GET `/search/value`
Busca por valores específicos com operadores.

**Parâmetros:**
- `field` (obrigatório): Campo a ser pesquisado
- `operator` (obrigatório): Operador (eq, gt, gte, lt, lte, ne)
- `value` (obrigatório): Valor a ser comparado

**Operadores disponíveis:**
- `eq`: Igual a
- `gt`: Maior que
- `gte`: Maior ou igual a
- `lt`: Menor que
- `lte`: Menor ou igual a
- `ne`: Diferente de

**Exemplo:**
```
GET /search/value?field=fv_power&operator=gt&value=2000
```

#### GET `/search/peaks`
Busca picos de energia.

**Parâmetros:**
- `field` (opcional): Campo a ser analisado (padrão: fv_power)
- `threshold` (opcional): Valor mínimo para considerar pico (padrão: 1000)
- `limit` (opcional): Número máximo de resultados (padrão: 50)

**Exemplo:**
```
GET /search/peaks?field=fv_power&threshold=3000&limit=20
```

#### GET `/search/anomalies`
Busca anomalias nos dados.

**Parâmetros:**
- `field` (opcional): Campo a ser analisado (padrão: fv_power)
- `deviation` (opcional): Número de desvios padrão (padrão: 2)
- `limit` (opcional): Número máximo de resultados (padrão: 100)

**Exemplo:**
```
GET /search/anomalies?field=soc_percentage&deviation=2.5&limit=30
```

#### GET `/search/patterns`
Busca padrões temporais.

**Parâmetros:**
- `start_hour` (opcional): Hora inicial (0-23)
- `end_hour` (opcional): Hora final (0-23)
- `days_of_week` (opcional): Dias da semana (0=domingo, 1=segunda, etc.)
- `pattern_type` (opcional): Tipo de padrão (padrão: daily)

**Exemplo:**
```
GET /search/patterns?start_hour=6&end_hour=18&days_of_week=1,2,3,4,5&pattern_type=daily
```

#### GET `/search/info`
Informações sobre os endpoints de busca.



## Códigos de Status HTTP

- `200 OK`: Requisição bem-sucedida
- `400 Bad Request`: Parâmetros inválidos ou ausentes
- `404 Not Found`: Recurso não encontrado
- `500 Internal Server Error`: Erro interno do servidor

## Estrutura de Resposta Padrão

### Sucesso
```json
{
  "success": true,
  "message": "Descrição da operação",
  "data": {...},
  "metadata": {...}
}
```

### Erro
```json
{
  "success": false,
  "error": "Tipo do erro",
  "message": "Descrição do erro"
}
```

## Exemplos de Uso

### 1. Obter estatísticas gerais
```bash
curl -X GET "http://localhost:3000/analytics/stats"
```

### 2. Buscar dados de alta geração solar
```bash
curl -X GET "http://localhost:3000/search/advanced?min_fv_power=3000&sort_by=fv_power&sort_order=desc&limit=10"
```

### 3. Analisar eficiência energética
```bash
curl -X GET "http://localhost:3000/analytics/efficiency"
```

### 4. Obter dados de um período específico
```bash
curl -X GET "http://localhost:3000/data/period?start_date=2025-08-19&end_date=2025-08-20"
```

### 5. Buscar anomalias no estado de carga da bateria
```bash
curl -X GET "http://localhost:3000/search/anomalies?field=soc_percentage&deviation=2&limit=20"
```

## Casos de Uso

### Monitoramento em Tempo Real
- Use `/analytics/stats` para visão geral do sistema
- Use `/data/hour/:hour` para dados de hora específica

### Análise de Desempenho
- Use `/analytics/hourly` para identificar padrões por hora
- Use `/analytics/efficiency` para avaliar autossuficiência
- Use `/analytics/trends` para comparar períodos

### Investigação de Problemas
- Use `/search/anomalies` para encontrar valores anômalos
- Use `/search/peaks` para identificar picos de energia
- Use `/search/advanced` para filtros específicos

### Relatórios e Dashboards
- Use `/data/paginated` para grandes volumes de dados
- Use `/search/patterns` para análise temporal
- Use `/analytics/trends` para comparações

## Limitações

- Dados são carregados do arquivo JSON estático
- Não há persistência de dados em banco de dados
- Limite padrão de 1000 registros para buscas avançadas
- Filtros temporais dependem do formato de data dos dados originais

## Instalação e Execução

1. Instalar dependências:
```bash
npm install
```

2. Executar a aplicação:
```bash
npm start
```

3. Acessar a API:
```
http://localhost:3000
```

## Dependências

- Express.js: Framework web
- CORS: Middleware para CORS
- Helmet: Middleware de segurança
- Morgan: Middleware de logging
