import { Request, Response, NextFunction } from 'express';

// Função auxiliar para validar email
function validarEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Função auxiliar para validar CPF (formato básico)
function validarCPF(cpf: string): boolean {
  const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$|^\d{11}$/;
  return cpfRegex.test(cpf);
}

// Função auxiliar para validar CEP
function validarCEP(cep: string): boolean {
  const cepRegex = /^\d{5}-?\d{3}$/;
  return cepRegex.test(cep);
}

// Middleware para validar criação de cliente
export function validarCriarCliente(req: Request, res: Response, next: NextFunction): void {
  const { nome, email, telefone, cpf, endereco } = req.body;
  const erros: string[] = [];

  // Validar campos obrigatórios
  if (!nome || nome.trim().length === 0) {
    erros.push('Nome é obrigatório');
  } else if (nome.trim().length < 2) {
    erros.push('Nome deve ter pelo menos 2 caracteres');
  }

  if (!email || email.trim().length === 0) {
    erros.push('Email é obrigatório');
  } else if (!validarEmail(email)) {
    erros.push('Email deve ter um formato válido');
  }

  // Validar campos opcionais se fornecidos
  if (telefone && telefone.trim().length > 0) {
    const telefoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$|^\d{10,11}$/;
    if (!telefoneRegex.test(telefone)) {
      erros.push('Telefone deve ter um formato válido (ex: (11) 99999-9999)');
    }
  }

  if (cpf && cpf.trim().length > 0) {
    if (!validarCPF(cpf)) {
      erros.push('CPF deve ter um formato válido (ex: 000.000.000-00)');
    }
  }

  // Validar endereço se fornecido
  if (endereco) {
    if (!endereco.rua || endereco.rua.trim().length === 0) {
      erros.push('Rua é obrigatória quando endereço é fornecido');
    }
    if (!endereco.numero || endereco.numero.trim().length === 0) {
      erros.push('Número é obrigatório quando endereço é fornecido');
    }
    if (!endereco.bairro || endereco.bairro.trim().length === 0) {
      erros.push('Bairro é obrigatório quando endereço é fornecido');
    }
    if (!endereco.cidade || endereco.cidade.trim().length === 0) {
      erros.push('Cidade é obrigatória quando endereço é fornecido');
    }
    if (!endereco.estado || endereco.estado.trim().length === 0) {
      erros.push('Estado é obrigatório quando endereço é fornecido');
    }
    if (!endereco.cep || endereco.cep.trim().length === 0) {
      erros.push('CEP é obrigatório quando endereço é fornecido');
    } else if (!validarCEP(endereco.cep)) {
      erros.push('CEP deve ter um formato válido (ex: 00000-000)');
    }
  }

  if (erros.length > 0) {
    res.status(400).json({
      erro: 'Dados inválidos',
      mensagem: 'Verifique os dados fornecidos',
      erros: erros
    });
    return;
  }

  next();
}

// Middleware para validar atualização de cliente
export function validarAtualizarCliente(req: Request, res: Response, next: NextFunction): void {
  const { nome, email, telefone, cpf, endereco, ativo } = req.body;
  const erros: string[] = [];

  // Verificar se pelo menos um campo foi fornecido
  const campos = [nome, email, telefone, cpf, endereco, ativo];
  if (campos.every(campo => campo === undefined || campo === null)) {
    res.status(400).json({
      erro: 'Nenhum campo para atualizar',
      mensagem: 'Forneça pelo menos um campo para atualização'
    });
    return;
  }

  // Validar campos se fornecidos
  if (nome !== undefined) {
    if (!nome || nome.trim().length === 0) {
      erros.push('Nome não pode ser vazio');
    } else if (nome.trim().length < 2) {
      erros.push('Nome deve ter pelo menos 2 caracteres');
    }
  }

  if (email !== undefined) {
    if (!email || email.trim().length === 0) {
      erros.push('Email não pode ser vazio');
    } else if (!validarEmail(email)) {
      erros.push('Email deve ter um formato válido');
    }
  }

  if (telefone !== undefined && telefone.trim().length > 0) {
    const telefoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$|^\d{10,11}$/;
    if (!telefoneRegex.test(telefone)) {
      erros.push('Telefone deve ter um formato válido (ex: (11) 99999-9999)');
    }
  }

  if (cpf !== undefined && cpf.trim().length > 0) {
    if (!validarCPF(cpf)) {
      erros.push('CPF deve ter um formato válido (ex: 000.000.000-00)');
    }
  }

  if (ativo !== undefined && typeof ativo !== 'boolean') {
    erros.push('Ativo deve ser um valor booleano (true ou false)');
  }

  // Validar endereço se fornecido
  if (endereco !== undefined) {
    if (!endereco.rua || endereco.rua.trim().length === 0) {
      erros.push('Rua é obrigatória quando endereço é fornecido');
    }
    if (!endereco.numero || endereco.numero.trim().length === 0) {
      erros.push('Número é obrigatório quando endereço é fornecido');
    }
    if (!endereco.bairro || endereco.bairro.trim().length === 0) {
      erros.push('Bairro é obrigatório quando endereço é fornecido');
    }
    if (!endereco.cidade || endereco.cidade.trim().length === 0) {
      erros.push('Cidade é obrigatória quando endereço é fornecido');
    }
    if (!endereco.estado || endereco.estado.trim().length === 0) {
      erros.push('Estado é obrigatório quando endereço é fornecido');
    }
    if (!endereco.cep || endereco.cep.trim().length === 0) {
      erros.push('CEP é obrigatório quando endereço é fornecido');
    } else if (!validarCEP(endereco.cep)) {
      erros.push('CEP deve ter um formato válido (ex: 00000-000)');
    }
  }

  if (erros.length > 0) {
    res.status(400).json({
      erro: 'Dados inválidos',
      mensagem: 'Verifique os dados fornecidos',
      erros: erros
    });
    return;
  }

  next();
}