import { ClienteRepository } from '../../domain/repositories/ClienteRepository';
import { Cliente } from '../../domain/entities/Cliente';
import { ClienteModel } from '../database/models/ClienteModel';

export class MongoClienteRepository implements ClienteRepository {
  
  async create(entity: Cliente): Promise<Cliente> {
    const clienteDoc = new ClienteModel({
      id: entity.id,
      nome: entity.nome,
      email: entity.email,
      telefone: entity.telefone,
      cpf: entity.cpf,
      endereco: entity.endereco,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      isActive: entity.isActive
    });

    const savedDoc = await clienteDoc.save();
    return this.toDomainEntity(savedDoc);
  }

  async findById(id: string): Promise<Cliente | null> {
    const clienteDoc = await ClienteModel.findOne({ id, isActive: true });
    return clienteDoc ? this.toDomainEntity(clienteDoc) : null;
  }

  async findAll(): Promise<Cliente[]> {
    const clienteDocs = await ClienteModel.find({ isActive: true }).sort({ createdAt: -1 });
    return clienteDocs.map(doc => this.toDomainEntity(doc));
  }

  async update(id: string, updates: Partial<Cliente>): Promise<Cliente | null> {
    const updateData: any = {
      updatedAt: new Date()
    };

    if (updates.nome !== undefined) updateData.nome = updates.nome;
    if (updates.email !== undefined) updateData.email = updates.email;
    if (updates.telefone !== undefined) updateData.telefone = updates.telefone;
    if (updates.cpf !== undefined) updateData.cpf = updates.cpf;
    if (updates.endereco !== undefined) updateData.endereco = updates.endereco;

    const clienteDoc = await ClienteModel.findOneAndUpdate(
      { id, isActive: true },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    return clienteDoc ? this.toDomainEntity(clienteDoc) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await ClienteModel.findOneAndUpdate(
      { id, isActive: true },
      { $set: { isActive: false, updatedAt: new Date() } },
      { new: true }
    );

    return !!result;
  }

  async exists(id: string): Promise<boolean> {
    const count = await ClienteModel.countDocuments({ id, isActive: true });
    return count > 0;
  }

  async findByEmail(email: string): Promise<Cliente | null> {
    const clienteDoc = await ClienteModel.findOne({ 
      email: email.toLowerCase(), 
      isActive: true 
    });
    return clienteDoc ? this.toDomainEntity(clienteDoc) : null;
  }

  async findByCpf(cpf: string): Promise<Cliente | null> {
    if (!cpf) return null;
    
    const clienteDoc = await ClienteModel.findOne({ 
      cpf, 
      isActive: true 
    });
    return clienteDoc ? this.toDomainEntity(clienteDoc) : null;
  }

  async findByEmailExcludingId(email: string, excludeId: string): Promise<Cliente | null> {
    const clienteDoc = await ClienteModel.findOne({ 
      email: email.toLowerCase(), 
      id: { $ne: excludeId },
      isActive: true 
    });
    return clienteDoc ? this.toDomainEntity(clienteDoc) : null;
  }

  async findByCpfExcludingId(cpf: string, excludeId: string): Promise<Cliente | null> {
    if (!cpf) return null;
    
    const clienteDoc = await ClienteModel.findOne({ 
      cpf, 
      id: { $ne: excludeId },
      isActive: true 
    });
    return clienteDoc ? this.toDomainEntity(clienteDoc) : null;
  }

  private toDomainEntity(doc: any): Cliente {
    return Cliente.create({
      id: doc.id,
      nome: doc.nome,
      email: doc.email,
      telefone: doc.telefone,
      cpf: doc.cpf,
      endereco: doc.endereco,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      isActive: doc.isActive
    });
  }
}