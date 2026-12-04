
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateHistorialVisitaDto } from './dto/create-historial-visita.dto.js';

@Injectable()
export class HistorialVisitasService {
  constructor(private readonly prisma: PrismaService) {}

  private async validarMascota(id: number) {
    const mascota = await this.prisma.mascota.findUnique({
      where: { id },
    });

    if (!mascota) {
      throw new NotFoundException(
        `No se encontró la mascota con ID ${id}`,
      );
    }
  }

  private async validarVeterinario(id: number) {
    const veterinario = await this.prisma.veterinario.findUnique({
      where: { id },
    });

    if (!veterinario) {
      throw new NotFoundException(
        `No se encontró el veterinario con ID ${id}`,
      );
    }
  }

  private async validarReceta(recetaId: number, mascotaId: number) {
    const receta = await this.prisma.receta.findUnique({
      where: { id: recetaId },
    });

    if (!receta) {
      throw new NotFoundException(
        `No se encontró la receta con ID ${recetaId}`,
      );
    }

    if (receta.mascota_id !== mascotaId) {
      throw new ConflictException(
        'La receta no pertenece a la mascota indicada',
      );
    }
  }

  async create(data: CreateHistorialVisitaDto) {
    await this.validarMascota(data.mascota_id);
    await this.validarVeterinario(data.veterinario_id);

    if (data.receta_id !== undefined) {
      await this.validarReceta(
        data.receta_id,
        data.mascota_id,
      );
    }

    return this.prisma.historial_visitas.create({
      data: {
        mascota_id: data.mascota_id,
        veterinario_id: data.veterinario_id,
        receta_id: data.receta_id ?? null,
        fecha: new Date(data.fecha),
        motivo: data.motivo,
        diagnostico: data.diagnostico,
        tratamiento: data.tratamiento,
      },
      include: {
        mascota: true,
        veterinario: true,
        receta: true,
      },
    });
  }

  findAll() {
    return this.prisma.historial_visitas.findMany({
      include: {
        mascota: true,
        veterinario: true,
        receta: true,
      },
      orderBy: {
        fecha: 'desc',
      },
    });
  }

  async findByMascota(mascotaId: number) {
    await this.validarMascota(mascotaId);

    const historial = await this.prisma.historial_visitas.findMany({
      where: {
        mascota_id: mascotaId,
      },
      include: {
        mascota: true,
        veterinario: true,
        receta: true,
      },
      orderBy: {
        fecha: 'desc',
      },
    });

    if (historial.length === 0) {
      throw new NotFoundException(
        'No se encontraron visitas registradas para esta mascota',
      );
    }

    return historial;
  }
}
