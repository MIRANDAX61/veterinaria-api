import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/guards/decorators/roles.decorator.js';
import { PropietariosService } from './propietarios.service.js';
import { CreatePropietarioDto } from './dto/create-propietario.dto.js';
import { UpdatePropietarioDto } from './dto/update-propietario.dto.js';

@ApiTags('Propietarios')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'No autorizado (token inválido o ausente)' })
@ApiResponse({ status: 403, description: 'Prohibido (rol sin permisos)' })
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'RECEPCIONISTA')
@Controller('propietarios')
export class PropietariosController {
  constructor(private readonly propietariosService: PropietariosService) {}

  @ApiOperation({ summary: 'Crea un nuevo propietario' })
  @ApiResponse({ status: 201, description: 'Propietario creado correctamente' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @Post()
  create(@Body() createPropietarioDto: CreatePropietarioDto) {
    return this.propietariosService.create(createPropietarioDto);
  }

  @ApiOperation({ summary: 'Lista todos los propietarios' })
  @ApiResponse({ status: 200, description: 'Lista de propietarios obtenida' })
  @Get()
  findAll() {
    return this.propietariosService.findAll();
  }

  @ApiOperation({ summary: 'Obtiene un propietario por ID' })
  @ApiResponse({ status: 200, description: 'Propietario encontrado' })
  @ApiResponse({ status: 404, description: 'Propietario no encontrado' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.propietariosService.findOne(id);
  }

  @ApiOperation({ summary: 'Lista todas las mascotas de un propietario' })
  @ApiResponse({ status: 200, description: 'Mascotas del propietario obtenidas' })
  @ApiResponse({ status: 404, description: 'Propietario no encontrado' })
  @Get(':id/mascotas')
  findMascotas(@Param('id', ParseIntPipe) id: number) {
    return this.propietariosService.findMascotas(id);
  }

  @ApiOperation({ summary: 'Actualiza un propietario por ID' })
  @ApiResponse({ status: 200, description: 'Propietario actualizado' })
  @ApiResponse({ status: 404, description: 'Propietario no encontrado' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePropietarioDto: UpdatePropietarioDto,
  ) {
    return this.propietariosService.update(id, updatePropietarioDto);
  }

  @ApiOperation({ summary: 'Elimina un propietario por ID' })
  @ApiResponse({ status: 200, description: 'Propietario eliminado' })
  @ApiResponse({ status: 404, description: 'Propietario no encontrado' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.propietariosService.remove(id);
  }
}
