import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import { MedicamentosService } from './medicamentos.service.js';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto.js';
import { UpdateMedicamentoDto } from './dto/update-medicamento.dto.js';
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
@Controller('medicamentos')
export class MedicamentosController {
  constructor(
    private readonly medicamentosService: MedicamentosService,
  ) {}

  @ApiOperation({ summary: 'Registrar un nuevo medicamento' })
  @Post()
  create(@Body() data: CreateMedicamentoDto) {
    return this.medicamentosService.create(data);
  }

  @ApiOperation({ summary: 'Obtener todos los medicamentos' })
  @Get()
  findAll() {
    return this.medicamentosService.findAll();
  }

  @ApiOperation({ summary: 'Consultar medicamento por ID' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.medicamentosService.findOne(id);
  }

  @ApiOperation({ summary: 'Actualizar información de un medicamento' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateMedicamentoDto,
  ) {
    return this.medicamentosService.update(id, data);
  }

  @ApiOperation({ summary: 'Eliminar una mascota' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.medicamentosService.remove(id);
  }
}