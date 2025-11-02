// Dependency Injection Container
import { MongoClienteRepository } from '../repositories/MongoClienteRepository';
import { CacheService } from '../cache/CacheService';
import { MessageService } from '../messaging/MessageService';

// Use Cases
import { CriarClienteUseCase } from '../../application/use-cases/CriarClienteUseCase';
import { BuscarClientePorIdComCacheUseCase } from '../../application/use-cases/BuscarClientePorIdComCacheUseCase';
import { ListarClientesUseCase } from '../../application/use-cases/ListarClientesUseCase';
import { AtualizarClienteUseCase } from '../../application/use-cases/AtualizarClienteUseCase';
import { ExcluirClienteUseCase } from '../../application/use-cases/ExcluirClienteUseCase';

// Controllers
import { ClienteController } from '../../controllers/ClienteController';

export class DIContainer {
  private static instance: DIContainer;
  
  // Repositories
  private _clienteRepository: MongoClienteRepository;
  
  // Services
  private _cacheService: CacheService;
  private _messageService: MessageService;
  
  // Use Cases
  private _criarClienteUseCase: CriarClienteUseCase;
  private _buscarClientePorIdUseCase: BuscarClientePorIdComCacheUseCase;
  private _listarClientesUseCase: ListarClientesUseCase;
  private _atualizarClienteUseCase: AtualizarClienteUseCase;
  private _excluirClienteUseCase: ExcluirClienteUseCase;
  
  // Controllers
  private _clienteController: ClienteController;

  private constructor() {
    this.initializeServices();
    this.initializeRepositories();
    this.initializeUseCases();
    this.initializeControllers();
  }

  public static getInstance(): DIContainer {
    if (!DIContainer.instance) {
      DIContainer.instance = new DIContainer();
    }
    return DIContainer.instance;
  }

  private initializeServices(): void {
    this._cacheService = CacheService.getInstance();
    this._messageService = MessageService.getInstance();
  }

  private initializeRepositories(): void {
    this._clienteRepository = new MongoClienteRepository();
  }

  private initializeUseCases(): void {
    this._criarClienteUseCase = new CriarClienteUseCase(
      this._clienteRepository,
      this._messageService
    );

    this._buscarClientePorIdUseCase = new BuscarClientePorIdComCacheUseCase(
      this._clienteRepository,
      this._cacheService
    );

    this._listarClientesUseCase = new ListarClientesUseCase(
      this._clienteRepository
    );

    this._atualizarClienteUseCase = new AtualizarClienteUseCase(
      this._clienteRepository
    );

    this._excluirClienteUseCase = new ExcluirClienteUseCase(
      this._clienteRepository
    );
  }

  private initializeControllers(): void {
    this._clienteController = new ClienteController(
      this._criarClienteUseCase,
      this._buscarClientePorIdUseCase,
      this._listarClientesUseCase,
      this._atualizarClienteUseCase,
      this._excluirClienteUseCase
    );
  }

  // Getters para acessar as instâncias
  public get clienteRepository(): MongoClienteRepository {
    return this._clienteRepository;
  }

  public get cacheService(): CacheService {
    return this._cacheService;
  }

  public get messageService(): MessageService {
    return this._messageService;
  }

  public get clienteController(): ClienteController {
    return this._clienteController;
  }

  // Método para inicializar conexões externas
  public async initialize(): Promise<void> {
    try {
      console.log('🔧 Inicializando serviços...');
      
      await this._cacheService.connect();
      await this._messageService.connect();
      await this._messageService.startConsumer();
      
      console.log('✅ Todos os serviços inicializados com sucesso');
    } catch (error) {
      console.error('❌ Erro ao inicializar serviços:', error);
      throw error;
    }
  }

  // Método para encerrar conexões
  public async shutdown(): Promise<void> {
    try {
      console.log('🔧 Encerrando serviços...');
      
      await this._cacheService.disconnect();
      await this._messageService.disconnect();
      
      console.log('✅ Todos os serviços encerrados com sucesso');
    } catch (error) {
      console.error('❌ Erro ao encerrar serviços:', error);
      throw error;
    }
  }
}