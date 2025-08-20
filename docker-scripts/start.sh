#!/bin/bash

# Script para inicializar a aplicação GoodWe com Docker

echo "🚀 Iniciando API GoodWe com Docker..."

# Verificar se o Docker está instalado
if ! command -v docker &> /dev/null; then
    echo "❌ Docker não está instalado. Por favor, instale o Docker primeiro."
    exit 1
fi

# Verificar se o Docker Compose está instalado
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose não está instalado. Por favor, instale o Docker Compose primeiro."
    exit 1
fi

# Parar containers existentes
echo "🛑 Parando containers existentes..."
docker-compose down

# Limpar imagens antigas (opcional)
if [ "$1" = "--clean" ]; then
    echo "🧹 Limpando imagens antigas..."
    docker-compose down --rmi all --volumes --remove-orphans
    docker system prune -f
fi

# Construir e iniciar os serviços
echo "🔨 Construindo e iniciando serviços..."
docker-compose up --build -d

# Aguardar os serviços subirem
echo "⏳ Aguardando serviços iniciarem..."
sleep 10

# Verificar status dos containers
echo "📊 Status dos containers:"
docker-compose ps

# Verificar logs da API
echo "📝 Últimos logs da API:"
docker-compose logs --tail=20 api-goodwe

echo ""
echo "✅ API GoodWe iniciada com sucesso!"
echo "🌐 Acesse: http://localhost:3000"
echo "📊 Health Check: http://localhost:3000/health"
echo "📋 Excel Converter: http://localhost:3000/excel"
echo ""
echo "Comandos úteis:"
echo "  Ver logs:           docker-compose logs -f api-goodwe"
echo "  Parar serviços:     docker-compose down"
echo "  Reiniciar:          docker-compose restart"
echo "  Status:             docker-compose ps"
