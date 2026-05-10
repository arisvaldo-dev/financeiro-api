/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import 'dotenv/config';
import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL as string,
    });
    // Definimos os níveis de log.
    // Em produção, você pode querer remover o 'query' para economizar IO de log.
    super({
      adapter,
      log: [
        { emit: 'event', level: 'query' },
        { emit: 'stdout', level: 'info' },
        { emit: 'stdout', level: 'warn' },
        { emit: 'stdout', level: 'error' },
      ],
    });

    // Escuta o evento de query configurado acima
    // O cast (this as any) contorna o erro de tipagem "never" do TypeScript
    (this as any).$on(
      'query',
      (e: { query: string; duration: number; params: string }) => {
        if (process.env.NODE_ENV !== 'production') {
          this.logger.debug(`Query: ${e.query}`);
          this.logger.debug(`Params: ${e.params}`);
          this.logger.verbose(`Duration: ${e.duration}ms`);
        }
      },
    );
  }

  async onModuleInit() {
    try {
      await this.$connect();
      this.logger.log('Conexão com o PostgreSQL estabelecida com sucesso.');
    } catch (error) {
      this.logger.error('Erro ao conectar ao banco de dados', error);
    }
  }

  async onModuleDestroy() {
    // Garante que a pool de conexões seja liberada ao desligar o servidor
    await this.$disconnect();
    this.logger.log('Conexão com o PostgreSQL encerrada.');
  }
}
