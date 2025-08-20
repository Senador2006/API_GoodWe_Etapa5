const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

// Converter arquivo Excel específico para JSON
const convertExcelToJson = async (req, res) => {
  try {
    const filePath = path.join(__dirname, '../scr/data/Potência Vegetal_20250820190939.xls');
    
    // Verificar se o arquivo existe
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        error: 'Arquivo não encontrado',
        path: filePath
      });
    }

    // Ler o arquivo Excel
    const workbook = XLSX.readFile(filePath);
    
    // Obter nomes das planilhas
    const sheetNames = workbook.SheetNames;
    
    // Converter todas as planilhas para JSON
    const result = {};
    
    sheetNames.forEach(sheetName => {
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, {
        header: 1, // Usar números como cabeçalhos
        defval: null // Valor padrão para células vazias
      });
      
      // Remover linhas vazias
      const filteredData = jsonData.filter(row => 
        row.some(cell => cell !== null && cell !== '')
      );
      
      result[sheetName] = filteredData;
    });

    // Salvar JSON convertido
    const jsonFilePath = path.join(__dirname, '../scr/data/potencia_vegetal.json');
    fs.writeFileSync(jsonFilePath, JSON.stringify(result, null, 2));

    res.json({
      message: 'Arquivo Excel convertido com sucesso!',
      originalFile: 'Potência Vegetal_20250820190939.xls',
      convertedFile: 'potencia_vegetal.json',
      sheets: sheetNames,
      data: result,
      totalSheets: sheetNames.length,
      savedAt: jsonFilePath
    });

  } catch (error) {
    console.error('Erro ao converter Excel:', error);
    res.status(500).json({
      error: 'Erro interno do servidor',
      message: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// Converter arquivo Excel enviado via upload
const convertUploadedExcel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'Nenhum arquivo foi enviado',
        message: 'Envie um arquivo Excel (.xls ou .xlsx)'
      });
    }

    // Ler o arquivo enviado
    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    
    // Obter nomes das planilhas
    const sheetNames = workbook.SheetNames;
    
    // Converter todas as planilhas para JSON
    const result = {};
    
    sheetNames.forEach(sheetName => {
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, {
        header: 1,
        defval: null
      });
      
      // Remover linhas vazias
      const filteredData = jsonData.filter(row => 
        row.some(cell => cell !== null && cell !== '')
      );
      
      result[sheetName] = filteredData;
    });

    res.json({
      message: 'Arquivo Excel convertido com sucesso!',
      originalFile: req.file.originalname,
      fileSize: req.file.size,
      sheets: sheetNames,
      data: result,
      totalSheets: sheetNames.length
    });

  } catch (error) {
    console.error('Erro ao converter Excel enviado:', error);
    res.status(500).json({
      error: 'Erro interno do servidor',
      message: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// Listar arquivos Excel disponíveis na pasta data
const listExcelFiles = async (req, res) => {
  try {
    const dataPath = path.join(__dirname, '../scr/data');
    
    if (!fs.existsSync(dataPath)) {
      return res.status(404).json({
        error: 'Pasta de dados não encontrada',
        path: dataPath
      });
    }

    const files = fs.readdirSync(dataPath);
    const excelFiles = files.filter(file => 
      file.endsWith('.xls') || file.endsWith('.xlsx')
    );

    const fileDetails = excelFiles.map(file => {
      const filePath = path.join(dataPath, file);
      const stats = fs.statSync(filePath);
      
      return {
        name: file,
        size: stats.size,
        created: stats.birthtime,
        modified: stats.mtime
      };
    });

    res.json({
      message: 'Arquivos Excel encontrados',
      count: excelFiles.length,
      files: fileDetails,
      dataPath: dataPath
    });

  } catch (error) {
    console.error('Erro ao listar arquivos:', error);
    res.status(500).json({
      error: 'Erro interno do servidor',
      message: error.message
    });
  }
};

module.exports = {
  convertExcelToJson,
  convertUploadedExcel,
  listExcelFiles
};
