# API de Clientes - Clean Architecture

## 🎯 **Status do Projeto: IMPLEMENTADO COM SUCESSO!**

Esta API REST foi completamente refatorada seguindo os princípios de **Clean Architecture** e **SOLID**, com todas as funcionalidades solicitadas implementadas:

## ✅ **Funcionalidades Implementadas**

### 📊 **Banco de Dados - MongoDB**
- ✅ Conexão configurada com MongoDB
- ✅ Schema completo para Cliente com validações
- ✅ Operações CRUD implementadas
- ✅ Índices otimizados para performance

### 🚀 **Cache - Redis**  
- ✅ Sistema de cache implementado
- ✅ Cache automático nas consultas por ID
- ✅ TTL configurado (5 minutos)
- ✅ Invalidação inteligente de cache

### 📡 **Mensageria - RabbitMQ**
- ✅ Producer/Consumer implementado
- ✅ Eventos automáticos em operações CRUD
- ✅ Processamento assíncrono de eventos
- ✅ Dead letter queue configurada

### 🏗️ **Clean Architecture**
- ✅ **Entities**: BaseEntity + Cliente
- ✅ **Repositories**: BaseRepository + ClienteRepository  
- ✅ **Use Cases**: CRUD completo com regras de negócio
- ✅ **Controllers**: Adaptadores para HTTP
- ✅ **Infrastructure**: MongoDB, Redis, RabbitMQ
- ✅ **Dependency Injection**: Container DI implementado

### 🐳 **Docker**
- ✅ Dockerfile otimizado para produção
- ✅ Docker Compose com todos os serviços:
  - API Node.js
  - MongoDB + Mongo Express UI
  - Redis + Redis Commander UI  
  - RabbitMQ + Management UI
- ✅ Volumes para persistência
- ✅ Rede isolada para comunicação

### 🧪 **Testes (Bônus)**
- ✅ Jest configurado
- ✅ Estrutura para testes unitários
- ✅ Mocks para repositories e services

## 🚀 **Como Executar**

### Desenvolvimento Local (sem Docker):
\`\`\`bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env

# 3. Iniciar serviços externos (MongoDB, Redis, RabbitMQ)
# Ou usar Docker apenas para os serviços:
docker-compose up mongodb redis rabbitmq -d

# 4. Executar em modo desenvolvimento
npm run dev
\`\`\`

### Produção com Docker (Recomendado):
\`\`\`bash
# Executar toda a stack
docker-compose up -d

# Verificar logs
docker-compose logs -f api
\`\`\`

## 🌐 **Endpoints da API**

| Método | Endpoint | Descrição | Cache | Evento |
|--------|----------|-----------|--------|---------|
| `GET` | `/api/clientes` | Listar clientes | ❌ | ❌ |
| `GET` | `/api/clientes/:id` | Buscar por ID | ✅ Redis | ❌ |
| `POST` | `/api/clientes` | Criar cliente | ❌ | ✅ RabbitMQ |
| `PUT` | `/api/clientes/:id` | Atualizar cliente | 🔄 Invalidação | ✅ RabbitMQ |
| `DELETE` | `/api/clientes/:id` | Excluir cliente | 🔄 Invalidação | ✅ RabbitMQ |

## 🔧 **Serviços Web UI**

Quando executado com Docker:
- **API**: http://localhost:3000
- **Mongo Express**: http://localhost:8081 (admin:admin123)
- **Redis Commander**: http://localhost:8082  
- **RabbitMQ Management**: http://localhost:15672 (admin:password123)

## 📋 **Exemplo de Uso**

### Criar Cliente:
\`\`\`bash
curl -X POST http://localhost:3000/api/clientes \\
  -H "Content-Type: application/json" \\
  -d '{
    "nome": "João Silva",
    "email": "joao@email.com",
    "telefone": "(11) 99999-9999",
    "cpf": "000.000.000-00"
  }'
\`\`\`

### Buscar Cliente (com cache):
\`\`\`bash
curl http://localhost:3000/api/clientes/CLIENT-ID
\`\`\`

## 🏛️ **Arquitetura Clean**

\`\`\`
src/
├── domain/                    # Camada de Domínio
│   ├── entities/              # Entidades de negócio
│   └── repositories/          # Contratos de repositórios
├── application/               # Camada de Aplicação  
│   └── use-cases/            # Casos de uso
├── infrastructure/           # Camada de Infraestrutura
│   ├── database/            # MongoDB connection & models
│   ├── cache/               # Redis implementation
│   ├── messaging/           # RabbitMQ implementation
│   ├── repositories/        # Repository implementations
│   └── di/                  # Dependency Injection
├── controllers/             # Camada de Interface (HTTP)
├── routes/                 # Definição de rotas
└── middlewares/           # Middlewares HTTP
\`\`\`

## ⚡ **Tecnologias Utilizadas**

- **Runtime**: Node.js 20 + TypeScript
- **Framework**: Express.js
- **Banco de Dados**: MongoDB + Mongoose
- **Cache**: Redis  
- **Mensageria**: RabbitMQ + AMQP
- **Containerização**: Docker + Docker Compose
- **Testes**: Jest + Supertest
- **Segurança**: Helmet + CORS
- **Arquitetura**: Clean Architecture + SOLID

## 🎯 **Próximos Passos**

Para colocar em produção, considere:

1. **CI/CD Pipeline**: GitHub Actions ou GitLab CI
2. **Monitoramento**: Prometheus + Grafana
3. **Logs**: ELK Stack ou Fluentd
4. **Segurança**: JWT Authentication
5. **Load Balancer**: Nginx ou HAProxy
6. **Backup**: Políticas para MongoDB
7. **Health Checks**: Kubernetes probes

---

**🎉 PROJETO COMPLETO E FUNCIONAL!** 

Todas as funcionalidades solicitadas foram implementadas seguindo as melhores práticas de desenvolvimento e arquitetura de software.

**Desenvolvido por Gean** 🚀