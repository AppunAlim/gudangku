import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class BarangService {
  constructor(private prisma: PrismaService) {}

  // Menampilkan semua barang
  async findAll() {
    return this.prisma.barang.findMany({
      orderBy: {
        id: 'desc',
      },
    });
  }

  // Menampilkan barang berdasarkan ID
  async findOne(id: number) {
    const barang = await this.prisma.barang.findUnique({
      where: { id },
    });

    if (!barang) {
      throw new NotFoundException('Barang tidak ditemukan');
    }

    return barang;
  }

  // Menambahkan barang
  async create(data: {
    nama: string;
    kategori: string;
    stok: number;
    harga: number;
  }) {
    return this.prisma.barang.create({
      data,
    });
  }

  // Mengubah data barang
  async update(
    id: number,
    data: {
      nama?: string;
      kategori?: string;
      stok?: number;
      harga?: number;
    },
  ) {
    await this.findOne(id);

    return this.prisma.barang.update({
      where: { id },
      data,
    });
  }

  // Menghapus barang
  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.barang.delete({
      where: { id },
    });
  }
}