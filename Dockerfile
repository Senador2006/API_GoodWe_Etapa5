# Use a imagem oficial do Node.js como base
FROM node:25-alpine

# Definir variáveis de ambiente
ENV NODE_ENV=production
ENV PORT=3000

# Criar usuário não-root para segurança
RUN addgroup -g 1001 -S nodejs
RUN adduser -S goodwe -u 1001

# Definir diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar dependências
RUN npm ci --only=production && npm cache clean --force

# Copiar código da aplicação
COPY . .

# Criar pasta para dados se não existir
RUN mkdir -p scr/data

# Alterar ownership dos arquivos para o usuário nodejs
RUN chown -R goodwe:nodejs /app

# Mudar para usuário não-root
USER goodwe

# Expor a porta da aplicação
EXPOSE 3000

# Comando de health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node healthcheck.js

# Comando para iniciar a aplicação
CMD ["node", "index.js"]
