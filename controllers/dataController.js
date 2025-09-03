const fs = require('fs');
const path = require('path');

// Carregar dados da GoodWe
const loadGoodWeData = () => {
  try {
    const dataPath = path.join(__dirname, '../scr/data/potencia_vegetal.json');
    const rawData = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(rawData);
  } catch (error) {
    throw new Error('Erro ao carregar dados da GoodWe: ' + error.message);
  }
};

// Processar dados brutos para formato estruturado
const processRawData = (rawData) => {
  const sheetName = Object.keys(rawData)[0]; // Assumindo primeira planilha
  const data = rawData[sheetName];
  
  // Pular cabeçalhos (primeiras 2 linhas)
  const headers = data[1]; // ["Horário", "FV(W)", "SOC(%)", "Dados da Bateria(W)", "Rede elétrica (W)", "Carga(W)"]
  const rows = data.slice(2);
  
  return rows.map((row, index) => {
    const timestamp = row[0];
    let date = null;
    let hour = null;
    let dateOnly = null;
    
    if (timestamp) {
      // Formato: "DD.MM.YYYY HH:mm:ss"
      // Converter para formato ISO para parsing correto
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
      fv_power: parseFloat(row[1]) || 0, // Potência fotovoltaica
      soc_percentage: parseFloat(row[2]) || 0, // Estado de carga da bateria
      battery_power: parseFloat(row[3]) || 0, // Potência da bateria
      grid_power: parseFloat(row[4]) || 0, // Potência da rede
      load_power: parseFloat(row[5]) || 0, // Potência da carga
      date: date,
      hour: hour,
      date_only: dateOnly
    };
  }).filter(item => item.timestamp); // Filtrar linhas sem timestamp
};

// Obter todos os dados processados
const getAllData = (req, res) => {
  try {
    const rawData = loadGoodWeData();
    const processedData = processRawData(rawData);
    
    res.json({
      success: true,
      message: 'Dados da GoodWe carregados com sucesso',
      total_records: processedData.length,
      data: processedData,
      metadata: {
        date_range: {
          start: processedData[0]?.timestamp,
          end: processedData[processedData.length - 1]?.timestamp
        },
        columns: [
          'id', 'timestamp', 'fv_power', 'soc_percentage', 
          'battery_power', 'grid_power', 'load_power', 'date', 'hour', 'date_only'
        ]
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao carregar dados',
      message: error.message
    });
  }
};

// Obter dados com paginação
const getDataPaginated = (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 100;
    const offset = (page - 1) * limit;
    
    const rawData = loadGoodWeData();
    const processedData = processRawData(rawData);
    
    const paginatedData = processedData.slice(offset, offset + limit);
    const totalPages = Math.ceil(processedData.length / limit);
    
    res.json({
      success: true,
      message: 'Dados paginados carregados com sucesso',
      pagination: {
        current_page: page,
        total_pages: totalPages,
        total_records: processedData.length,
        records_per_page: limit,
        has_next: page < totalPages,
        has_prev: page > 1
      },
      data: paginatedData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao carregar dados paginados',
      message: error.message
    });
  }
};

// Obter dados por período
const getDataByPeriod = (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    
    if (!start_date || !end_date) {
      return res.status(400).json({
        success: false,
        error: 'Parâmetros obrigatórios',
        message: 'start_date e end_date são obrigatórios (formato: YYYY-MM-DD)'
      });
    }
    
    const rawData = loadGoodWeData();
    const processedData = processRawData(rawData);
    
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);
    
    const filteredData = processedData.filter(item => {
      if (!item.date) return false;
      return item.date >= startDate && item.date <= endDate;
    });
    
    res.json({
      success: true,
      message: 'Dados filtrados por período',
      filters: {
        start_date,
        end_date
      },
      total_records: filteredData.length,
      data: filteredData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao filtrar dados por período',
      message: error.message
    });
  }
};

// Obter dados por hora específica
const getDataByHour = (req, res) => {
  try {
    const { hour } = req.params;
    
    if (!hour || hour < 0 || hour > 23) {
      return res.status(400).json({
        success: false,
        error: 'Hora inválida',
        message: 'Hora deve estar entre 0 e 23'
      });
    }
    
    const rawData = loadGoodWeData();
    const processedData = processRawData(rawData);
    
    const filteredData = processedData.filter(item => {
      return item.hour === parseInt(hour);
    });
    
    res.json({
      success: true,
      message: `Dados para a hora ${hour}:00`,
      filter: {
        hour: parseInt(hour)
      },
      total_records: filteredData.length,
      data: filteredData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao filtrar dados por hora',
      message: error.message
    });
  }
};

module.exports = {
  getAllData,
  getDataPaginated,
  getDataByPeriod,
  getDataByHour
};
