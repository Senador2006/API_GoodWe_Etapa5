# Guia de Busca - API GoodWe

## Como Fazer Buscas Eficientes na API

Este guia apresenta diferentes estratégias de busca para análise eficiente dos dados da GoodWe.

## 1. Busca por Período

### Dados de um dia específico
```bash
GET /data/period?start_date=2025-08-19&end_date=2025-08-19
```

### Dados de uma semana
```bash
GET /data/period?start_date=2025-08-19&end_date=2025-08-25
```

### Dados de um mês
```bash
GET /data/period?start_date=2025-08-01&end_date=2025-08-31
```

## 2. Busca por Horário

### Dados de uma hora específica
```bash
GET /data/hour/12  # Dados do meio-dia
GET /data/hour/18  # Dados das 18h
```

### Dados de horário comercial (8h às 18h)
```bash
GET /search/patterns?start_hour=8&end_hour=18&pattern_type=daily
```

### Dados noturnos (22h às 6h)
```bash
GET /search/patterns?start_hour=22&end_hour=6&pattern_type=daily
```

## 3. Busca por Valores de Energia

### Alta geração solar (> 3000W)
```bash
GET /search/value?field=fv_power&operator=gt&value=3000
```

### Bateria com carga baixa (< 30%)
```bash
GET /search/value?field=soc_percentage&operator=lt&value=30
```

### Exportação para a rede (> 1000W)
```bash
GET /search/value?field=grid_power&operator=lt&value=-1000
```

### Importação da rede (> 500W)
```bash
GET /search/value?field=grid_power&operator=gt&value=500
```

## 4. Busca de Picos e Valores Extremos

### Picos de geração solar
```bash
GET /search/peaks?field=fv_power&threshold=4000&limit=20
```

### Picos de consumo
```bash
GET /search/peaks?field=load_power&threshold=2000&limit=20
```

### Máxima descarga da bateria
```bash
GET /search/peaks?field=battery_power&threshold=1000&limit=20
```

## 5. Busca de Anomalias

### Anomalias na geração solar
```bash
GET /search/anomalies?field=fv_power&deviation=2&limit=30
```

### Anomalias no estado de carga
```bash
GET /search/anomalies?field=soc_percentage&deviation=2.5&limit=20
```

### Anomalias no consumo
```bash
GET /search/anomalies?field=load_power&deviation=3&limit=25
```

## 6. Busca Avançada com Múltiplos Filtros

### Alta geração com bateria carregando
```bash
GET /search/advanced?min_fv_power=2000&max_battery_power=-500&sort_by=fv_power&sort_order=desc
```

### Baixa geração com alta importação
```bash
GET /search/advanced?max_fv_power=500&min_grid_power=1000&sort_by=grid_power&sort_order=desc
```

### Bateria descarregando com alta carga
```bash
GET /search/advanced?min_battery_power=500&min_load_power=1000&sort_by=battery_power&sort_order=desc
```

### Sistema autônomo (sem importação da rede)
```bash
GET /search/advanced?max_grid_power=0&min_fv_power=1000&sort_by=fv_power&sort_order=desc
```

## 7. Busca por Padrões Temporais

### Padrões de dias úteis
```bash
GET /search/patterns?days_of_week=1,2,3,4,5&pattern_type=daily
```

### Padrões de fim de semana
```bash
GET /search/patterns?days_of_week=0,6&pattern_type=daily
```

### Padrões de manhã (6h às 12h)
```bash
GET /search/patterns?start_hour=6&end_hour=12&pattern_type=daily
```

### Padrões de tarde (12h às 18h)
```bash
GET /search/patterns?start_hour=12&end_hour=18&pattern_type=daily
```

## 8. Combinações Úteis para Análise

### Eficiência do sistema (alta geração, baixa importação)
```bash
GET /search/advanced?min_fv_power=2000&max_grid_power=100&sort_by=fv_power&sort_order=desc&limit=50
```

### Problemas de bateria (alta descarga, baixo SOC)
```bash
GET /search/advanced?min_battery_power=800&max_soc=20&sort_by=battery_power&sort_order=desc
```

### Picos de consumo (alta carga, baixa geração)
```bash
GET /search/advanced?min_load_power=1500&max_fv_power=500&sort_by=load_power&sort_order=desc
```

### Exportação excessiva (alta geração, baixo consumo)
```bash
GET /search/advanced?min_fv_power=3000&max_load_power=1000&max_grid_power=-1000&sort_by=fv_power&sort_order=desc
```

## 9. Estratégias de Paginação

### Para grandes volumes de dados
```bash
GET /data/paginated?page=1&limit=100
GET /data/paginated?page=2&limit=100
```

### Para análise detalhada
```bash
GET /search/advanced?min_fv_power=1000&limit=500&sort_by=timestamp&sort_order=asc
```

## 10. Casos de Uso Específicos

### Monitoramento de Autossuficiência
```bash
# Verificar períodos de alta autossuficiência
GET /search/advanced?min_fv_power=2000&max_grid_power=0&sort_by=fv_power&sort_order=desc

# Verificar períodos de dependência da rede
GET /search/advanced?max_fv_power=500&min_grid_power=1000&sort_by=grid_power&sort_order=desc
```

### Análise de Bateria
```bash
# Períodos de carga máxima
GET /search/advanced?min_soc=90&max_battery_power=-500&sort_by=soc_percentage&sort_order=desc

# Períodos de descarga máxima
GET /search/advanced?max_soc=20&min_battery_power=500&sort_by=battery_power&sort_order=desc
```

### Otimização de Consumo
```bash
# Identificar horários de alto consumo
GET /search/peaks?field=load_power&threshold=1500&limit=30

# Analisar padrões de consumo por hora
GET /analytics/hourly
```

### Detecção de Problemas
```bash
# Anomalias na geração
GET /search/anomalies?field=fv_power&deviation=2.5&limit=20

# Anomalias no estado da bateria
GET /search/anomalies?field=soc_percentage&deviation=3&limit=15
```

## Dicas para Busca Eficiente

1. **Use filtros específicos**: Quanto mais específico o filtro, mais rápido será o resultado
2. **Combine filtros**: Use múltiplos filtros para refinar a busca
3. **Ordene resultados**: Use `sort_by` e `sort_order` para organizar dados
4. **Limite resultados**: Use `limit` para evitar respostas muito grandes
5. **Use paginação**: Para grandes volumes, use `/data/paginated`
6. **Analise padrões**: Use `/analytics/hourly` e `/analytics/trends` para insights
7. **Detecte anomalias**: Use `/search/anomalies` para encontrar problemas
8. **Monitore picos**: Use `/search/peaks` para identificar eventos extremos

## Exemplos de Consultas Complexas

### Análise de Eficiência Diária
```bash
# Manhã: alta geração, baixa importação
GET /search/advanced?start_date=2025-08-19&end_date=2025-08-19&min_fv_power=2000&max_grid_power=100&sort_by=fv_power&sort_order=desc

# Tarde: pico de geração
GET /search/advanced?start_date=2025-08-19&end_date=2025-08-19&min_fv_power=4000&sort_by=fv_power&sort_order=desc

# Noite: dependência da rede
GET /search/advanced?start_date=2025-08-19&end_date=2025-08-19&max_fv_power=100&min_grid_power=500&sort_by=grid_power&sort_order=desc
```

### Monitoramento de Bateria
```bash
# Carga da bateria
GET /search/advanced?min_battery_power=-1000&max_soc=80&sort_by=battery_power&sort_order=asc

# Descarga da bateria
GET /search/advanced?min_battery_power=500&max_soc=30&sort_by=battery_power&sort_order=desc

# Estado crítico da bateria
GET /search/advanced?max_soc=15&min_battery_power=800&sort_by=soc_percentage&sort_order=asc
```
