# Usar Node.js 20 Alpine como base
FROM node:20-alpine AS base

# Instalar dependências do sistema
RUN apk add --no-cache dumb-init

# Criar usuário não-root
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# Definir diretório de trabalho
WORKDIR /app

# Copiar package.json e package-lock.json
COPY package*.json ./

# Instalar dependências
RUN npm ci --only=production && npm cache clean --force

# Copiar código-fonte
COPY --chown=nodejs:nodejs . .

# Compilar TypeScript
RUN npm run build

# Expor porta
EXPOSE 3000

# Mudar para usuário não-root
USER nodejs

# Comando para iniciar a aplicação
CMD ["dumb-init", "node", "dist/server.js"]