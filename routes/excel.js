const express = require('express');
const multer = require('multer');
const router = express.Router();
const excelController = require('../controllers/excelController');

// Configurar multer para upload de arquivos
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Aceitar apenas arquivos Excel
    if (file.mimetype === 'application/vnd.ms-excel' || 
        file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
      cb(null, true);
    } else {
      cb(new Error('Apenas arquivos Excel (.xls, .xlsx) são permitidos'), false);
    }
  },
  limits: {
    fileSize: 10 * 1024 * 1024 // Limite de 10MB
  }
});

// Rota para converter o arquivo Excel específico (Potência Vegetal)
router.get('/convert', excelController.convertExcelToJson);

// Rota para fazer upload e converter arquivo Excel
router.post('/upload', upload.single('excel'), excelController.convertUploadedExcel);

// Rota para listar arquivos Excel disponíveis
router.get('/files', excelController.listExcelFiles);

// Rota de informações sobre o conversor
router.get('/', (req, res) => {
  res.json({
    message: 'Conversor Excel para JSON',
    endpoints: {
      'GET /excel/convert': 'Converte o arquivo Potência Vegetal para JSON',
      'POST /excel/upload': 'Faz upload e converte arquivo Excel para JSON',
      'GET /excel/files': 'Lista arquivos Excel disponíveis',
      'GET /excel': 'Esta página de informações'
    },
    supportedFormats: ['.xls', '.xlsx'],
    maxFileSize: '10MB'
  });
});

module.exports = router;
