# Makefile para API GoodWe

.PHONY: help dev prod build stop clean logs shell test

# Variáveis
COMPOSE_FILE = docker-compose.yml
COMPOSE_DEV_FILE = docker-compose.dev.yml
IMAGE_NAME = api-goodwe
CONTAINER_NAME = api-goodwe-container

help: ## Mostrar ajuda
	@echo "Comandos disponíveis:"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)

dev: ## Iniciar ambiente de desenvolvimento
	@echo "🚀 Iniciando ambiente de desenvolvimento..."
	docker-compose -f $(COMPOSE_DEV_FILE) up --build -d
	@echo "✅ Ambiente de desenvolvimento iniciado!"
	@echo "🌐 API: http://localhost:3000"
	@echo "🗄️  Adminer: http://localhost:8080"

prod: ## Iniciar ambiente de produção
	@echo "🚀 Iniciando ambiente de produção..."
	docker-compose -f $(COMPOSE_FILE) up --build -d
	@echo "✅ Ambiente de produção iniciado!"
	@echo "🌐 API: http://localhost:3000"

build: ## Construir imagem Docker
	@echo "🔨 Construindo imagem Docker..."
	docker build -t $(IMAGE_NAME) .

stop: ## Parar containers
	@echo "🛑 Parando containers..."
	docker-compose -f $(COMPOSE_FILE) down
	docker-compose -f $(COMPOSE_DEV_FILE) down

clean: ## Limpar containers, volumes e imagens
	@echo "🧹 Limpando ambiente Docker..."
	docker-compose -f $(COMPOSE_FILE) down --rmi all --volumes --remove-orphans
	docker-compose -f $(COMPOSE_DEV_FILE) down --rmi all --volumes --remove-orphans
	docker system prune -f

logs: ## Ver logs da aplicação
	docker-compose -f $(COMPOSE_FILE) logs -f api-goodwe

logs-dev: ## Ver logs do ambiente de desenvolvimento
	docker-compose -f $(COMPOSE_DEV_FILE) logs -f api-goodwe

shell: ## Entrar no container da aplicação
	docker-compose -f $(COMPOSE_FILE) exec api-goodwe sh

shell-dev: ## Entrar no container de desenvolvimento
	docker-compose -f $(COMPOSE_DEV_FILE) exec api-goodwe sh

ps: ## Ver status dos containers
	@echo "📊 Status dos containers:"
	@echo "\nProdução:"
	docker-compose -f $(COMPOSE_FILE) ps
	@echo "\nDesenvolvimento:"
	docker-compose -f $(COMPOSE_DEV_FILE) ps

restart: ## Reiniciar containers
	@echo "🔄 Reiniciando containers..."
	docker-compose -f $(COMPOSE_FILE) restart

restart-dev: ## Reiniciar containers de desenvolvimento
	@echo "🔄 Reiniciando containers de desenvolvimento..."
	docker-compose -f $(COMPOSE_DEV_FILE) restart

test: ## Executar testes
	@echo "🧪 Executando testes..."
	docker-compose -f $(COMPOSE_DEV_FILE) exec api-goodwe npm test

install: ## Instalar dependências localmente
	@echo "📦 Instalando dependências..."
	npm install

start-local: ## Iniciar aplicação localmente
	@echo "🚀 Iniciando aplicação localmente..."
	npm run dev

backup-db: ## Fazer backup do banco de dados
	@echo "💾 Fazendo backup do banco de dados..."
	docker-compose -f $(COMPOSE_FILE) exec postgres pg_dump -U goodwe_user goodwe_db > backup_$(shell date +%Y%m%d_%H%M%S).sql

health: ## Verificar saúde da aplicação
	@echo "🏥 Verificando saúde da aplicação..."
	@curl -s http://localhost:3000/health | jq . || echo "Aplicação não está respondendo"
