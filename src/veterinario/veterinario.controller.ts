import { Controller, Get,Body, Post, Delete, Param, Patch, ParseIntPipe } from '@nestjs/common'
import { CreateVeterinarioDto } from './dto/create-veterinario.dto.js';
import { VeterinarioService } from './veterinario.service.js'
import { UpdateVeterinarioDto } from './dto/update-veterinario.dto.js';
import { UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guard/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { ApiOperation } from '@nestjs/swagger'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Veterinarios')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('veterinario')
@Roles('ADMIN')
export class VeterinarioController {
   
  constructor(private readonly veterinarioService: VeterinarioService) {}
  @ApiOperation({ summary: 'Crear un veterinario' })
  @Post()
  @ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() CreateVeterinarioDto: CreateVeterinarioDto) {
    return this.veterinarioService.create(CreateVeterinarioDto);
  }
  @ApiOperation({ summary: 'Lista todos los veterinarios' })
  @Get()
  @ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
  findAll()  {
    return this.veterinarioService.findAll()
  }
  @ApiOperation({ summary: 'Lista todos los veterianrios por ID' })
 @Get(':id')
 @ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
  findOne(@Param('id') id: string) {
    return this.veterinarioService.findOne(+id);
  }
  @ApiOperation({ summary: 'Actualizar veterinarios' })
  @Patch(':id')
  @ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateVeterinarioDto: UpdateVeterinarioDto,
  ) {
    return this.veterinarioService.update(id, updateVeterinarioDto);
  }

  @ApiOperation({ summary: 'Eliminar veterinarios' })
  @Delete('/hard/:id')
  @ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
  hardRemove(@Param('id') id: string) {
    return this.veterinarioService.remove(+id);
  }
}
