import { createClient, RedisClientType } from 'redis';

export class CacheService {
  private static instance: CacheService;
  private client: RedisClientType;
  private isConnected: boolean = false;

  private constructor() {
    this.client = createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379'
    });

    this.client.on('error', (err) => {
      console.error('❌ Erro no Redis:', err);
      this.isConnected = false;
    });

    this.client.on('connect', () => {
      console.log('✅ Conectado ao Redis');
      this.isConnected = true;
    });

    this.client.on('disconnect', () => {
      console.log('⚠️ Redis desconectado');
      this.isConnected = false;
    });
  }

  public static getInstance(): CacheService {
    if (!CacheService.instance) {
      CacheService.instance = new CacheService();
    }
    return CacheService.instance;
  }

  public async connect(): Promise<void> {
    try {
      if (!this.isConnected) {
        await this.client.connect();
      }
    } catch (error) {
      console.error('❌ Erro ao conectar ao Redis:', error);
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    try {
      if (this.isConnected) {
        await this.client.disconnect();
      }
    } catch (error) {
      console.error('❌ Erro ao desconectar do Redis:', error);
      throw error;
    }
  }

  public async set(key: string, value: any, ttlSeconds?: number): Promise<void> {
    try {
      if (!this.isConnected) {
        console.warn('⚠️ Redis não conectado, ignorando cache set');
        return;
      }

      const stringValue = JSON.stringify(value);
      
      if (ttlSeconds) {
        await this.client.setEx(key, ttlSeconds, stringValue);
      } else {
        await this.client.set(key, stringValue);
      }
    } catch (error) {
      console.error('❌ Erro ao salvar no cache:', error);
    }
  }

  public async get<T>(key: string): Promise<T | null> {
    try {
      if (!this.isConnected) {
        console.warn('⚠️ Redis não conectado, retornando null do cache');
        return null;
      }

      const value = await this.client.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('❌ Erro ao buscar no cache:', error);
      return null;
    }
  }

  public async del(key: string): Promise<void> {
    try {
      if (!this.isConnected) {
        console.warn('⚠️ Redis não conectado, ignorando cache delete');
        return;
      }

      await this.client.del(key);
    } catch (error) {
      console.error('❌ Erro ao deletar do cache:', error);
    }
  }

  public async delPattern(pattern: string): Promise<void> {
    try {
      if (!this.isConnected) {
        console.warn('⚠️ Redis não conectado, ignorando cache delete pattern');
        return;
      }

      const keys = await this.client.keys(pattern);
      if (keys.length > 0) {
        await this.client.del(keys);
      }
    } catch (error) {
      console.error('❌ Erro ao deletar padrão do cache:', error);
    }
  }

  public generateClienteKey(id: string): string {
    return `cliente:${id}`;
  }

  public generateClientesListKey(): string {
    return 'clientes:list';
  }
}