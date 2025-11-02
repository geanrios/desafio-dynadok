import { ClienteRepository } from '../../domain/repositories/ClienteRepository';

export interface ExcluirClienteOutput {
  success: boolean;
  error?: string;
}

export class ExcluirClienteUseCase {
  constructor(
    private clienteRepository: ClienteRepository
  ) {}

  async execute(id: string): Promise<ExcluirClienteOutput> {
    try {
      if (!id) {
        return {
          success: false,
          error: 'ID do cliente é obrigatório'
        };
      }

      // Verificar se cliente existe
      const existe = await this.clienteRepository.exists(id);
      if (!existe) {
        return {
          success: false,
          error: 'Cliente não encontrado'
        };
      }

      // Excluir cliente (soft delete)
      const excluido = await this.clienteRepository.delete(id);

      if (!excluido) {
        return {
          success: false,
          error: 'Não foi possível excluir o cliente'
        };
      }

      return {
        success: true
      };

    } catch (error) {
      console.error('Erro ao excluir cliente:', error);
      return {
        success: false,
        error: 'Erro interno do servidor'
      };
    }
  }
}