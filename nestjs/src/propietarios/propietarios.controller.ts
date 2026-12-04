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
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/guards/decorators/roles.decorator.js';
import { PropietariosService } from './propietarios.service.js';
import { CreatePropietarioDto } from './dto/create-propietario.dto.js';
import { UpdatePropietarioDto } from './dto/update-propietario.dto.js';

@ApiTags('Propietarios')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'RECEPCIONISTA')
@Controller('propietarios')
export class PropietariosController {
  constructor(private readonly propietariosService: PropietariosService) {}

  @ApiOperation({ summary: 'Crea un nuevo propietario' })
  @Post()
  create(@Body() createPropietarioDto: CreatePropietarioDto) {
    return this.propietariosService.create(createPropietarioDto);
  }

  @ApiOperation({ summary: 'Lista todos los propietarios' })
  @Get()
  findAll() {
    return this.propietariosService.findAll();
  }

  @ApiOperation({ summary: 'Obtiene un propietario por ID' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.propietariosService.findOne(id);
  }

  @ApiOperation({ summary: 'Actualiza un propietario por ID' })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePropietarioDto: UpdatePropietarioDto,
  ) {
    return this.propietariosService.update(id, updatePropietarioDto);
  }

  @ApiOperation({ summary: 'Elimina un propietario por ID' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.propietariosService.remove(id);
  }
}
