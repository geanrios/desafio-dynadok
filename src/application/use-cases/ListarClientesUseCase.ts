import { Cliente } from '../../domain/entities/Cliente';
import { ClienteRepository } from '../../domain/repositories/ClienteRepository';

export interface ListarClientesOutput {
  success: boolean;
  clientes?: Cliente[];
  error?: string;
}

export class ListarClientesUseCase {
  constructor(
    private clienteRepository: ClienteRepository
  ) {}

  async execute(): Promise<ListarClientesOutput> {
    try {
      const clientes = await this.clienteRepository.findAll();

      return {
        success: true,
        clientes
      };

    } catch (error) {
      console.error('Erro ao listar clientes:', error);
      return {
        success: false,
        error: 'Erro interno do servidor'
      };
    }
  }
}