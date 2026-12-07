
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

import { VeterinarioService } from './veterinario.service.js';
import { CreateVeterinarioDto } from './dto/create-veterinario.dto.js';
import { UpdateVeterinarioDto } from './dto/update-veterinario.dto.js';

import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Veterinarios')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Controller('veterinarios')
export class VeterinarioController {
  constructor(
    private readonly veterinarioService: VeterinarioService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar un nuevo veterinario',
    description:
      'Registra un nuevo veterinario en el sistema. Esta operación está restringida a usuarios con rol ADMIN.',
  })
  @ApiCreatedResponse({
    description: 'Veterinario registrado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos proporcionados no son válidos.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'Solo un administrador puede registrar veterinarios.',
  })
  @ApiConflictResponse({
    description: 'Ya existe un veterinario registrado con ese correo electrónico.',
  })
  create(@Body() data: CreateVeterinarioDto) {
    return this.veterinarioService.create(data);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todos los veterinarios',
    description:
      'Devuelve la lista de veterinarios registrados. Esta operación está restringida a usuarios con rol ADMIN.',
  })
  @ApiOkResponse({
    description: 'Lista de veterinarios obtenida correctamente.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'Solo un administrador puede consultar esta información.',
  })
  findAll() {
    return this.veterinarioService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Consultar veterinario por ID',
    description:
      'Obtiene la información de un veterinario específico mediante su identificador.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador del veterinario.',
  })
  @ApiOkResponse({
    description: 'Veterinario encontrado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El identificador proporcionado no es un número entero válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'Solo un administrador puede consultar esta información.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el veterinario indicado.',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.veterinarioService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Actualizar información de un veterinario',
    description:
      'Permite modificar los datos de un veterinario registrado en el sistema. Esta operación está restringida a usuarios con rol ADMIN.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador del veterinario que se actualizará.',
  })
  @ApiOkResponse({
    description: 'Veterinario actualizado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'Los datos proporcionados no son válidos.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'Solo un administrador puede actualizar veterinarios.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el veterinario indicado.',
  })
  @ApiConflictResponse({
    description: 'El correo electrónico proporcionado ya está registrado.',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateVeterinarioDto,
  ) {
    return this.veterinarioService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Eliminar un veterinario',
    description:
      'Elimina el registro de un veterinario mediante su identificador. Esta operación está restringida a usuarios con rol ADMIN.',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    example: 1,
    description: 'Identificador del veterinario que se eliminará.',
  })
  @ApiOkResponse({
    description: 'Veterinario eliminado correctamente.',
  })
  @ApiBadRequestResponse({
    description: 'El identificador proporcionado no es válido.',
  })
  @ApiUnauthorizedResponse({
    description: 'Token JWT no proporcionado o inválido.',
  })
  @ApiForbiddenResponse({
    description: 'Solo un administrador puede eliminar veterinarios.',
  })
  @ApiNotFoundResponse({
    description: 'No se encontró el veterinario indicado.',
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.veterinarioService.remove(id);
  }
}
