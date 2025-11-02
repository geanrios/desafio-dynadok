import { Cliente } from '../../domain/entities/Cliente';
import { ClienteRepository } from '../../domain/repositories/ClienteRepository';
import { CacheService } from '../../infrastructure/cache/CacheService';

export interface BuscarClientePorIdComCacheOutput {
  success: boolean;
  cliente?: Cliente;
  error?: string;
  fromCache?: boolean;
}

export class BuscarClientePorIdComCacheUseCase {
  constructor(
    private clienteRepository: ClienteRepository,
    private cacheService: CacheService
  ) {}

  async execute(id: string): Promise<BuscarClientePorIdComCacheOutput> {
    try {
      if (!id) {
        return {
          success: false,
          error: 'ID do cliente é obrigatório'
        };
      }

      // Tentar buscar no cache primeiro
      const cacheKey = this.cacheService.generateClienteKey(id);
      const clienteCache = await this.cacheService.get<any>(cacheKey);
      
      if (clienteCache) {
        console.log(`📦 Cliente ${id} encontrado no cache`);
        const cliente = Cliente.create(clienteCache);
        return {
          success: true,
          cliente,
          fromCache: true
        };
      }

      // Se não estiver no cache, buscar no banco
      const cliente = await this.clienteRepository.findById(id);
      
      if (!cliente) {
        return {
          success: false,
          error: 'Cliente não encontrado'
        };
      }

      // Salvar no cache por 5 minutos (300 segundos)
      await this.cacheService.set(cacheKey, cliente.toJSON(), 300);
      console.log(`💾 Cliente ${id} salvo no cache`);

      return {
        success: true,
        cliente,
        fromCache: false
      };

    } catch (error) {
      console.error('Erro ao buscar cliente com cache:', error);
      return {
        success: false,
        error: 'Erro interno do servidor'
      };
    }
  }
}