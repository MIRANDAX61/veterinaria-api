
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
  ApiParam,
} from '@nestjs/swagger';

import { HistorialVisitasService } from './historial-visitas.service.js';
import { CreateHistorialVisitaDto } from './dto/create-historial-visita.dto.js';
import { UpdateHistorialVisitaDto } from './dto/update-historial-visita.dto.js';

import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Historial de visitas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'VETERINARIO')
@Controller('historial-visitas')
export class HistorialVisitasController {
  constructor(
    private readonly historialVisitasService: HistorialVisitasService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar una nueva visita veterinaria',
    description:
      'Registra una consulta médica asociada a una mascota y un veterinario. Opcionalmente permite asociar una receta médica.',
  })
  @ApiCreatedResponse({
    description: 'Visita veterinaria registrada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos enviados no son válidos o la receta no pertenece a la mascota.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para realizar esta operación.',
  })
  @ApiNotFoundResponse({
    description: 'No existe la mascota, el veterinario o la receta indicada.',
  })
  create(@Body() data: CreateHistorialVisitaDto) {
    return this.historialVisitasService.create(data);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todas las visitas veterinarias',
    description:
      'Devuelve el historial completo de visitas, incluyendo información de mascotas, propietarios, veterinarios y recetas relacionadas.',
  })
  @ApiOkResponse({
    description: 'Lista de visitas veterinarias obtenida correctamente.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar las visitas.',
  })
  findAll() {
    return this.historialVisitasService.findAll();
  }

  @Get('mascota/:mascotaId')
  @ApiOperation({
    summary: 'Consultar historial de visitas por mascota',
    description:
      'Obtiene todas las visitas veterinarias asociadas a una mascota específica, ordenadas por fecha.',
  })
  @ApiParam({
    name: 'mascotaId',
    type: Number,
    example: 1,
    description: 'Identificador de la mascota.',
  })
  @ApiOkResponse({
    description: 'Historial de visitas de la mascota obtenido correctamente. Puede devolver una lista vacía.',
  })
  @ApiBadRequestResponse({
    description: 'El identificador de la mascota no es un número entero válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar el historial.',
  })
  @ApiNotFoundResponse({
    description: 'No existe una mascota con el identificador indicado.',
  })
  findByMascota(
    @Param('mascotaId', ParseIntPipe) mascotaId: number,
  ) {
    return this.historialVisitasService.findByMascota(mascotaId);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Consultar una visita veterinaria por ID',
    description:
      'Obtiene los detalles de una visita específica, incluyendo sus relaciones.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador de la visita veterinaria.',
  })
  @ApiOkResponse({
    description: 'Visita veterinaria encontrada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El ID proporcionado no es válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar la visita.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró la visita veterinaria indicada.',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.historialVisitasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar una visita veterinaria',
    description:
      'Actualiza los datos de una visita existente. Permite modificar solamente los campos necesarios.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador de la visita que se actualizará.',
  })
  @ApiOkResponse({
    description: 'Visita veterinaria actualizada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos enviados no son válidos o la receta no corresponde a la mascota.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para actualizar la visita.',
  })
  @ApiNotFoundResponse({
    description: 'No existe la visita o alguno de los registros relacionados.',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateHistorialVisitaDto,
  ) {
    return this.historialVisitasService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar una visita veterinaria',
    description:
      'Elimina un registro del historial de visitas mediante su identificador.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador de la visita que se eliminará.',
  })
  @ApiOkResponse({
    description: 'Visita veterinaria eliminada correctamente.',
    schema: {
      example: {
        message: 'Visita eliminada exitosamente',
        id: 1,
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'El identificador proporcionado no es válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para eliminar la visita.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró la visita veterinaria indicada.',
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.historialVisitasService.remove(id);
  }
}
