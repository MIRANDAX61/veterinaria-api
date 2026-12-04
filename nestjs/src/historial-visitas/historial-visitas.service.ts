
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateHistorialVisitaDto } from './dto/create-historial-visita.dto.js';
import { UpdateHistorialVisitaDto } from './dto/update-historial-visita.dto.js';

const relacionesHistorial = {
  mascota: {
    include: {
      propietario: {
        select: {
          id: true,
          nombre: true,
          telefono: true,
          correo: true,
        },
      },
    },
  },
  veterinario: {
    select: {
      id: true,
      nombre: true,
      telefono: true,
      correo: true,
      role: true,
    },
  },
  receta: {
    include: {
      medicamentos: {
        include: {
          medicamento: true,
        },
      },
    },
  },
};

@Injectable()
export class HistorialVisitasService {
  constructor(private readonly prisma: PrismaService) {}

  private convertirFecha(fecha: string): Date {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
      throw new BadRequestException(
        'La fecha debe tener el formato YYYY-MM-DD',
      );
    }

    const fechaDate = new Date(`${fecha}T00:00:00.000Z`);

    if (
      Number.isNaN(fechaDate.getTime()) ||
      fechaDate.toISOString().slice(0, 10) !== fecha
    ) {
      throw new BadRequestException('La fecha no es válida');
    }

    return fechaDate;
  }

  private async validarRelaciones(
    mascotaId: number,
    veterinarioId: number,
    recetaId?: number | null,
  ) {
    const [mascota, veterinario, receta] = await Promise.all([
      this.prisma.mascota.findUnique({
        where: { id: mascotaId },
        select: { id: true },
      }),

      this.prisma.veterinario.findUnique({
        where: { id: veterinarioId },
        select: { id: true },
      }),

      recetaId
        ? this.prisma.receta.findUnique({
            where: { id: recetaId },
            select: {
              id: true,
              mascota_id: true,
            },
          })
        : Promise.resolve(null),
    ]);

    if (!mascota) {
      throw new NotFoundException(
        `No existe la mascota con ID ${mascotaId}`,
      );
    }

    if (!veterinario) {
      throw new NotFoundException(
        `No existe el veterinario con ID ${veterinarioId}`,
      );
    }

    if (recetaId && !receta) {
      throw new NotFoundException(
        `No existe la receta con ID ${recetaId}`,
      );
    }

    if (receta && receta.mascota_id !== mascotaId) {
      throw new BadRequestException(
        'La receta seleccionada no pertenece a esta mascota',
      );
    }
  }

  async create(data: CreateHistorialVisitaDto) {
    await this.validarRelaciones(
      data.mascota_id,
      data.veterinario_id,
      data.receta_id,
    );

    return this.prisma.historial_visitas.create({
      data: {
        mascota_id: data.mascota_id,
        veterinario_id: data.veterinario_id,
        receta_id: data.receta_id ?? null,
        fecha: this.convertirFecha(data.fecha),
        motivo: data.motivo,
        diagnostico: data.diagnostico,
        tratamiento: data.tratamiento,
      },
      include: relacionesHistorial,
    });
  }

  findAll() {
    return this.prisma.historial_visitas.findMany({
      include: relacionesHistorial,
      orderBy: [
        { fecha: 'desc' },
        { id: 'desc' },
      ],
    });
  }

  async findOne(id: number) {
    const visita = await this.prisma.historial_visitas.findUnique({
      where: { id },
      include: relacionesHistorial,
    });

    if (!visita) {
      throw new NotFoundException(
        `No se encontró la visita con ID ${id}`,
      );
    }

    return visita;
  }

  async findByMascota(mascotaId: number) {
    const mascota = await this.prisma.mascota.findUnique({
      where: { id: mascotaId },
      select: { id: true },
    });

    if (!mascota) {
      throw new NotFoundException(
        `No existe la mascota con ID ${mascotaId}`,
      );
    }

    return this.prisma.historial_visitas.findMany({
      where: { mascota_id: mascotaId },
      include: relacionesHistorial,
      orderBy: [
        { fecha: 'desc' },
        { id: 'desc' },
      ],
    });
  }

  async update(id: number, data: UpdateHistorialVisitaDto) {
    const actual = await this.findOne(id);

    const mascotaId = data.mascota_id ?? actual.mascota_id;
    const veterinarioId = data.veterinario_id ?? actual.veterinario_id;
    const recetaId =
      data.receta_id !== undefined
        ? data.receta_id
        : actual.receta_id;

    await this.validarRelaciones(
      mascotaId,
      veterinarioId,
      recetaId,
    );

    const { fecha, ...otrosDatos } = data;

    return this.prisma.historial_visitas.update({
      where: { id },
      data: {
        ...otrosDatos,
        mascota_id: mascotaId,
        veterinario_id: veterinarioId,
        receta_id: recetaId,
        ...(fecha !== undefined && {
          fecha: this.convertirFecha(fecha),
        }),
      },
      include: relacionesHistorial,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.historial_visitas.delete({
      where: { id },
    });

    return {
      message: 'Visita eliminada exitosamente',
      id,
    };
  }
}
