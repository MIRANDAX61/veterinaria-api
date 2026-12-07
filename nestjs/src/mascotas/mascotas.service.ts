
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { UpdateMascotaDto } from './dto/update-mascota.dto.js';

@Injectable()
export class MascotasService {
  constructor(private readonly prisma: PrismaService) {}

  private convertirFecha(fecha: string): Date {
    const fechaDate = new Date(`${fecha}T00:00:00.000Z`);

    if (
      Number.isNaN(fechaDate.getTime()) ||
      fechaDate.toISOString().slice(0, 10) !== fecha
    ) {
      throw new BadRequestException(
        'La fecha de nacimiento no es válida',
      );
    }

    return fechaDate;
  }

  private async validarPropietario(id: number) {
    const propietario = await this.prisma.propietario.findUnique({
      where: { id },
    });

    if (!propietario) {
      throw new NotFoundException(
        `No existe el propietario con ID ${id}`,
      );
    }
  }

  async create(data: CreateMascotaDto) {
    await this.validarPropietario(data.propietario_id);

    return this.prisma.mascota.create({
      data: {
        ...data,
        fecha_nacimiento: this.convertirFecha(
          data.fecha_nacimiento,
        ),
      },
      include: {
        propietario: true,
      },
    });
  }

  findAll() {
    return this.prisma.mascota.findMany({
      include: {
        propietario: true,
      },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const mascota = await this.prisma.mascota.findUnique({
      where: { id },
      include: {
        propietario: true,
      },
    });

    if (!mascota) {
      throw new NotFoundException(
        `Mascota con ID ${id} no encontrada`,
      );
    }

    return mascota;
  }

  async update(id: number, data: UpdateMascotaDto) {
    await this.findOne(id);

    if (data.propietario_id !== undefined) {
      await this.validarPropietario(data.propietario_id);
    }

    const {
      fecha_nacimiento,
      ...otrosDatos
    } = data;

    return this.prisma.mascota.update({
      where: { id },
      data: {
        ...otrosDatos,
        ...(fecha_nacimiento !== undefined && {
          fecha_nacimiento: this.convertirFecha(fecha_nacimiento),
        }),
      },
      include: {
        propietario: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    const [recetas, visitas] = await Promise.all([
      this.prisma.receta.count({
        where: { mascota_id: id },
      }),
      this.prisma.historial_visitas.count({
        where: { mascota_id: id },
      }),
    ]);

    if (recetas > 0 || visitas > 0) {
      throw new ConflictException(
        'No se puede eliminar la mascota porque tiene recetas o visitas registradas',
      );
    }

    return this.prisma.mascota.delete({
      where: { id },
    });
  }
}
