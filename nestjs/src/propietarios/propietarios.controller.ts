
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
  ApiParam,
} from '@nestjs/swagger';

import { PropietariosService } from './propietarios.service.js';
import { CreatePropietarioDto } from './dto/create-propietario.dto.js';
import { UpdatePropietarioDto } from './dto/update-propietario.dto.js';

import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Propietarios')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'VETERINARIO')
@Controller('propietarios')
export class PropietariosController {
  constructor(
    private readonly propietariosService: PropietariosService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar un nuevo propietario',
    description:
      'Registra los datos de un nuevo propietario en el sistema de la clínica veterinaria.',
  })
  @ApiCreatedResponse({
    description: 'Propietario registrado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos proporcionados no son válidos.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para registrar propietarios.',
  })
  create(@Body() createPropietarioDto: CreatePropietarioDto) {
    return this.propietariosService.create(createPropietarioDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todos los propietarios',
    description:
      'Devuelve la lista de propietarios registrados en el sistema.',
  })
  @ApiOkResponse({
    description: 'Lista de propietarios obtenida correctamente.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar propietarios.',
  })
  findAll() {
    return this.propietariosService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Consultar propietario por ID',
    description:
      'Obtiene la información de un propietario específico mediante su identificador.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador del propietario.',
  })
  @ApiOkResponse({
    description: 'Propietario encontrado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El identificador proporcionado no es un número entero válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para consultar propietarios.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el propietario indicado.',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.propietariosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar información de un propietario',
    description:
      'Permite modificar los datos de un propietario registrado en el sistema.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador del propietario que se actualizará.',
  })
  @ApiOkResponse({
    description: 'Propietario actualizado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos proporcionados no son válidos.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para actualizar propietarios.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el propietario indicado.',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePropietarioDto: UpdatePropietarioDto,
  ) {
    return this.propietariosService.update(id, updatePropietarioDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar un propietario',
    description:
      'Elimina el registro de un propietario mediante su identificador.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador del propietario que se eliminará.',
  })
  @ApiOkResponse({
    description: 'Propietario eliminado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El identificador proporcionado no es válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'El usuario no tiene permisos para eliminar propietarios.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el propietario indicado.',
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.propietariosService.remove(id);
  }
}
