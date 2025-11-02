import { initializeApp, shutdownApp } from './app';
import { Server } from 'http';

// Configurar porta do servidor
const PORT = process.env.PORT || 3000;

let server: Server;

// Função para iniciar o servidor
async function startServer(): Promise<void> {
  try {
    // Inicializar aplicação (conectar BD, Redis, RabbitMQ, etc.)
    const app = await initializeApp();

    // Inicializar servidor HTTP
    server = app.listen(PORT, () => {
      console.log('🚀 Servidor iniciado!');
      console.log(`📡 API rodando na porta ${PORT}`);
      console.log(`🌐 Acesse: http://localhost:${PORT}`);
      console.log(`📋 Health check: http://localhost:${PORT}/health`);
      console.log(`👥 Clientes API: http://localhost:${PORT}/api/clientes`);
      console.log('');
      console.log('📖 Endpoints disponíveis:');
      console.log('  GET    /api/clientes           - Listar todos os clientes');
      console.log('  GET    /api/clientes/:id       - Buscar cliente por ID (com cache)');
      console.log('  POST   /api/clientes           - Criar novo cliente (com evento)');
      console.log('  PUT    /api/clientes/:id       - Atualizar cliente');
      console.log('  DELETE /api/clientes/:id       - Excluir cliente');
      console.log('');
      console.log('🔧 Serviços configurados:');
      console.log('  📊 MongoDB - Banco de dados principal');
      console.log('  🚀 Redis - Cache para consultas');
      console.log('  📡 RabbitMQ - Mensageria para eventos');
    });

  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

// Função para encerrar o servidor
async function stopServer(): Promise<void> {
  try {
    console.log('📡 Encerrando servidor...');

    if (server) {
      await new Promise<void>((resolve) => {
        server.close(() => {
          console.log('✅ Servidor HTTP encerrado');
          resolve();
        });
      });
    }

    // Encerrar aplicação (desconectar serviços)
    await shutdownApp();
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao encerrar servidor:', error);
    process.exit(1);
  }
}

// Iniciar servidor
startServer();

// Tratamento para encerramento graceful
process.on('SIGTERM', stopServer);
process.on('SIGINT', stopServer);

// Tratamento para erros não capturados
process.on('uncaughtException', (error) => {
  console.error('❌ Erro não capturado:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Promise rejeitada não tratada:', reason);
  console.error('Promise:', promise);
  process.exit(1);
});