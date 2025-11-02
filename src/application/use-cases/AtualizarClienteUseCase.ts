import { Cliente } from '../../domain/entities/Cliente';
import { ClienteRepository } from '../../domain/repositories/ClienteRepository';

export interface AtualizarClienteInput {
  id: string;
  nome?: string;
  email?: string;
  telefone?: string;
  cpf?: string;
  endereco?: {
    rua: string;
    numero: string;
    complemento?: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
  };
}

export interface AtualizarClienteOutput {
  success: boolean;
  cliente?: Cliente;
  error?: string;
}

export class AtualizarClienteUseCase {
  constructor(
    private clienteRepository: ClienteRepository
  ) {}

  async execute(input: AtualizarClienteInput): Promise<AtualizarClienteOutput> {
    try {
      if (!input.id) {
        return {
          success: false,
          error: 'ID do cliente é obrigatório'
        };
      }

      // Verificar se cliente existe
      const clienteExistente = await this.clienteRepository.findById(input.id);
      if (!clienteExistente) {
        return {
          success: false,
          error: 'Cliente não encontrado'
        };
      }

      // Verificar se email já está em uso por outro cliente
      if (input.email) {
        const clienteComEmail = await this.clienteRepository.findByEmailExcludingId(input.email, input.id);
        if (clienteComEmail) {
          return {
            success: false,
            error: 'Email já cadastrado para outro cliente'
          };
        }
      }

      // Verificar se CPF já está em uso por outro cliente
      if (input.cpf) {
        const clienteComCpf = await this.clienteRepository.findByCpfExcludingId(input.cpf, input.id);
        if (clienteComCpf) {
          return {
            success: false,
            error: 'CPF já cadastrado para outro cliente'
          };
        }
      }

      // Criar objeto com apenas os campos que devem ser atualizados
      const dadosAtualizacao: Partial<Cliente> = {};
      if (input.nome !== undefined) dadosAtualizacao.nome = input.nome;
      if (input.email !== undefined) dadosAtualizacao.email = input.email;
      if (input.telefone !== undefined) dadosAtualizacao.telefone = input.telefone;
      if (input.cpf !== undefined) dadosAtualizacao.cpf = input.cpf;
      if (input.endereco !== undefined) dadosAtualizacao.endereco = input.endereco;

      // Atualizar cliente
      const clienteAtualizado = await this.clienteRepository.update(input.id, dadosAtualizacao);

      if (!clienteAtualizado) {
        return {
          success: false,
          error: 'Não foi possível atualizar o cliente'
        };
      }

      return {
        success: true,
        cliente: clienteAtualizado
      };

    } catch (error) {
      console.error('Erro ao atualizar cliente:', error);
      return {
        success: false,
        error: 'Erro interno do servidor'
      };
    }
  }
}