import { Module } from '@nestjs/common';
import { BarangAiController } from './barang-ai.controller.js';
import { BarangAiService } from './barang-ai.service.js';

@Module({
  controllers: [BarangAiController],
  providers: [BarangAiService],
})
export class BarangAiModule {}