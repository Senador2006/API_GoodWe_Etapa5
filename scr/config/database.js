// Configuração de banco de dados
// Aqui você pode configurar conexões com bancos de dados como MongoDB, MySQL, PostgreSQL, etc.

const databaseConfig = {
  development: {
    // Configurações para ambiente de desenvolvimento
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'goodwe_dev',
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
  },
  production: {
    // Configurações para ambiente de produção
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
  }
};

module.exports = databaseConfig;
