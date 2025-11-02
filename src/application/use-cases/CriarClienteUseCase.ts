import { Cliente } from '../../domain/entities/Cliente';
import { ClienteRepository } from '../../domain/repositories/ClienteRepository';
import { MessageService } from '../../infrastructure/messaging/MessageService';

export interface CriarClienteInput {
  nome: string;
  email: string;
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

export interface CriarClienteOutput {
  success: boolean;
  cliente?: Cliente;
  error?: string;
}

export class CriarClienteUseCase {
  constructor(
    private clienteRepository: ClienteRepository,
    private messageService: MessageService
  ) {}

  async execute(input: CriarClienteInput): Promise<CriarClienteOutput> {
    try {
      // Verificar se email já existe
      const clienteExistentePorEmail = await this.clienteRepository.findByEmail(input.email);
      if (clienteExistentePorEmail) {
        return {
          success: false,
          error: 'Email já cadastrado'
        };
      }

      // Verificar se CPF já existe (se fornecido)
      if (input.cpf) {
        const clienteExistentePorCpf = await this.clienteRepository.findByCpf(input.cpf);
        if (clienteExistentePorCpf) {
          return {
            success: false,
            error: 'CPF já cadastrado'
          };
        }
      }

      // Criar novo cliente
      const novoCliente = Cliente.create({
        nome: input.nome,
        email: input.email,
        telefone: input.telefone,
        cpf: input.cpf,
        endereco: input.endereco
      });

      // Salvar no repositório
      const clienteCriado = await this.clienteRepository.create(novoCliente);

      // Publicar evento de cliente criado
      await this.messageService.publishClienteEvent({
        type: 'cliente.created',
        clienteId: clienteCriado.id,
        data: clienteCriado.toJSON(),
        timestamp: new Date()
      });

      return {
        success: true,
        cliente: clienteCriado
      };

    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      return {
        success: false,
        error: 'Erro interno do servidor'
      };
    }
  }
}