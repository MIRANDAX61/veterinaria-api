
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiConflictResponse,
  ApiParam,
} from '@nestjs/swagger';

import { MascotasService } from './mascotas.service.js';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { UpdateMascotaDto } from './dto/update-mascota.dto.js';

import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Mascotas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'VETERINARIO')
@Controller('mascotas')
export class MascotasController {
  constructor(private readonly mascotasService: MascotasService) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar una nueva mascota',
    description:
      'Registra una mascota asociada a un propietario existente.',
  })
  @ApiCreatedResponse({
    description: 'Mascota registrada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos proporcionados no cumplen las validaciones.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para registrar mascotas.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el propietario indicado.',
  })
  create(@Body() createMascotaDto: CreateMascotaDto) {
    return this.mascotasService.create(createMascotaDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todas las mascotas',
    description:
      'Lista las mascotas registradas, incluyendo los datos de sus propietarios.',
  })
  @ApiOkResponse({
    description: 'Lista de mascotas obtenida correctamente.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar mascotas.',
  })
  findAll() {
    return this.mascotasService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Consultar mascota por ID',
    description:
      'Obtiene los datos de una mascota específica y su propietario asociado.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador de la mascota.',
  })
  @ApiOkResponse({
    description: 'Mascota encontrada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El ID proporcionado no es un número entero válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar mascotas.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró la mascota indicada.',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.mascotasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar información de una mascota',
    description:
      'Permite modificar los datos de una mascota existente, incluyendo su propietario.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador de la mascota que se actualizará.',
  })
  @ApiOkResponse({
    description: 'Mascota actualizada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos proporcionados no son válidos.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para actualizar mascotas.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró la mascota o el propietario indicado.',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMascotaDto: UpdateMascotaDto,
  ) {
    return this.mascotasService.update(id, updateMascotaDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar una mascota',
    description:
      'Elimina una mascota únicamente cuando no tiene recetas ni visitas veterinarias asociadas.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador de la mascota que se eliminará.',
  })
  @ApiOkResponse({
    description: 'Mascota eliminada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El ID proporcionado no es válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para eliminar mascotas.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró la mascota indicada.',
  })
  @ApiConflictResponse({
    description:
      'No se puede eliminar la mascota porque tiene recetas o visitas registradas.',
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.mascotasService.remove(id);
  }
}
