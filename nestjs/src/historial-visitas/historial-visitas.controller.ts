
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

import { HistorialVisitasService } from './historial-visitas.service.js';
import { CreateHistorialVisitaDto } from './dto/create-historial-visita.dto.js';
import { UpdateHistorialVisitaDto } from './dto/update-historial-visita.dto.js';

import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'VETERINARIO')
@Controller('historial-visitas')
export class HistorialVisitasController {
  constructor(
    private readonly historialVisitasService: HistorialVisitasService,
  ) {}

  @Post()
  create(@Body() data: CreateHistorialVisitaDto) {
    return this.historialVisitasService.create(data);
  }

  @Get()
  findAll() {
    return this.historialVisitasService.findAll();
  }

  @Get('mascota/:mascotaId')
  findByMascota(
    @Param('mascotaId', ParseIntPipe) mascotaId: number,
  ) {
    return this.historialVisitasService.findByMascota(mascotaId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.historialVisitasService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateHistorialVisitaDto,
  ) {
    return this.historialVisitasService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.historialVisitasService.remove(id);
  }
}
