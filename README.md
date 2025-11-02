# API de Clientes - Desafio DynaDok

Esta é uma API REST desenvolvida em Node.js com TypeScript e Express para gerenciamento de clientes.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Express** - Framework web para Node.js
- **UUID** - Geração de IDs únicos
- **Cors** - Middleware para CORS
- **Helmet** - Middleware de segurança

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd desafio-dynadok
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto:

**Desenvolvimento:**
```bash
npm run dev
```

**Produção:**
```bash
npm run build
npm start
```

## 🌐 API Endpoints

A API estará disponível em `http://localhost:3000`

### Endpoints Disponíveis:

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/health` | Status da API |
| `GET` | `/api/clientes` | Listar todos os clientes |
| `GET` | `/api/clientes/:id` | Buscar cliente por ID |
| `POST` | `/api/clientes` | Criar novo cliente |
| `PUT` | `/api/clientes/:id` | Atualizar cliente |
| `DELETE` | `/api/clientes/:id` | Excluir cliente |

## 📝 Estrutura dos Dados

### Cliente
```json
{
  "id": "string (UUID)",
  "nome": "string (obrigatório)",
  "email": "string (obrigatório)",
  "telefone": "string (opcional)",
  "cpf": "string (opcional)",
  "endereco": {
    "rua": "string",
    "numero": "string", 
    "complemento": "string (opcional)",
    "bairro": "string",
    "cidade": "string",
    "estado": "string",
    "cep": "string"
  },
  "dataCadastro": "Date",
  "dataAtualizacao": "Date",
  "ativo": "boolean"
}
```

## 📋 Exemplos de Uso

### Criar Cliente
```bash
POST /api/clientes
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@email.com",
  "telefone": "(11) 99999-9999",
  "cpf": "000.000.000-00",
  "endereco": {
    "rua": "Rua das Flores",
    "numero": "123",
    "bairro": "Centro",
    "cidade": "São Paulo",
    "estado": "SP",
    "cep": "00000-000"
  }
}
```

### Atualizar Cliente
```bash
PUT /api/clientes/:id
Content-Type: application/json

{
  "nome": "João Silva Santos",
  "telefone": "(11) 88888-8888"
}
```

### Buscar Cliente
```bash
GET /api/clientes/123e4567-e89b-12d3-a456-426614174000
```

### Listar Clientes
```bash
GET /api/clientes
```

### Excluir Cliente
```bash
DELETE /api/clientes/123e4567-e89b-12d3-a456-426614174000
```

## ⚠️ Validações

- **Nome**: Obrigatório, mínimo 2 caracteres
- **Email**: Obrigatório, formato válido
- **Telefone**: Formato (XX) XXXXX-XXXX ou somente números
- **CPF**: Formato XXX.XXX.XXX-XX ou somente números
- **CEP**: Formato XXXXX-XXX ou somente números
- **Endereço**: Quando fornecido, todos os campos são obrigatórios exceto complemento

## 🗂️ Estrutura do Projeto

```
src/
├── controllers/     # Controladores da aplicação
├── middlewares/     # Middlewares personalizados
├── models/          # Interfaces e tipos TypeScript
├── routes/          # Definição das rotas
├── services/        # Lógica de negócio
├── app.ts          # Configuração do Express
└── server.ts       # Inicialização do servidor
```

## 🛠️ Scripts Disponíveis

- `npm run dev` - Executa em modo desenvolvimento com hot reload
- `npm run build` - Compila o TypeScript para JavaScript
- `npm start` - Executa a versão compilada
- `npm run build:watch` - Compila em modo watch

## 📊 Respostas da API

### Sucesso
```json
{
  "sucesso": true,
  "mensagem": "Operação realizada com sucesso",
  "cliente": { ... }
}
```

### Erro
```json
{
  "erro": "Tipo do erro",
  "mensagem": "Descrição do erro",
  "erros": ["Lista de erros específicos"]
}
```

## 🔒 Segurança

A API implementa:
- **Helmet**: Proteções de segurança HTTP
- **CORS**: Controle de acesso cross-origin
- **Validação**: Validação rigorosa de entrada de dados
- **Sanitização**: Limpeza de dados de entrada

## 📈 Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

---

**Desenvolvido por Gean** 🚀