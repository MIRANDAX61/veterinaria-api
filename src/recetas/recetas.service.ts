import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateRecetaDto } from './dto/create-receta.dto.js';
import { UpdateRecetaDto } from './dto/update-receta.dto.js';

@Injectable()
export class RecetasService {
  constructor(private readonly prisma: PrismaService) {}

  private async validarMascota(id: number) {
    const mascota = await this.prisma.mascota.findUnique({ where: { id } });

    if (!mascota) {
      throw new NotFoundException(`No se encontró la mascota con ID ${id}`);
    }
  }

  private async validarMedicamento(id: number) {
    const medicamento = await this.prisma.medicamento.findUnique({
      where: { id },
    });

    if (!medicamento) {
      throw new NotFoundException(`No se encontró el medicamento con ID ${id}`);
    }
  }

  async create(data: CreateRecetaDto) {
    await this.validarMascota(data.mascota_id);
    await this.validarMedicamento(data.medicamento_id);

    return this.prisma.receta.create({
      data: {
        mascota_id: data.mascota_id,
        medicamento_id: data.medicamento_id,
      },
      include: {
        mascota: true,
        medicamento: true,
      },
    });
  }

  findAll() {
    return this.prisma.receta.findMany({
      include: {
        mascota: true,
        medicamento: true,
      },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const receta = await this.prisma.receta.findUnique({
      where: { id },
      include: {
        mascota: true,
        medicamento: true,
      },
    });

    if (!receta) {
      throw new NotFoundException(`No se encontró la receta con ID ${id}`);
    }

    return receta;
  }

  async update(id: number, data: UpdateRecetaDto) {
    await this.findOne(id);

    if (data.mascota_id !== undefined) {
      await this.validarMascota(data.mascota_id);
    }

    if (data.medicamento_id !== undefined) {
      await this.validarMedicamento(data.medicamento_id);
    }

    return this.prisma.receta.update({
      where: { id },
      data: {
        ...(data.mascota_id !== undefined && {
          mascota: { connect: { id: data.mascota_id } },
        }),
        ...(data.medicamento_id !== undefined && {
          medicamento: { connect: { id: data.medicamento_id } },
        }),
      },
      include: {
        mascota: true,
        medicamento: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    const historial = await this.prisma.historial_visitas.count({
      where: { receta_id: id },
    });

    if (historial > 0) {
      throw new ConflictException(
        'No se puede eliminar la receta porque está relacionada con un historial de visitas',
      );
    }

    return this.prisma.receta.delete({ where: { id } });
  }
}
