import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Isso torna o PrismaService disponível em todo o app sem precisar importar o módulo toda hora
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
