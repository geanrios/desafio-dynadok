import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { clienteRoutes } from './routes/clienteRoutes';
import { DatabaseConnection } from './infrastructure/database/DatabaseConnection';
import { DIContainer } from './infrastructure/di/DIContainer';

// Carregar variáveis de ambiente
dotenv.config();

// Criar aplicação Express
const app = express();

// Configurar middlewares de segurança
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware para parsing do JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Middleware para log das requisições
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rota de health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Rotas da API
app.use('/api/clientes', clienteRoutes);

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Clientes - Desafio DynaDok',
    versao: '1.0.0',
    documentacao: {
      endpoints: {
        'GET /health': 'Status da API',
        'GET /api/clientes': 'Listar todos os clientes',
        'GET /api/clientes/:id': 'Buscar cliente por ID',
        'POST /api/clientes': 'Criar novo cliente',
        'PUT /api/clientes/:id': 'Atualizar cliente',
        'DELETE /api/clientes/:id': 'Excluir cliente'
      }
    }
  });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    erro: 'Rota não encontrada',
    mensagem: `A rota ${req.method} ${req.originalUrl} não existe`
  });
});

// Middleware para tratamento de erros
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Erro na aplicação:', error);
  
  res.status(error.status || 500).json({
    erro: 'Erro interno do servidor',
    mensagem: error.message || 'Ocorreu um erro inesperado'
  });
});

// Função para inicializar a aplicação
export async function initializeApp(): Promise<express.Application> {
  try {
    console.log('🚀 Inicializando aplicação...');

    // Conectar ao banco de dados
    const dbConnection = DatabaseConnection.getInstance();
    await dbConnection.connect();

    // Inicializar serviços (Redis, RabbitMQ, etc.)
    const diContainer = DIContainer.getInstance();
    await diContainer.initialize();

    console.log('✅ Aplicação inicializada com sucesso!');
    return app;

  } catch (error) {
    console.error('❌ Erro ao inicializar aplicação:', error);
    throw error;
  }
}

// Função para encerrar a aplicação
export async function shutdownApp(): Promise<void> {
  try {
    console.log('🔄 Encerrando aplicação...');

    // Encerrar serviços
    const diContainer = DIContainer.getInstance();
    await diContainer.shutdown();

    // Desconectar do banco de dados
    const dbConnection = DatabaseConnection.getInstance();
    await dbConnection.disconnect();

    console.log('✅ Aplicação encerrada com sucesso!');

  } catch (error) {
    console.error('❌ Erro ao encerrar aplicação:', error);
    throw error;
  }
}

export default app;