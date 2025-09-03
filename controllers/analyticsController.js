const fs = require('fs');
const path = require('path');

// Carregar e processar dados (reutilizando lógica do dataController)
const loadAndProcessData = () => {
  try {
    const dataPath = path.join(__dirname, '../scr/data/potencia_vegetal.json');
    const rawData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    const sheetName = Object.keys(rawData)[0];
    const data = rawData[sheetName];
    const rows = data.slice(2); // Pular cabeçalhos
    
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

// Estatísticas gerais
const getGeneralStats = (req, res) => {
  try {
    const data = loadAndProcessData();
    
    const stats = {
      total_records: data.length,
      date_range: {
        start: data[0]?.timestamp,
        end: data[data.length - 1]?.timestamp
      },
      fv_power: {
        min: Math.min(...data.map(d => d.fv_power)),
        max: Math.max(...data.map(d => d.fv_power)),
        avg: data.reduce((sum, d) => sum + d.fv_power, 0) / data.length,
        total: data.reduce((sum, d) => sum + d.fv_power, 0)
      },
      soc_percentage: {
        min: Math.min(...data.map(d => d.soc_percentage)),
        max: Math.max(...data.map(d => d.soc_percentage)),
        avg: data.reduce((sum, d) => sum + d.soc_percentage, 0) / data.length
      },
      battery_power: {
        min: Math.min(...data.map(d => d.battery_power)),
        max: Math.max(...data.map(d => d.battery_power)),
        avg: data.reduce((sum, d) => sum + d.battery_power, 0) / data.length,
        total: data.reduce((sum, d) => sum + d.battery_power, 0)
      },
      grid_power: {
        min: Math.min(...data.map(d => d.grid_power)),
        max: Math.max(...data.map(d => d.grid_power)),
        avg: data.reduce((sum, d) => sum + d.grid_power, 0) / data.length,
        total: data.reduce((sum, d) => sum + d.grid_power, 0)
      },
      load_power: {
        min: Math.min(...data.map(d => d.load_power)),
        max: Math.max(...data.map(d => d.load_power)),
        avg: data.reduce((sum, d) => sum + d.load_power, 0) / data.length,
        total: data.reduce((sum, d) => sum + d.load_power, 0)
      }
    };
    
    res.json({
      success: true,
      message: 'Estatísticas gerais calculadas',
      statistics: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao calcular estatísticas',
      message: error.message
    });
  }
};

// Análise por hora do dia
const getHourlyAnalysis = (req, res) => {
  try {
    const data = loadAndProcessData();
    
    const hourlyStats = {};
    
    // Inicializar contadores para cada hora
    for (let i = 0; i < 24; i++) {
      hourlyStats[i] = {
        hour: i,
        count: 0,
        fv_power: { sum: 0, max: 0, min: Infinity },
        soc_percentage: { sum: 0, max: 0, min: Infinity },
        battery_power: { sum: 0, max: 0, min: Infinity },
        grid_power: { sum: 0, max: 0, min: Infinity },
        load_power: { sum: 0, max: 0, min: Infinity }
      };
    }
    
    // Processar dados
    data.forEach(item => {
      if (item.hour !== null && item.hour !== undefined) {
        const hour = item.hour;
        const stats = hourlyStats[hour];
        
        stats.count++;
        stats.fv_power.sum += item.fv_power;
        stats.fv_power.max = Math.max(stats.fv_power.max, item.fv_power);
        stats.fv_power.min = Math.min(stats.fv_power.min, item.fv_power);
        
        stats.soc_percentage.sum += item.soc_percentage;
        stats.soc_percentage.max = Math.max(stats.soc_percentage.max, item.soc_percentage);
        stats.soc_percentage.min = Math.min(stats.soc_percentage.min, item.soc_percentage);
        
        stats.battery_power.sum += item.battery_power;
        stats.battery_power.max = Math.max(stats.battery_power.max, item.battery_power);
        stats.battery_power.min = Math.min(stats.battery_power.min, item.battery_power);
        
        stats.grid_power.sum += item.grid_power;
        stats.grid_power.max = Math.max(stats.grid_power.max, item.grid_power);
        stats.grid_power.min = Math.min(stats.grid_power.min, item.grid_power);
        
        stats.load_power.sum += item.load_power;
        stats.load_power.max = Math.max(stats.load_power.max, item.load_power);
        stats.load_power.min = Math.min(stats.load_power.min, item.load_power);
      }
    });
    
    // Calcular médias
    Object.values(hourlyStats).forEach(stats => {
      if (stats.count > 0) {
        stats.fv_power.avg = stats.fv_power.sum / stats.count;
        stats.soc_percentage.avg = stats.soc_percentage.sum / stats.count;
        stats.battery_power.avg = stats.battery_power.sum / stats.count;
        stats.grid_power.avg = stats.grid_power.sum / stats.count;
        stats.load_power.avg = stats.load_power.sum / stats.count;
        
        // Corrigir min se não houve dados
        if (stats.fv_power.min === Infinity) stats.fv_power.min = 0;
        if (stats.soc_percentage.min === Infinity) stats.soc_percentage.min = 0;
        if (stats.battery_power.min === Infinity) stats.battery_power.min = 0;
        if (stats.grid_power.min === Infinity) stats.grid_power.min = 0;
        if (stats.load_power.min === Infinity) stats.load_power.min = 0;
      }
    });
    
    res.json({
      success: true,
      message: 'Análise por hora calculada',
      hourly_analysis: Object.values(hourlyStats)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao calcular análise por hora',
      message: error.message
    });
  }
};

// Análise de eficiência energética
const getEnergyEfficiency = (req, res) => {
  try {
    const data = loadAndProcessData();
    
    let totalFvGeneration = 0;
    let totalBatteryCharge = 0;
    let totalBatteryDischarge = 0;
    let totalGridImport = 0;
    let totalGridExport = 0;
    let totalLoadConsumption = 0;
    
    data.forEach(item => {
      totalFvGeneration += Math.max(0, item.fv_power);
      totalLoadConsumption += Math.max(0, item.load_power);
      
      if (item.battery_power > 0) {
        totalBatteryDischarge += item.battery_power;
      } else {
        totalBatteryCharge += Math.abs(item.battery_power);
      }
      
      if (item.grid_power > 0) {
        totalGridImport += item.grid_power;
      } else {
        totalGridExport += Math.abs(item.grid_power);
      }
    });
    
    const efficiency = {
      generation: {
        total_fv_generation: totalFvGeneration,
        total_load_consumption: totalLoadConsumption,
        self_consumption_rate: totalLoadConsumption > 0 ? 
          ((totalFvGeneration - totalGridExport) / totalFvGeneration * 100) : 0
      },
      battery: {
        total_charge: totalBatteryCharge,
        total_discharge: totalBatteryDischarge,
        efficiency: totalBatteryCharge > 0 ? 
          (totalBatteryDischarge / totalBatteryCharge * 100) : 0
      },
      grid: {
        total_import: totalGridImport,
        total_export: totalGridExport,
        net_consumption: totalGridImport - totalGridExport
      },
      summary: {
        energy_autonomy: totalFvGeneration > 0 ? 
          ((totalFvGeneration - totalGridImport) / totalFvGeneration * 100) : 0,
        grid_dependency: totalLoadConsumption > 0 ? 
          (totalGridImport / totalLoadConsumption * 100) : 0
      }
    };
    
    res.json({
      success: true,
      message: 'Análise de eficiência energética calculada',
      efficiency_analysis: efficiency
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao calcular eficiência energética',
      message: error.message
    });
  }
};

// Análise de tendências (comparação entre períodos)
const getTrendAnalysis = (req, res) => {
  try {
    const data = loadAndProcessData();
    
    // Dividir dados em períodos (manhã, tarde, noite)
    const morning = data.filter(item => item.hour !== null && item.hour >= 6 && item.hour < 12);
    const afternoon = data.filter(item => item.hour !== null && item.hour >= 12 && item.hour < 18);
    const evening = data.filter(item => item.hour !== null && item.hour >= 18 && item.hour < 24);
    const night = data.filter(item => item.hour !== null && (item.hour >= 0 && item.hour < 6));
    
    const calculatePeriodStats = (periodData, periodName) => {
      if (periodData.length === 0) return null;
      
      return {
        period: periodName,
        count: periodData.length,
        avg_fv_power: periodData.reduce((sum, d) => sum + d.fv_power, 0) / periodData.length,
        avg_soc: periodData.reduce((sum, d) => sum + d.soc_percentage, 0) / periodData.length,
        avg_battery_power: periodData.reduce((sum, d) => sum + d.battery_power, 0) / periodData.length,
        avg_grid_power: periodData.reduce((sum, d) => sum + d.grid_power, 0) / periodData.length,
        avg_load_power: periodData.reduce((sum, d) => sum + d.load_power, 0) / periodData.length
      };
    };
    
    const trends = {
      morning: calculatePeriodStats(morning, 'Manhã (06:00-12:00)'),
      afternoon: calculatePeriodStats(afternoon, 'Tarde (12:00-18:00)'),
      evening: calculatePeriodStats(evening, 'Noite (18:00-24:00)'),
      night: calculatePeriodStats(night, 'Madrugada (00:00-06:00)')
    };
    
    res.json({
      success: true,
      message: 'Análise de tendências calculada',
      trend_analysis: trends
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao calcular análise de tendências',
      message: error.message
    });
  }
};

module.exports = {
  getGeneralStats,
  getHourlyAnalysis,
  getEnergyEfficiency,
  getTrendAnalysis
};
