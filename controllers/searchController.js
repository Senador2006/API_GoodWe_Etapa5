const fs = require('fs');
const path = require('path');

// Carregar e processar dados
const loadAndProcessData = () => {
  try {
    const dataPath = path.join(__dirname, '../scr/data/potencia_vegetal.json');
    const rawData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    const sheetName = Object.keys(rawData)[0];
    const data = rawData[sheetName];
    const rows = data.slice(2);
    
    return rows.map((row, index) => {
      const timestamp = row[0];
      let date = null;
      let hour = null;
      let dateOnly = null;
      
      if (timestamp) {
        // Formato: "DD.MM.YYYY HH:mm:ss"
        const parts = timestamp.split(' ');
        if (parts.length === 2) {
          const [datePart, timePart] = parts;
          const [day, month, year] = datePart.split('.');
          const [hours, minutes, seconds] = timePart.split(':');
          
          // Criar data no formato ISO (YYYY-MM-DDTHH:mm:ss)
          const isoString = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}`;
          date = new Date(isoString);
          hour = parseInt(hours);
          dateOnly = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
        }
      }
      
      return {
        id: index + 1,
        timestamp: timestamp,
        fv_power: parseFloat(row[1]) || 0,
        soc_percentage: parseFloat(row[2]) || 0,
        battery_power: parseFloat(row[3]) || 0,
        grid_power: parseFloat(row[4]) || 0,
        load_power: parseFloat(row[5]) || 0,
        date: date,
        hour: hour,
        date_only: dateOnly
      };
    }).filter(item => item.timestamp);
  } catch (error) {
    throw new Error('Erro ao carregar dados: ' + error.message);
  }
};

// Busca avançada com múltiplos filtros
const advancedSearch = (req, res) => {
  try {
    const {
      start_date,
      end_date,
      min_fv_power,
      max_fv_power,
      min_soc,
      max_soc,
      min_battery_power,
      max_battery_power,
      min_grid_power,
      max_grid_power,
      min_load_power,
      max_load_power,
      sort_by,
      sort_order = 'asc',
      limit = 1000
    } = req.query;
    
    let data = loadAndProcessData();
    
    // Aplicar filtros
    if (start_date) {
      const startDate = new Date(start_date);
      data = data.filter(item => item.date && item.date >= startDate);
    }
    
    if (end_date) {
      const endDate = new Date(end_date);
      data = data.filter(item => item.date && item.date <= endDate);
    }
    
    if (min_fv_power !== undefined) {
      data = data.filter(item => item.fv_power >= parseFloat(min_fv_power));
    }
    
    if (max_fv_power !== undefined) {
      data = data.filter(item => item.fv_power <= parseFloat(max_fv_power));
    }
    
    if (min_soc !== undefined) {
      data = data.filter(item => item.soc_percentage >= parseFloat(min_soc));
    }
    
    if (max_soc !== undefined) {
      data = data.filter(item => item.soc_percentage <= parseFloat(max_soc));
    }
    
    if (min_battery_power !== undefined) {
      data = data.filter(item => item.battery_power >= parseFloat(min_battery_power));
    }
    
    if (max_battery_power !== undefined) {
      data = data.filter(item => item.battery_power <= parseFloat(max_battery_power));
    }
    
    if (min_grid_power !== undefined) {
      data = data.filter(item => item.grid_power >= parseFloat(min_grid_power));
    }
    
    if (max_grid_power !== undefined) {
      data = data.filter(item => item.grid_power <= parseFloat(max_grid_power));
    }
    
    if (min_load_power !== undefined) {
      data = data.filter(item => item.load_power >= parseFloat(min_load_power));
    }
    
    if (max_load_power !== undefined) {
      data = data.filter(item => item.load_power <= parseFloat(max_load_power));
    }
    
    // Ordenação
    if (sort_by) {
      data.sort((a, b) => {
        const aVal = a[sort_by];
        const bVal = b[sort_by];
        
        if (sort_order === 'desc') {
          return bVal - aVal;
        }
        return aVal - bVal;
      });
    }
    
    // Limitar resultados
    const limitedData = data.slice(0, parseInt(limit));
    
    res.json({
      success: true,
      message: 'Busca avançada realizada',
      filters_applied: req.query,
      total_found: data.length,
      results_returned: limitedData.length,
      data: limitedData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na busca avançada',
      message: error.message
    });
  }
};

// Buscar por valores específicos
const searchByValue = (req, res) => {
  try {
    const { field, operator, value } = req.query;
    
    if (!field || !operator || value === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Parâmetros obrigatórios',
        message: 'field, operator e value são obrigatórios'
      });
    }
    
    const validFields = ['fv_power', 'soc_percentage', 'battery_power', 'grid_power', 'load_power'];
    const validOperators = ['eq', 'gt', 'gte', 'lt', 'lte', 'ne'];
    
    if (!validFields.includes(field)) {
      return res.status(400).json({
        success: false,
        error: 'Campo inválido',
        message: `Campo deve ser um dos seguintes: ${validFields.join(', ')}`
      });
    }
    
    if (!validOperators.includes(operator)) {
      return res.status(400).json({
        success: false,
        error: 'Operador inválido',
        message: `Operador deve ser um dos seguintes: ${validOperators.join(', ')}`
      });
    }
    
    const data = loadAndProcessData();
    const numValue = parseFloat(value);
    
    let filteredData = data.filter(item => {
      const itemValue = item[field];
      
      switch (operator) {
        case 'eq': return itemValue === numValue;
        case 'gt': return itemValue > numValue;
        case 'gte': return itemValue >= numValue;
        case 'lt': return itemValue < numValue;
        case 'lte': return itemValue <= numValue;
        case 'ne': return itemValue !== numValue;
        default: return false;
      }
    });
    
    res.json({
      success: true,
      message: 'Busca por valor realizada',
      search_criteria: {
        field,
        operator,
        value: numValue
      },
      total_found: filteredData.length,
      data: filteredData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na busca por valor',
      message: error.message
    });
  }
};

// Buscar picos de energia
const searchEnergyPeaks = (req, res) => {
  try {
    const { field = 'fv_power', threshold = 1000, limit = 50 } = req.query;
    
    const validFields = ['fv_power', 'battery_power', 'grid_power', 'load_power'];
    
    if (!validFields.includes(field)) {
      return res.status(400).json({
        success: false,
        error: 'Campo inválido',
        message: `Campo deve ser um dos seguintes: ${validFields.join(', ')}`
      });
    }
    
    const data = loadAndProcessData();
    const numThreshold = parseFloat(threshold);
    
    const peaks = data
      .filter(item => item[field] >= numThreshold)
      .sort((a, b) => b[field] - a[field])
      .slice(0, parseInt(limit));
    
    res.json({
      success: true,
      message: 'Picos de energia encontrados',
      search_criteria: {
        field,
        threshold: numThreshold,
        limit: parseInt(limit)
      },
      total_peaks: peaks.length,
      data: peaks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na busca de picos',
      message: error.message
    });
  }
};

// Buscar anomalias (valores muito diferentes da média)
const searchAnomalies = (req, res) => {
  try {
    const { field = 'fv_power', deviation = 2, limit = 100 } = req.query;
    
    const validFields = ['fv_power', 'soc_percentage', 'battery_power', 'grid_power', 'load_power'];
    
    if (!validFields.includes(field)) {
      return res.status(400).json({
        success: false,
        error: 'Campo inválido',
        message: `Campo deve ser um dos seguintes: ${validFields.join(', ')}`
      });
    }
    
    const data = loadAndProcessData();
    const numDeviation = parseFloat(deviation);
    
    // Calcular média e desvio padrão
    const values = data.map(item => item[field]);
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
    const stdDev = Math.sqrt(variance);
    
    const threshold = numDeviation * stdDev;
    
    const anomalies = data
      .filter(item => Math.abs(item[field] - mean) > threshold)
      .sort((a, b) => Math.abs(b[field] - mean) - Math.abs(a[field] - mean))
      .slice(0, parseInt(limit));
    
    res.json({
      success: true,
      message: 'Anomalias encontradas',
      search_criteria: {
        field,
        deviation: numDeviation,
        limit: parseInt(limit)
      },
      statistics: {
        mean,
        standard_deviation: stdDev,
        threshold
      },
      total_anomalies: anomalies.length,
      data: anomalies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na busca de anomalias',
      message: error.message
    });
  }
};

// Buscar por padrões temporais
const searchTemporalPatterns = (req, res) => {
  try {
    const { 
      start_hour, 
      end_hour, 
      days_of_week, 
      pattern_type = 'daily' 
    } = req.query;
    
    const data = loadAndProcessData();
    let filteredData = data;
    
    // Filtrar por horário
    if (start_hour !== undefined && end_hour !== undefined) {
      const startH = parseInt(start_hour);
      const endH = parseInt(end_hour);
      
      filteredData = filteredData.filter(item => {
        if (item.hour === null || item.hour === undefined) return false;
        return item.hour >= startH && item.hour <= endH;
      });
    }
    
    // Filtrar por dias da semana (0 = domingo, 1 = segunda, etc.)
    if (days_of_week) {
      const days = days_of_week.split(',').map(d => parseInt(d.trim()));
      filteredData = filteredData.filter(item => {
        if (!item.date) return false;
        return days.includes(item.date.getDay());
      });
    }
    
    // Agrupar por padrão
    let patterns = {};
    
    if (pattern_type === 'daily') {
      // Agrupar por hora
      filteredData.forEach(item => {
        if (item.hour !== null && item.hour !== undefined) {
          const hour = item.hour;
          if (!patterns[hour]) {
            patterns[hour] = {
              hour,
              count: 0,
              avg_fv_power: 0,
              avg_soc: 0,
              avg_battery_power: 0,
              avg_grid_power: 0,
              avg_load_power: 0
            };
          }
          
          patterns[hour].count++;
          patterns[hour].avg_fv_power += item.fv_power;
          patterns[hour].avg_soc += item.soc_percentage;
          patterns[hour].avg_battery_power += item.battery_power;
          patterns[hour].avg_grid_power += item.grid_power;
          patterns[hour].avg_load_power += item.load_power;
        }
      });
      
      // Calcular médias
      Object.values(patterns).forEach(pattern => {
        if (pattern.count > 0) {
          pattern.avg_fv_power /= pattern.count;
          pattern.avg_soc /= pattern.count;
          pattern.avg_battery_power /= pattern.count;
          pattern.avg_grid_power /= pattern.count;
          pattern.avg_load_power /= pattern.count;
        }
      });
    }
    
    res.json({
      success: true,
      message: 'Padrões temporais encontrados',
      search_criteria: {
        start_hour,
        end_hour,
        days_of_week,
        pattern_type
      },
      total_records: filteredData.length,
      patterns: Object.values(patterns)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro na busca de padrões temporais',
      message: error.message
    });
  }
};

module.exports = {
  advancedSearch,
  searchByValue,
  searchEnergyPeaks,
  searchAnomalies,
  searchTemporalPatterns
};
