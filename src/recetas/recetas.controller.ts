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

import { RecetasService } from './recetas.service.js';
import { CreateRecetaDto } from './dto/create-receta.dto.js';
import { UpdateRecetaDto } from './dto/update-receta.dto.js';

@ApiTags('Recetas')
@Controller('recetas')
export class RecetasController {
  constructor(private readonly recetasService: RecetasService) {}

  @Post()
  @ApiOperation({ summary: 'Registrar una receta' })
  @ApiBody({ type: CreateRecetaDto })
  @ApiResponse({ status: 201, description: 'Receta registrada correctamente.' })
  @ApiResponse({ status: 404, description: 'No existe la mascota o el medicamento.' })
  create(@Body() data: CreateRecetaDto) {
    return this.recetasService.create(data);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las recetas' })
  @ApiResponse({ status: 200, description: 'Lista de recetas con mascota y medicamento.' })
  findAll() {
    return this.recetasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consultar una receta por ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Receta encontrada.' })
  @ApiResponse({ status: 404, description: 'Receta no encontrada.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.recetasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una receta' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiBody({ type: UpdateRecetaDto })
  @ApiResponse({ status: 200, description: 'Receta actualizada.' })
  @ApiResponse({ status: 404, description: 'Receta, mascota o medicamento no encontrado.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateRecetaDto,
  ) {
    return this.recetasService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una receta' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Receta eliminada.' })
  @ApiResponse({ status: 409, description: 'La receta está asociada a un historial de visitas.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.recetasService.remove(id);
  }
}
