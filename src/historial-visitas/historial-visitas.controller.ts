
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

import { HistorialVisitasService } from './historial-visitas.service.js';
import { CreateHistorialVisitaDto } from './dto/create-historial-visita.dto.js';
import { HistorialVisitaResponseDto } from './dto/historial-visita-response.dto.js';

@ApiTags('Historial de Visitas')
@Controller('historial-visitas')
export class HistorialVisitasController {
  constructor(
    private readonly historialVisitasService: HistorialVisitasService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar una visita veterinaria',
    description: 'Registra una visita asociada a una mascota y un veterinario. Puede incluir una receta.',
  })
  @ApiBody({ type: CreateHistorialVisitaDto })
  @ApiResponse({
    status: 201,
    description: 'Visita veterinaria registrada correctamente.',
    type: HistorialVisitaResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Los datos enviados no cumplen las validaciones.' })
  @ApiResponse({ status: 404, description: 'No se encontró la mascota, el veterinario o la receta.' })
  @ApiResponse({ status: 409, description: 'La receta indicada no pertenece a la mascota.' })
  create(@Body() data: CreateHistorialVisitaDto) {
    return this.historialVisitasService.create(data);
  }

  @Get()
  @ApiOperation({
    summary: 'Consultar todas las visitas veterinarias',
    description: 'Devuelve los historiales registrados, ordenados por fecha descendente.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de visitas veterinarias obtenida correctamente.',
    type: HistorialVisitaResponseDto,
    isArray: true,
  })
  findAll() {
    return this.historialVisitasService.findAll();
  }

  @Get('mascota/:mascotaId')
  @ApiOperation({
    summary: 'Consultar visitas por mascota',
    description: 'Devuelve todas las visitas registradas para el ID de una mascota, ordenadas de la más reciente a la más antigua.',
  })
  @ApiParam({
    name: 'mascotaId',
    description: 'ID numérico de la mascota',
    example: 1,
    type: Number,
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de visitas de la mascota obtenida correctamente.',
    type: HistorialVisitaResponseDto,
  })
  @ApiResponse({ status: 400, description: 'El ID proporcionado no es un número válido.' })
  @ApiResponse({ status: 404, description: 'No se encontraron visitas para esa mascota.' })
  findByMascota(@Param('mascotaId', ParseIntPipe) mascotaId: number) {
    return this.historialVisitasService.findByMascota(mascotaId);
  }
}
