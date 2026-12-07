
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

import { MedicamentosService } from './medicamentos.service.js';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto.js';
import { UpdateMedicamentoDto } from './dto/update-medicamento.dto.js';

import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Medicamentos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'VETERINARIO')
@Controller('medicamentos')
export class MedicamentosController {
  constructor(
    private readonly medicamentosService: MedicamentosService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar un nuevo medicamento',
    description:
      'Registra un medicamento en el inventario de la clínica veterinaria, incluyendo su nombre, fecha de vencimiento, marca y lote.',
  })
  @ApiCreatedResponse({
    description: 'Medicamento registrado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos proporcionados no son válidos o la fecha tiene un formato incorrecto.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para registrar medicamentos.',
  })
  create(@Body() data: CreateMedicamentoDto) {
    return this.medicamentosService.create(data);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todos los medicamentos',
    description:
      'Devuelve la lista de medicamentos registrados en el inventario.',
  })
  @ApiOkResponse({
    description: 'Lista de medicamentos obtenida correctamente.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar medicamentos.',
  })
  findAll() {
    return this.medicamentosService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Consultar medicamento por ID',
    description:
      'Obtiene la información de un medicamento específico mediante su identificador.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador del medicamento.',
  })
  @ApiOkResponse({
    description: 'Medicamento encontrado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El identificador proporcionado no es un número entero válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar medicamentos.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el medicamento indicado.',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.medicamentosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar información de un medicamento',
    description:
      'Permite modificar los datos de un medicamento existente, incluyendo su nombre, fecha de vencimiento, marca y lote.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador del medicamento que se actualizará.',
  })
  @ApiOkResponse({
    description: 'Medicamento actualizado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos proporcionados no son válidos o la fecha tiene un formato incorrecto.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para actualizar medicamentos.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el medicamento indicado.',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateMedicamentoDto,
  ) {
    return this.medicamentosService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar un medicamento',
    description:
      'Elimina un medicamento del inventario. No permite eliminar medicamentos que estén asociados a recetas.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador del medicamento que se eliminará.',
  })
  @ApiOkResponse({
    description: 'Medicamento eliminado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El identificador proporcionado no es válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para eliminar medicamentos.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el medicamento indicado.',
  })
  @ApiConflictResponse({
    description: 'No se puede eliminar porque el medicamento está asociado a una receta.',
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.medicamentosService.remove(id);
  }
}
