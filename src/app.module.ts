import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ConfigModule } from '@nestjs/config';
import { BarangModule } from './barang/barang.module.js';
import { BarangAiModule } from './ai/barang-ai.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    BarangModule,
    BarangAiModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
