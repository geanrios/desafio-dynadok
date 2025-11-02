import { Cliente } from '../../domain/entities/Cliente';
import { ClienteRepository } from '../../domain/repositories/ClienteRepository';

export interface BuscarClientePorIdOutput {
  success: boolean;
  cliente?: Cliente;
  error?: string;
}

export class BuscarClientePorIdUseCase {
  constructor(
    private clienteRepository: ClienteRepository
  ) {}

  async execute(id: string): Promise<BuscarClientePorIdOutput> {
    try {
      if (!id) {
        return {
          success: false,
          error: 'ID do cliente é obrigatório'
        };
      }

      const cliente = await this.clienteRepository.findById(id);
      
      if (!cliente) {
        return {
          success: false,
          error: 'Cliente não encontrado'
        };
      }

      return {
        success: true,
        cliente
      };

    } catch (error) {
      console.error('Erro ao buscar cliente:', error);
      return {
        success: false,
        error: 'Erro interno do servidor'
      };
    }
  }
}