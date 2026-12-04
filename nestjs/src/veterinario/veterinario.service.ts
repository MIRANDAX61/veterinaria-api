
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import bcrypt from 'bcryptjs';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateVeterinarioDto } from './dto/create-veterinario.dto.js';
import { UpdateVeterinarioDto } from './dto/update-veterinario.dto.js';

const datosPublicos = {
  id: true,
  nombre: true,
  telefono: true,
  correo: true,
  role: true,
} as const;

@Injectable()
export class VeterinarioService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateVeterinarioDto) {
    const passwordHash = await bcrypt.hash(data.password, 10);

    return this.prisma.veterinario.create({
      data: {
        nombre: data.nombre,
        telefono: data.telefono,
        correo: data.correo,
        password: passwordHash,
        role: 'VETERINARIO',
      },
      select: datosPublicos,
    });
  }

  findAll() {
    return this.prisma.veterinario.findMany({
      select: datosPublicos,
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const veterinario = await this.prisma.veterinario.findUnique({
      where: { id },
      select: datosPublicos,
    });

    if (!veterinario) {
      throw new NotFoundException(
        `No se encontró el veterinario con ID ${id}`,
      );
    }

    return veterinario;
  }

  // Uso interno para la autenticación.
  // No utilizar directamente en controladores públicos.
 findByEmail(correo: string) {
    return this.prisma.veterinario.findUnique({
        where: { correo },
    });
 }

  async update(id: number, data: UpdateVeterinarioDto) {
    await this.findOne(id);

    const { password, ...otrosDatos } = data;

    const passwordHash = password
      ? await bcrypt.hash(password, 10)
      : undefined;

    return this.prisma.veterinario.update({
      where: { id },
      data: {
        ...otrosDatos,
        ...(passwordHash && { password: passwordHash }),
      },
      select: datosPublicos,
    });
  }

  async remove(id: number) {
  await this.findOne(id);

    const visitas = await this.prisma.historial_visitas.count({
        where: { veterinario_id: id },
    });

    if (visitas > 0) {
        throw new ConflictException(
        'No se puede eliminar el veterinario porque tiene visitas registradas',
        );
    }

    await this.prisma.veterinario.delete({
        where: { id },
    });

    return {
        message: 'Veterinario eliminado exitosamente',
        id,
    };
    }
}
