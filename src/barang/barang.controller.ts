import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';

import { BarangService } from './barang.service.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Controller('barang')
@UseGuards(JwtAuthGuard)
export class BarangController {
  constructor(private barangService: BarangService) {}

  // Menampilkan semua barang
  @Get()
  findAll() {
    return this.barangService.findAll();
  }

  // Menampilkan barang berdasarkan ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.barangService.findOne(id);
  }

  // Menambahkan barang
  @Post()
  create(
    @Body()
    data: {
      nama: string;
      kategori: string;
      stok: number;
      harga: number;
    },
  ) {
    return this.barangService.create(data);
  }

  // Mengubah barang
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    data: {
      nama?: string;
      kategori?: string;
      stok?: number;
      harga?: number;
    },
  ) {
    return this.barangService.update(id, data);
  }

  // Menghapus barang
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.barangService.remove(id);
  }
}
