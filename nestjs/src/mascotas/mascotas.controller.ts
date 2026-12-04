import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/guards/decorators/roles.decorator.js';
import { MascotasService } from './mascotas.service.js';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { UpdateMascotaDto } from './dto/update-mascota.dto.js';

@ApiTags('Mascotas')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'No autorizado (token inválido o ausente)' })
@ApiResponse({ status: 403, description: 'Prohibido (rol sin permisos)' })
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'RECEPCIONISTA', 'VETERINARIO')
@Controller('mascotas')
export class MascotasController {
  constructor(private readonly mascotasService: MascotasService) {}

  @ApiOperation({ summary: 'Crea una nueva mascota' })
  @ApiResponse({ status: 201, description: 'Mascota creada correctamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @Post()
  create(@Body() createMascotaDto: CreateMascotaDto) {
    return this.mascotasService.create(createMascotaDto);
  }

  @ApiOperation({ summary: 'Lista todas las mascotas (opcionalmente filtradas por propietario)' })
  @ApiQuery({ name: 'propietario_id', required: false, type: Number, description: 'Filtrar mascotas por ID de propietario' })
  @ApiResponse({ status: 200, description: 'Lista de mascotas obtenida' })
  @Get()
  findAll(
    @Query('propietario_id', new ParseIntPipe({ optional: true }))
    propietarioId?: number,
  ) {
    return this.mascotasService.findAll(propietarioId);
  }

  @ApiOperation({ summary: 'Obtiene una mascota por ID' })
  @ApiResponse({ status: 200, description: 'Mascota encontrada' })
  @ApiResponse({ status: 404, description: 'Mascota no encontrada' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.mascotasService.findOne(id);
  }

  @ApiOperation({ summary: 'Actualiza una mascota por ID' })
  @ApiResponse({ status: 200, description: 'Mascota actualizada' })
  @ApiResponse({ status: 404, description: 'Mascota no encontrada' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMascotaDto: UpdateMascotaDto,
  ) {
    return this.mascotasService.update(id, updateMascotaDto);
  }

  @ApiOperation({ summary: 'Elimina una mascota por ID' })
  @ApiResponse({ status: 200, description: 'Mascota eliminada' })
  @ApiResponse({ status: 404, description: 'Mascota no encontrada' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.mascotasService.remove(id);
  }
}
