const express = require('express');
const router = express.Router();

// Rota de exemplo
router.get('/api', (req, res) => {
  res.json({
    message: 'API Routes funcionando!',
    availableRoutes: [
      'GET /api - Esta rota',
      'GET /health - Health check',
      'GET / - Rota principal'
    ]
  });
});

module.exports = router;
