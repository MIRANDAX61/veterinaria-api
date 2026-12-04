import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, } from '@nestjs/common';
import { MascotasService } from './mascotas.service.js';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { UpdateMascotaDto } from './dto/update-mascota.dto.js';
import {
  ApiTags,
  ApiOperation,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNotFoundResponse,
} from '@nestjs/swagger';

@ApiTags('Mascotas')
@Controller('mascotas')
export class MascotasController {
  constructor(private readonly mascotasService: MascotasService) {}

  @ApiOperation({ summary: 'Registrar una nueva mascota' })
  @Post()
  create(@Body() createMascotaDto: CreateMascotaDto) {
    return this.mascotasService.create(createMascotaDto);
  }

  @ApiOperation({ summary: 'Obtener todas las mascotas' })
  @Get()
  findAll() {
    return this.mascotasService.findAll();
  }

  @ApiOperation({ summary: 'Consultar mascota por ID' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.mascotasService.findOne(id);
  }

  @ApiOperation({ summary: 'Actualizar información de una mascota' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMascotaDto: UpdateMascotaDto,
  ) {
    return this.mascotasService.update(id, updateMascotaDto);
  }

  @ApiOperation({ summary: 'Eliminar una mascota' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.mascotasService.remove(id);
  }
}
