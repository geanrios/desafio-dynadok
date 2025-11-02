import { Request, Response } from 'express';
import { CriarClienteUseCase } from '../application/use-cases/CriarClienteUseCase';
import { BuscarClientePorIdComCacheUseCase } from '../application/use-cases/BuscarClientePorIdComCacheUseCase';
import { ListarClientesUseCase } from '../application/use-cases/ListarClientesUseCase';
import { AtualizarClienteUseCase } from '../application/use-cases/AtualizarClienteUseCase';
import { ExcluirClienteUseCase } from '../application/use-cases/ExcluirClienteUseCase';

export class ClienteController {
  constructor(
    private criarClienteUseCase: CriarClienteUseCase,
    private buscarClientePorIdUseCase: BuscarClientePorIdComCacheUseCase,
    private listarClientesUseCase: ListarClientesUseCase,
    private atualizarClienteUseCase: AtualizarClienteUseCase,
    private excluirClienteUseCase: ExcluirClienteUseCase
  ) {}

  // POST /clientes - Cadastrar um novo cliente
  async criarCliente(req: Request, res: Response): Promise<void> {
    try {
      const resultado = await this.criarClienteUseCase.execute(req.body);

      if (!resultado.success) {
        res.status(400).json({
          erro: resultado.error,
          mensagem: resultado.error
        });
        return;
      }

      res.status(201).json({
        sucesso: true,
        mensagem: 'Cliente criado com sucesso',
        cliente: resultado.cliente?.toJSON()
      });
    } catch (error) {
      console.error('Erro no controller ao criar cliente:', error);
      res.status(500).json({
        erro: 'Erro interno do servidor',
        mensagem: 'Ocorreu um erro ao criar o cliente'
      });
    }
  }

  // GET /clientes - Listar todos os clientes
  async listarClientes(req: Request, res: Response): Promise<void> {
    try {
      const resultado = await this.listarClientesUseCase.execute();

      if (!resultado.success) {
        res.status(500).json({
          erro: resultado.error,
          mensagem: resultado.error
        });
        return;
      }

      res.status(200).json({
        sucesso: true,
        total: resultado.clientes?.length || 0,
        clientes: resultado.clientes?.map(cliente => cliente.toJSON()) || []
      });
    } catch (error) {
      console.error('Erro no controller ao listar clientes:', error);
      res.status(500).json({
        erro: 'Erro interno do servidor',
        mensagem: 'Ocorreu um erro ao buscar os clientes'
      });
    }
  }

  // GET /clientes/:id - Consultar detalhes de um cliente por ID
  async buscarClientePorId(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const resultado = await this.buscarClientePorIdUseCase.execute(id);

      if (!resultado.success) {
        const statusCode = resultado.error === 'Cliente não encontrado' ? 404 : 500;
        res.status(statusCode).json({
          erro: resultado.error,
          mensagem: resultado.error
        });
        return;
      }

      res.status(200).json({
        sucesso: true,
        cliente: resultado.cliente?.toJSON(),
        fromCache: resultado.fromCache || false
      });
    } catch (error) {
      console.error('Erro no controller ao buscar cliente:', error);
      res.status(500).json({
        erro: 'Erro interno do servidor',
        mensagem: 'Ocorreu um erro ao buscar o cliente'
      });
    }
  }

  // PUT /clientes/:id - Atualizar dados de um cliente
  async atualizarCliente(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const dadosAtualizacao = { id, ...req.body };
      
      const resultado = await this.atualizarClienteUseCase.execute(dadosAtualizacao);

      if (!resultado.success) {
        const statusCode = resultado.error?.includes('não encontrado') ? 404 : 400;
        res.status(statusCode).json({
          erro: resultado.error,
          mensagem: resultado.error
        });
        return;
      }

      res.status(200).json({
        sucesso: true,
        mensagem: 'Cliente atualizado com sucesso',
        cliente: resultado.cliente?.toJSON()
      });
    } catch (error) {
      console.error('Erro no controller ao atualizar cliente:', error);
      res.status(500).json({
        erro: 'Erro interno do servidor',
        mensagem: 'Ocorreu um erro ao atualizar o cliente'
      });
    }
  }

  // DELETE /clientes/:id - Excluir (desativar) um cliente
  async excluirCliente(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const resultado = await this.excluirClienteUseCase.execute(id);

      if (!resultado.success) {
        const statusCode = resultado.error === 'Cliente não encontrado' ? 404 : 500;
        res.status(statusCode).json({
          erro: resultado.error,
          mensagem: resultado.error
        });
        return;
      }

      res.status(200).json({
        sucesso: true,
        mensagem: 'Cliente excluído com sucesso'
      });
    } catch (error) {
      console.error('Erro no controller ao excluir cliente:', error);
      res.status(500).json({
        erro: 'Erro interno do servidor',
        mensagem: 'Ocorreu um erro ao excluir o cliente'
      });
    }
  }
}