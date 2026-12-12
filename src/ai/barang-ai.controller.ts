import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { BarangAiService } from './barang-ai.service.js';
import { ParseBarangDto } from './dto/parse-barang.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class BarangAiController {
  constructor(private readonly barangAiService: BarangAiService) {}

  @Post('parse-barang')
  async parseBarang(@Body() dto: ParseBarangDto) {
    return this.barangAiService.parseBarang(dto.text);
  }
}
