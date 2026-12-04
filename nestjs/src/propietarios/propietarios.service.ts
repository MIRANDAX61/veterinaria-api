import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePropietarioDto } from './dto/create-propietario.dto.js';
import { UpdatePropietarioDto } from './dto/update-propietario.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PropietariosService {
  constructor(private readonly prisma: PrismaService) {}

  create(createPropietarioDto: CreatePropietarioDto) {
    return this.prisma.propietario.create({
      data: createPropietarioDto,
    });
  }

  findAll() {
    return this.prisma.propietario.findMany({
      orderBy: { id: 'asc' },
      include: { mascotas: true },
    });
  }

  async findOne(id: number) {
    const propietario = await this.prisma.propietario.findUnique({
      where: { id },
      include: { mascotas: true },
    });
    if (!propietario) {
      throw new NotFoundException(`Propietario con ID ${id} no encontrado`);
    }
    return propietario;
  }

  async findMascotas(id: number) {
    const propietario = await this.findOne(id);
    return propietario.mascotas;
  }

  update(id: number, updatePropietarioDto: UpdatePropietarioDto) {
    return this.prisma.propietario.update({
      where: { id },
      data: updatePropietarioDto,
    });
  }

  remove(id: number) {
    return this.prisma.propietario.delete({
      where: { id },
    });
  }
}
