import { v4 as uuidv4 } from 'uuid';
import { Cliente, CriarClienteDto, AtualizarClienteDto } from '../models/Cliente';

export class ClienteService {
  private clientes: Cliente[] = [];

  // Método para criar um novo cliente
  criarCliente(dadosCliente: CriarClienteDto): Cliente {
    const novoCliente: Cliente = {
      id: uuidv4(),
      ...dadosCliente,
      dataCadastro: new Date(),
      dataAtualizacao: new Date(),
      ativo: true
    };

    this.clientes.push(novoCliente);
    return novoCliente;
  }

  // Método para buscar todos os clientes
  listarClientes(): Cliente[] {
    return this.clientes.filter(cliente => cliente.ativo);
  }

  // Método para buscar cliente por ID
  buscarClientePorId(id: string): Cliente | undefined {
    return this.clientes.find(cliente => cliente.id === id && cliente.ativo);
  }

  // Método para atualizar um cliente
  atualizarCliente(id: string, dadosAtualizacao: AtualizarClienteDto): Cliente | null {
    const clienteIndex = this.clientes.findIndex(cliente => cliente.id === id && cliente.ativo);
    
    if (clienteIndex === -1) {
      return null;
    }

    const clienteAtualizado: Cliente = {
      ...this.clientes[clienteIndex],
      ...dadosAtualizacao,
      dataAtualizacao: new Date()
    };

    this.clientes[clienteIndex] = clienteAtualizado;
    return clienteAtualizado;
  }

  // Método para excluir (desativar) um cliente
  excluirCliente(id: string): boolean {
    const clienteIndex = this.clientes.findIndex(cliente => cliente.id === id && cliente.ativo);
    
    if (clienteIndex === -1) {
      return false;
    }

    this.clientes[clienteIndex].ativo = false;
    this.clientes[clienteIndex].dataAtualizacao = new Date();
    return true;
  }

  // Método para verificar se email já existe
  emailExiste(email: string, idExcluir?: string): boolean {
    return this.clientes.some(cliente => 
      cliente.email === email && 
      cliente.ativo && 
      cliente.id !== idExcluir
    );
  }

  // Método para verificar se CPF já existe
  cpfExiste(cpf: string, idExcluir?: string): boolean {
    return this.clientes.some(cliente => 
      cliente.cpf === cpf && 
      cliente.ativo && 
      cliente.id !== idExcluir
    );
  }
}

// Instância singleton do serviço
export const clienteService = new ClienteService();