import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { UpdateMascotaDto } from './dto/update-mascota.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class MascotasService {
  constructor(private readonly prisma: PrismaService) {}

  create(createMascotaDto: CreateMascotaDto) {
    return this.prisma.mascota.create({
      data: {
        ...createMascotaDto,
        fecha_nacimiento: new Date(createMascotaDto.fecha_nacimiento),
      },
      include: { propietario: true },
    });
  }

  findAll(propietarioId?: number) {
    return this.prisma.mascota.findMany({
      where: propietarioId ? { propietario_id: propietarioId } : undefined,
      orderBy: { id: 'asc' },
      include: { propietario: true },
    });
  }

  async findOne(id: number) {
    const mascota = await this.prisma.mascota.findUnique({
      where: { id },
      include: { propietario: true },
    });
    if (!mascota) {
      throw new NotFoundException(`Mascota con ID ${id} no encontrada`);
    }
    return mascota;
  }

  update(id: number, updateMascotaDto: UpdateMascotaDto) {
    return this.prisma.mascota.update({
      where: { id },
      data: {
        ...updateMascotaDto,
        ...(updateMascotaDto.fecha_nacimiento && {
          fecha_nacimiento: new Date(updateMascotaDto.fecha_nacimiento),
        }),
      },
      include: { propietario: true },
    });
  }

  remove(id: number) {
    return this.prisma.mascota.delete({
      where: { id },
    });
  }
}
