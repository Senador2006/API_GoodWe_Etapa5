@echo off
REM Script para inicializar a aplicação GoodWe com Docker no Windows

echo 🚀 Iniciando API GoodWe com Docker...

REM Verificar se o Docker está instalado
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker não está instalado. Por favor, instale o Docker Desktop primeiro.
    pause
    exit /b 1
)

REM Verificar se o Docker Compose está disponível
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose não está disponível. Por favor, instale o Docker Desktop completo.
    pause
    exit /b 1
)

REM Parar containers existentes
echo 🛑 Parando containers existentes...
docker-compose down

REM Verificar se deve limpar imagens antigas
if "%1"=="--clean" (
    echo 🧹 Limpando imagens antigas...
    docker-compose down --rmi all --volumes --remove-orphans
    docker system prune -f
)

REM Construir e iniciar os serviços
echo 🔨 Construindo e iniciando serviços...
docker-compose up --build -d

REM Aguardar os serviços subirem
echo ⏳ Aguardando serviços iniciarem...
timeout /t 10 /nobreak >nul

REM Verificar status dos containers
echo 📊 Status dos containers:
docker-compose ps

REM Verificar logs da API
echo 📝 Últimos logs da API:
docker-compose logs --tail=20 api-goodwe

echo.
echo ✅ API GoodWe iniciada com sucesso!
echo 🌐 Acesse: http://localhost:3000
echo 📊 Health Check: http://localhost:3000/health
echo 📋 Excel Converter: http://localhost:3000/excel
echo.
echo Comandos úteis:
echo   Ver logs:           docker-compose logs -f api-goodwe
echo   Parar serviços:     docker-compose down
echo   Reiniciar:          docker-compose restart
echo   Status:             docker-compose ps
echo.
pause
