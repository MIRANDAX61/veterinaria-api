import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { PropietariosService } from './propietarios.service.js';
import { CreatePropietarioDto } from './dto/create-propietario.dto.js';
import { UpdatePropietarioDto } from './dto/update-propietario.dto.js';
import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import { UseGuards } from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'VETERINARIO')
@Controller('propietarios')
export class PropietariosController {
  constructor(private readonly propietariosService: PropietariosService) {}

  @ApiOperation({ summary: 'Registrar un nuevo propietario' })
  @Post()
  create(@Body() createPropietarioDto: CreatePropietarioDto) {
    return this.propietariosService.create(createPropietarioDto);
  }

  @ApiOperation({ summary: 'Obtener todos los propietarios' })
  @Get()
  findAll() {
    return this.propietariosService.findAll();
  }

  @ApiOperation({ summary: 'Consultar propietario por ID' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.propietariosService.findOne(id);
  }

  @ApiOperation({ summary: 'Actualizar información de un propietario' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePropietarioDto: UpdatePropietarioDto,
  ) {
    return this.propietariosService.update(id, updatePropietarioDto);
  }

  @ApiOperation({ summary: 'Eliminar un propietario' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.propietariosService.remove(id);
  }
}
