import mongoose, { Schema, Document } from 'mongoose';

export interface EnderecoDocument {
  rua: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
}

export interface ClienteDocument extends Document {
  id: string;
  nome: string;
  email: string;
  telefone?: string;
  cpf?: string;
  endereco?: EnderecoDocument;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

const EnderecoSchema = new Schema<EnderecoDocument>({
  rua: { type: String, required: true },
  numero: { type: String, required: true },
  complemento: { type: String },
  bairro: { type: String, required: true },
  cidade: { type: String, required: true },
  estado: { type: String, required: true },
  cep: { type: String, required: true }
}, { _id: false });

const ClienteSchema = new Schema<ClienteDocument>({
  id: { 
    type: String, 
    required: true, 
    unique: true 
  },
  nome: { 
    type: String, 
    required: true,
    trim: true,
    minlength: 2
  },
  email: { 
    type: String, 
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email inválido']
  },
  telefone: { 
    type: String,
    trim: true
  },
  cpf: { 
    type: String,
    trim: true,
    sparse: true,
    unique: true
  },
  endereco: {
    type: EnderecoSchema,
    required: false
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  },
  isActive: { 
    type: Boolean, 
    default: true 
  }
}, {
  timestamps: true,
  collection: 'clientes'
});

// Índices para melhor performance
ClienteSchema.index({ email: 1 });
ClienteSchema.index({ cpf: 1 }, { sparse: true });
ClienteSchema.index({ isActive: 1 });
ClienteSchema.index({ createdAt: -1 });

// Middleware para atualizar updatedAt antes de salvar
ClienteSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

export const ClienteModel = mongoose.model<ClienteDocument>('Cliente', ClienteSchema);