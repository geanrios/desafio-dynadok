import { Router } from 'express';
import { DIContainer } from '../infrastructure/di/DIContainer';
import { validarCriarCliente, validarAtualizarCliente } from '../middlewares/validacaoCliente';

const router = Router();
const diContainer = DIContainer.getInstance();
const clienteController = diContainer.clienteController;

// POST /clientes - Cadastrar um novo cliente
router.post('/', validarCriarCliente, clienteController.criarCliente.bind(clienteController));

// GET /clientes - Listar todos os clientes
router.get('/', clienteController.listarClientes.bind(clienteController));

// GET /clientes/:id - Consultar detalhes de um cliente por ID
router.get('/:id', clienteController.buscarClientePorId.bind(clienteController));

// PUT /clientes/:id - Atualizar dados de um cliente
router.put('/:id', validarAtualizarCliente, clienteController.atualizarCliente.bind(clienteController));

// DELETE /clientes/:id - Excluir (desativar) um cliente
router.delete('/:id', clienteController.excluirCliente.bind(clienteController));

export { router as clienteRoutes };