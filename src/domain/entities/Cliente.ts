import { BaseEntity } from './BaseEntity';

export interface Endereco {
  rua: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
}

export interface ClienteProps {
  id?: string;
  nome: string;
  email: string;
  telefone?: string;
  cpf?: string;
  endereco?: Endereco;
  createdAt?: Date;
  updatedAt?: Date;
  isActive?: boolean;
}

export class Cliente extends BaseEntity {
  public nome: string;
  public email: string;
  public telefone?: string;
  public cpf?: string;
  public endereco?: Endereco;

  constructor(props: ClienteProps) {
    super(props);

    this.nome = props.nome;
    this.email = props.email;
    this.telefone = props.telefone;
    this.cpf = props.cpf;
    this.endereco = props.endereco;
  }

  public updateNome(nome: string): void {
    this.nome = nome;
    this.touch();
  }

  public updateEmail(email: string): void {
    this.email = email;
    this.touch();
  }

  public updateTelefone(telefone?: string): void {
    this.telefone = telefone;
    this.touch();
  }

  public updateCpf(cpf?: string): void {
    this.cpf = cpf;
    this.touch();
  }

  public updateEndereco(endereco?: Endereco): void {
    this.endereco = endereco;
    this.touch();
  }

  public update(props: Partial<ClienteProps>): void {
    if (props.nome !== undefined) this.updateNome(props.nome);
    if (props.email !== undefined) this.updateEmail(props.email);
    if (props.telefone !== undefined) this.updateTelefone(props.telefone);
    if (props.cpf !== undefined) this.updateCpf(props.cpf);
    if (props.endereco !== undefined) this.updateEndereco(props.endereco);
  }

  public static create(props: ClienteProps): Cliente {
    return new Cliente(props);
  }

  public toJSON(): any {
    return {
      ...super.toJSON(),
      nome: this.nome,
      email: this.email,
      telefone: this.telefone,
      cpf: this.cpf,
      endereco: this.endereco,
    };
  }
}