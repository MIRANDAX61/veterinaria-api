import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { UpdateMascotaDto } from './dto/update-mascota.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class MascotasService {
  constructor(private readonly prisma: PrismaService) { }

  create(createMascotaDto: CreateMascotaDto) {
    return this.prisma.mascota.create({
      data: createMascotaDto
    });
  }

  findAll() {
    return this.prisma.mascota.findMany({
      orderBy: { id: 'asc' }
    });
  }

  findOne(id: number) {
    const mascota = this.prisma.mascota.findUnique({
      where: { id }
    })
    if (!mascota)
      throw new NotFoundException(`Mascota con ID ${id} no encontrado`)
    return mascota;
  }

  update(id: number, updateMascotaDto: UpdateMascotaDto) {
    return this.prisma.mascota.update({
      where: { id },
      data: updateMascotaDto,
    });
  }

  remove(id: number) {
    return this.prisma.mascota.delete({
      where: { id }
    });
  }
}
