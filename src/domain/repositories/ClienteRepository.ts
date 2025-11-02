import { Cliente } from '../entities/Cliente';
import { BaseRepository } from './BaseRepository';

export interface ClienteRepository extends BaseRepository<Cliente> {
  findByEmail(email: string): Promise<Cliente | null>;
  findByCpf(cpf: string): Promise<Cliente | null>;
  findByEmailExcludingId(email: string, excludeId: string): Promise<Cliente | null>;
  findByCpfExcludingId(cpf: string, excludeId: string): Promise<Cliente | null>;
}