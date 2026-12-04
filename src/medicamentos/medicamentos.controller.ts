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
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

import { MedicamentosService } from './medicamentos.service.js';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto.js';
import { UpdateMedicamentoDto } from './dto/update-medicamento.dto.js';

@ApiTags('Medicamentos')
@Controller('medicamentos')
export class MedicamentosController {
  constructor(private readonly medicamentosService: MedicamentosService) {}

  @Post()
  @ApiOperation({ summary: 'Registrar un medicamento' })
  @ApiBody({ type: CreateMedicamentoDto })
  @ApiResponse({ status: 201, description: 'Medicamento registrado correctamente.' })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  create(@Body() data: CreateMedicamentoDto) {
    return this.medicamentosService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los medicamentos' })
  @ApiResponse({ status: 200, description: 'Lista de medicamentos.' })
  findAll() {
    return this.medicamentosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consultar un medicamento por ID' })
  @ApiParam({ name: 'id', example: 1, description: 'ID del medicamento' })
  @ApiResponse({ status: 200, description: 'Medicamento encontrado.' })
  @ApiResponse({ status: 404, description: 'Medicamento no encontrado.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.medicamentosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un medicamento' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiBody({ type: UpdateMedicamentoDto })
  @ApiResponse({ status: 200, description: 'Medicamento actualizado.' })
  @ApiResponse({ status: 404, description: 'Medicamento no encontrado.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateMedicamentoDto,
  ) {
    return this.medicamentosService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un medicamento' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Medicamento eliminado.' })
  @ApiResponse({ status: 409, description: 'El medicamento está asociado a una receta.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.medicamentosService.remove(id);
  }
}
