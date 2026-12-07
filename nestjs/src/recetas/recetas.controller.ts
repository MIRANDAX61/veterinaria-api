
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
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

import { RecetasService } from './recetas.service.js';
import { CreateRecetaDto } from './dto/create-receta.dto.js';
import { UpdateRecetaDto } from './dto/update-receta.dto.js';

import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Recetas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'VETERINARIO')
@Controller('recetas')
export class RecetasController {
  constructor(
    private readonly recetasService: RecetasService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar una nueva receta',
    description:
      'Registra una receta asociada a una mascota y sus medicamentos. Permite especificar las indicaciones de cada medicamento, como dosis, frecuencia y duración.',
  })
  @ApiCreatedResponse({
    description: 'Receta registrada correctamente.',
  })
  @ApiBadRequestResponse({
    description:
      'Los datos proporcionados no son válidos o las referencias a la mascota o los medicamentos son incorrectas.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para registrar recetas.',
  })
  create(@Body() data: CreateRecetaDto) {
    return this.recetasService.create(data);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todas las recetas',
    description:
      'Devuelve la lista de recetas registradas, incluyendo la información relacionada con las mascotas y los medicamentos.',
  })
  @ApiOkResponse({
    description: 'Lista de recetas obtenida correctamente.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar recetas.',
  })
  findAll() {
    return this.recetasService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Consultar receta por ID',
    description:
      'Obtiene los detalles de una receta específica mediante su identificador.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador de la receta.',
  })
  @ApiOkResponse({
    description: 'Receta encontrada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El identificador proporcionado no es un número entero válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar recetas.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró la receta indicada.',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.recetasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar una receta',
    description:
      'Permite modificar la información de una receta existente y sus datos relacionados.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador de la receta que se actualizará.',
  })
  @ApiOkResponse({
    description: 'Receta actualizada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos proporcionados no son válidos.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para actualizar recetas.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró la receta indicada.',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateRecetaDto,
  ) {
    return this.recetasService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar una receta',
    description:
      'Elimina una receta registrada mediante su identificador.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador de la receta que se eliminará.',
  })
  @ApiOkResponse({
    description: 'Receta eliminada correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El identificador proporcionado no es válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para eliminar recetas.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró la receta indicada.',
  })
  @ApiConflictResponse({
    description: 'No se pudo eliminar la receta debido a una restricción de integridad.',
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.recetasService.remove(id);
  }
}
