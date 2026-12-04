import { Injectable, NotFoundException, BadRequestException, } from '@nestjs/common';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { UpdateMascotaDto } from './dto/update-mascota.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';


@Injectable()
export class MascotasService {
  constructor(private readonly prisma: PrismaService) { }

  private convertirFecha(fecha: string): Date {
    const fechaDate = new Date(`${fecha}T00:00:00.000Z`);

    if (
      Number.isNaN(fechaDate.getTime()) ||
      fechaDate.toISOString().slice(0, 10) !== fecha
    ) {
      throw new BadRequestException('La fecha de nacimiento no es válida');
    }

    return fechaDate;
  }
  create(createMascotaDto: CreateMascotaDto) {
    return this.prisma.mascota.create({
      data: {
        ...createMascotaDto,
        fecha_nacimiento: this.convertirFecha(
          createMascotaDto.fecha_nacimiento,
        ),
      },
    });
  }

  findAll() {
    return this.prisma.mascota.findMany({
      orderBy: { id: 'asc' }
    });
  }

  async findOne(id: number) {
    const mascota = await this.prisma.mascota.findUnique({
      where: { id },
    });

    if (!mascota) {
      throw new NotFoundException(
        `Mascota con ID ${id} no encontrada`,
      );
    }

    return mascota;
  }

  async update(id: number, updateMascotaDto: UpdateMascotaDto) {
    await this.findOne(id);

    const { fecha_nacimiento, ...otrosDatos } = updateMascotaDto;

    return this.prisma.mascota.update({
      where: { id },
      data: {
        ...otrosDatos,
        ...(fecha_nacimiento !== undefined && {
          fecha_nacimiento: this.convertirFecha(fecha_nacimiento),
        }),
      },
    });
  }
  remove(id: number) {
    return this.prisma.mascota.delete({
      where: { id }
    });
  }
}
