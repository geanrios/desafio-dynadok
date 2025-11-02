import * as amqp from 'amqplib';

export interface ClienteEvent {
  type: 'cliente.created' | 'cliente.updated' | 'cliente.deleted';
  clienteId: string;
  data?: any;
  timestamp: Date;
}

export class MessageService {
  private static instance: MessageService;
  private connection: any = null;
  private channel: amqp.Channel | null = null;
  private readonly exchangeName = 'cliente.events';
  private isConnected = false;

  private constructor() {}

  public static getInstance(): MessageService {
    if (!MessageService.instance) {
      MessageService.instance = new MessageService();
    }
    return MessageService.instance;
  }

  public async connect(): Promise<void> {
    try {
      const rabbitUrl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
      
      this.connection = await amqp.connect(rabbitUrl);
      this.channel = await this.connection.createChannel();

      // Criar exchange para eventos de cliente
      await this.channel.assertExchange(this.exchangeName, 'topic', { durable: true });

      console.log('✅ Conectado ao RabbitMQ');
      this.isConnected = true;

      // Configurar handlers de erro e close
      this.connection.on('error', (error: any) => {
        console.error('❌ Erro na conexão RabbitMQ:', error);
        this.isConnected = false;
      });

      this.connection.on('close', () => {
        console.log('⚠️ Conexão RabbitMQ fechada');
        this.isConnected = false;
      });

    } catch (error) {
      console.error('❌ Erro ao conectar ao RabbitMQ:', error);
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    try {
      if (this.channel) {
        await this.channel.close();
      }
      if (this.connection) {
        await this.connection.close();
      }
      this.isConnected = false;
      console.log('✅ Desconectado do RabbitMQ');
    } catch (error) {
      console.error('❌ Erro ao desconectar do RabbitMQ:', error);
    }
  }

  public async publishClienteEvent(event: ClienteEvent): Promise<void> {
    try {
      if (!this.isConnected || !this.channel) {
        console.warn('⚠️ RabbitMQ não conectado, evento ignorado:', event.type);
        return;
      }

      const routingKey = event.type;
      const message = Buffer.from(JSON.stringify({
        ...event,
        timestamp: new Date()
      }));

      const published = this.channel.publish(
        this.exchangeName,
        routingKey,
        message,
        {
          persistent: true,
          messageId: `${event.clienteId}-${Date.now()}`,
          timestamp: Date.now()
        }
      );

      if (published) {
        console.log(`📤 Evento publicado: ${event.type} para cliente ${event.clienteId}`);
      } else {
        console.warn(`⚠️ Falha ao publicar evento: ${event.type}`);
      }

    } catch (error) {
      console.error('❌ Erro ao publicar evento:', error);
    }
  }

  public async startConsumer(): Promise<void> {
    try {
      if (!this.isConnected || !this.channel) {
        console.warn('⚠️ RabbitMQ não conectado, consumer não iniciado');
        return;
      }

      // Criar fila para consumir eventos
      const queueName = 'cliente.events.processor';
      await this.channel.assertQueue(queueName, { durable: true });

      // Bind queue aos eventos de cliente
      await this.channel.bindQueue(queueName, this.exchangeName, 'cliente.*');

      // Configurar consumer
      await this.channel.consume(queueName, async (msg: amqp.ConsumeMessage | null) => {
        if (msg) {
          try {
            const event: ClienteEvent = JSON.parse(msg.content.toString());
            await this.processClienteEvent(event);
            this.channel!.ack(msg);
          } catch (error) {
            console.error('❌ Erro ao processar mensagem:', error);
            this.channel!.nack(msg, false, false); // Rejeita sem requeue
          }
        }
      }, {
        noAck: false
      });

      console.log('🎧 Consumer de eventos iniciado');

    } catch (error) {
      console.error('❌ Erro ao iniciar consumer:', error);
    }
  }

  private async processClienteEvent(event: ClienteEvent): Promise<void> {
    console.log(`📥 Processando evento: ${event.type} para cliente ${event.clienteId}`);
    
    try {
      switch (event.type) {
        case 'cliente.created':
          await this.handleClienteCreated(event);
          break;
        case 'cliente.updated':
          await this.handleClienteUpdated(event);
          break;
        case 'cliente.deleted':
          await this.handleClienteDeleted(event);
          break;
        default:
          console.warn(`⚠️ Tipo de evento desconhecido: ${event.type}`);
      }
    } catch (error) {
      console.error(`❌ Erro ao processar evento ${event.type}:`, error);
      throw error;
    }
  }

  private async handleClienteCreated(event: ClienteEvent): Promise<void> {
    // Aqui você pode implementar lógicas específicas para quando um cliente é criado
    // Por exemplo: enviar email de boas-vindas, criar registro em sistema externo, etc.
    console.log(`✅ Cliente ${event.clienteId} criado com sucesso`);
    
    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 100));
    
    console.log(`📧 Email de boas-vindas enviado para cliente ${event.clienteId}`);
  }

  private async handleClienteUpdated(event: ClienteEvent): Promise<void> {
    // Aqui você pode implementar lógicas específicas para quando um cliente é atualizado
    // Por exemplo: sincronizar com sistema CRM, notificar mudanças, etc.
    console.log(`✅ Cliente ${event.clienteId} atualizado com sucesso`);
    
    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 100));
    
    console.log(`🔄 Dados do cliente ${event.clienteId} sincronizados com CRM`);
  }

  private async handleClienteDeleted(event: ClienteEvent): Promise<void> {
    // Aqui você pode implementar lógicas específicas para quando um cliente é excluído
    // Por exemplo: arquivar dados, limpar caches relacionados, etc.
    console.log(`✅ Cliente ${event.clienteId} excluído com sucesso`);
    
    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 100));
    
    console.log(`🗑️ Dados relacionados ao cliente ${event.clienteId} arquivados`);
  }
}